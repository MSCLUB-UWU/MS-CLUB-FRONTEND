import React, { useState } from 'react';
import { CheckCircle2, QrCode, Shield, Calendar, ArrowRight, Download, Sparkles, Printer } from 'lucide-react';
import { Modal } from '../common/Modal';
import { EventItem } from '../../types';
import { useNotification } from '../../context/NotificationContext';
import { apiRegisterForEvent } from '../../services/api';
import {
  EventPassData,
  downloadPassFile,
  printPass,
  extractStudentCredentials,
  formatUwuEnrolmentId,
  isValidUwuEnrolmentId,
} from '../../utils/passGenerator';

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventItem;
}

export const EventRegistrationModal: React.FC<EventRegistrationModalProps> = ({
  isOpen,
  onClose,
  event,
}) => {
  if (!event) return null;
  const { showToast } = useNotification();
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [customResponses, setCustomResponses] = useState<Record<string, any>>({});
  const [registeredAttendee, setRegisteredAttendee] = useState<EventPassData | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrolmentNo: '',
    faculty: 'Faculty of Applied Sciences (FAS)',
    year: '3rd Year',
    experience: 'Intermediate (Used APIs / Python)',
    github: '',
    agreed: false,
  });

  const hasCustomForm = Boolean(event.customFormFields && event.customFormFields.length > 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Extract student credentials intelligently from custom fields or fallback inputs
    const creds = extractStudentCredentials(
      customResponses,
      hasCustomForm ? event.customFormFields : undefined,
      formData
    );

    const studentName = creds.studentName;
    const email = creds.email;
    const enrolmentId = creds.enrolmentId;
    const faculty = creds.faculty;
    const year = creds.year;
    const experience = formData.experience;
    const github = formData.github;
    const codeOfConductAgreed = creds.agreed;

    // Validate required custom fields & UWU student enrolment IDs if present
    const normalizedCustomResponses: Record<string, any> = { ...customResponses };
    if (hasCustomForm && event.customFormFields) {
      for (const field of event.customFormFields) {
        const val = normalizedCustomResponses[field.id];
        if (field.required) {
          if (field.type === 'checkbox') {
            if (!val) {
              showToast({
                type: 'warning',
                title: 'Agreement Required',
                message: `Please confirm/check: "${field.label}"`,
              });
              return;
            }
          } else {
            if (val === undefined || val === null || String(val).trim() === '') {
              showToast({
                type: 'error',
                title: 'Missing Required Field',
                message: `Please provide: "${field.label}"`,
              });
              return;
            }
          }
        }

        const fId = (field.id || '').toLowerCase();
        const fLabel = (field.label || '').toLowerCase();
        const isStudentIdField =
          field.type === 'student_id' ||
          fId.includes('enrol') ||
          fId.includes('student_id') ||
          fId.includes('reg_no') ||
          fId.includes('regno') ||
          fId.includes('reg_id') ||
          fLabel.includes('enrol') ||
          fLabel.includes('student id') ||
          fLabel.includes('reg no') ||
          fLabel.includes('registration no');

        if (isStudentIdField && typeof val === 'string' && val.trim()) {
          const formattedFieldVal = formatUwuEnrolmentId(val.trim());
          if (!isValidUwuEnrolmentId(formattedFieldVal)) {
            showToast({
              type: 'error',
              title: 'Invalid Enrolment ID Format',
              message: `Field "${field.label}" must follow the official format UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).`,
            });
            return;
          }
          normalizedCustomResponses[field.id] = formattedFieldVal;
        }
      }
    } else {
      if (!formData.name || !formData.email || !formData.enrolmentNo) {
        showToast({
          type: 'error',
          title: 'Missing Required Fields',
          message: 'Please complete all required student credentials.',
        });
        return;
      }

      if (!formData.agreed) {
        showToast({
          type: 'warning',
          title: 'Code of Conduct Agreement',
          message: 'Please accept the MS Club UWU Code of Conduct.',
        });
        return;
      }
    }

    const cleanEnrolment = formatUwuEnrolmentId(enrolmentId);
    if (!enrolmentId || !isValidUwuEnrolmentId(cleanEnrolment)) {
      showToast({
        type: 'error',
        title: 'Invalid Enrolment ID Format',
        message:
          'Student enrolment number must follow the format UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).',
      });
      return;
    }

    const fallbackTicket = `UWU-PASS-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const res = await apiRegisterForEvent(event.slug || event.id, {
        eventId: event.id,
        eventSlug: event.slug,
        eventTitle: event.title,
        name: studentName,
        regNo: cleanEnrolment,
        studentName: studentName,
        fullName: studentName,
        email: email,
        enrolmentId: cleanEnrolment,
        registrationNumber: cleanEnrolment,
        enrolmentNo: cleanEnrolment,
        faculty: faculty,
        academicYear: year,
        year: year,
        experienceLevel: experience,
        experience: experience,
        githubUrl: github,
        github: github,
        codeOfConductAgreed: codeOfConductAgreed,
        customResponses: normalizedCustomResponses,
      });

      const generatedTicket = res?.ticketNumber || res?.id || fallbackTicket;
      const passData: EventPassData = {
        ticketNumber: generatedTicket,
        studentName,
        enrolmentId: cleanEnrolment,
        email,
        faculty,
        academicYear: year,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        isHybrid: event.isHybrid,
        customResponses: Object.keys(normalizedCustomResponses).length > 0 ? normalizedCustomResponses : undefined,
      };

      setRegisteredAttendee(passData);
      setTicketId(generatedTicket);
      setSubmitted(true);

      showToast({
        type: 'success',
        title: 'Registration Confirmed!',
        message: `Your admission ticket ${generatedTicket} has been generated. You can now download your pass.`,
      });
    } catch (err: any) {
      if (err.status === 409 || err.message?.toLowerCase().includes('already registered')) {
        showToast({
          type: 'error',
          title: 'Duplicate Registration Rejected',
          message:
            err.message ||
            `Student (${cleanEnrolment}) or email is already registered for "${event.title}". Duplicate enrolment numbers are not allowed.`,
        });
        return;
      }

      showToast({
        type: 'error',
        title: 'Registration Failed',
        message: err.message || 'Could not complete registration. Please try again.',
      });
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleReset} maxWidth="xl">
      {!submitted ? (
        <div>
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  No Login Required
                </span>
                <span className="text-xs text-slate-500">
                  Remaining Seats: <strong className="text-slate-800">{(event.capacity || 100) - (event.bookedSeats || 0)} / {event.capacity || 100}</strong>
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Secure Your Workshop Seat
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Takes less than 30 seconds. Your instant QR gate pass will be generated upon completion.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {hasCustomForm && event.customFormFields ? (
              /* DYNAMIC FORM BUILDER FIELDS ONLY */
              <div className="space-y-4">
                {event.customFormFields.map((f: any) => (
                  <div key={f.id}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {f.label} {f.required && <span className="text-rose-500">*</span>}
                    </label>
                    {f.type === 'select' ? (
                      <select
                        value={customResponses[f.id] || ''}
                        onChange={(e) =>
                          setCustomResponses({ ...customResponses, [f.id]: e.target.value })
                        }
                        required={f.required}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                      >
                        <option value="">{f.placeholder || 'Select an option'}</option>
                        {(f.options || []).map((opt: string) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : f.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        value={customResponses[f.id] || ''}
                        onChange={(e) =>
                          setCustomResponses({ ...customResponses, [f.id]: e.target.value })
                        }
                        placeholder={f.placeholder || ''}
                        required={f.required}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                      />
                    ) : f.type === 'checkbox' ? (
                      <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                        <input
                          type="checkbox"
                          checked={Boolean(customResponses[f.id])}
                          onChange={(e) =>
                            setCustomResponses({ ...customResponses, [f.id]: e.target.checked })
                          }
                          required={f.required}
                          className="mt-0.5 rounded text-[#0078D4] focus:ring-[#0078D4]"
                        />
                        <span className="text-xs text-slate-700 leading-snug">
                          {f.label} {f.required && <span className="text-rose-500">*</span>}
                        </span>
                      </label>
                    ) : (
                      <>
                        <input
                          type={
                            f.type === 'email'
                              ? 'email'
                              : f.type === 'number'
                              ? 'number'
                              : f.type === 'tel'
                              ? 'tel'
                              : 'text'
                          }
                          value={customResponses[f.id] || ''}
                          onChange={(e) => {
                            const fId = (f.id || '').toLowerCase();
                            const fLabel = (f.label || '').toLowerCase();
                            const isEnrol =
                              f.type === 'student_id' ||
                              fId.includes('reg_no') ||
                              fId.includes('regno') ||
                              fId.includes('reg_id') ||
                              fId.includes('enrol') ||
                              fLabel.includes('enrol') ||
                              fLabel.includes('reg no') ||
                              fLabel.includes('registration no') ||
                              fLabel.includes('student id');
                            setCustomResponses({
                              ...customResponses,
                              [f.id]: isEnrol ? e.target.value.toUpperCase() : e.target.value,
                            });
                          }}
                          onBlur={(e) => {
                            const fId = (f.id || '').toLowerCase();
                            const fLabel = (f.label || '').toLowerCase();
                            const isEnrol =
                              f.type === 'student_id' ||
                              fId.includes('reg_no') ||
                              fId.includes('regno') ||
                              fId.includes('reg_id') ||
                              fId.includes('enrol') ||
                              fLabel.includes('enrol') ||
                              fLabel.includes('reg no') ||
                              fLabel.includes('registration no') ||
                              fLabel.includes('student id');
                            if (isEnrol && e.target.value) {
                              setCustomResponses({
                                ...customResponses,
                                [f.id]: formatUwuEnrolmentId(e.target.value),
                              });
                            }
                          }}
                          placeholder={
                            f.placeholder ||
                            (f.type === 'student_id' ||
                            (f.id || '').toLowerCase().includes('reg_no') ||
                            (f.id || '').toLowerCase().includes('enrol') ||
                            (f.label || '').toLowerCase().includes('enrol') ||
                            (f.label || '').toLowerCase().includes('reg no') ||
                            (f.label || '').toLowerCase().includes('student id')
                              ? 'e.g. UWU/CST/22/045'
                              : '')
                          }
                          required={f.required}
                          className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                        />
                        {(f.type === 'student_id' ||
                          (f.id || '').toLowerCase().includes('reg_no') ||
                          (f.id || '').toLowerCase().includes('enrol') ||
                          (f.label || '').toLowerCase().includes('enrol') ||
                          (f.label || '').toLowerCase().includes('reg no') ||
                          (f.label || '').toLowerCase().includes('student id')) && (
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)
                          </p>
                        )}
                      </>
                    )}
                    {f.helperText && (
                      <p className="text-[10px] text-slate-400 mt-0.5">{f.helperText}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* DEFAULT FALLBACK FIELDS */
              <>
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Student Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kasun Mihiranga Bandara"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                  />
                </div>

                {/* Email & Enrolment Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>University Email <span className="text-rose-500">*</span></span>
                      <span className="text-[10px] text-emerald-600 font-medium">@std.uwu.ac.lk preferred</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="student@std.uwu.ac.lk"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>Student Enrolment No. <span className="text-rose-500">*</span></span>
                      <span className="text-[10px] text-slate-400 font-normal">Format: UWU/FAC/YY/XXX</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.enrolmentNo}
                      onChange={(e) => setFormData({ ...formData, enrolmentNo: e.target.value.toUpperCase() })}
                      onBlur={(e) => setFormData({ ...formData, enrolmentNo: formatUwuEnrolmentId(e.target.value) })}
                      placeholder="e.g. UWU/CST/22/045"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                    />
                    <p className="text-[10px] text-slate-400 mt-0.5">Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)</p>
                  </div>
                </div>

                {/* Faculty & Year */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Faculty / Department <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.faculty}
                      onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                    >
                      <option>Faculty of Applied Sciences (FAS)</option>
                      <option>Faculty of Technological Studies (FTS)</option>
                      <option>Faculty of Management Studies (FMS)</option>
                      <option>Faculty of Agriculture & Animal Science</option>
                      <option>External / Cross-Campus Student</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Academic Year <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((year) => (
                        <button
                          key={year}
                          type="button"
                          onClick={() => setFormData({ ...formData, year })}
                          className={`text-[11px] py-2 rounded-lg font-medium border text-center transition-all ${
                            formData.year === year
                              ? 'bg-[#0078D4] text-white border-[#0078D4] shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {year.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prior Experience & GitHub */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Prior AI / Cloud Experience
                    </label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                    >
                      <option>Beginner (Curious to explore)</option>
                      <option>Intermediate (Used APIs / Python)</option>
                      <option>Advanced (Deployed models to cloud)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>GitHub Profile / LinkedIn</span>
                      <span className="text-[10px] text-slate-400">Optional</span>
                    </label>
                    <input
                      type="text"
                      value={formData.github}
                      onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                      placeholder="https://github.com/username"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Agreement Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.agreed}
                      onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                      className="mt-0.5 rounded text-[#0078D4] focus:ring-[#0078D4]"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      I agree to the <strong className="text-slate-800">MS Club UWU Code of Conduct</strong> and promise to attend or cancel my seat at least 24 hours prior if unable to participate.
                    </span>
                  </label>
                </div>
              </>
            )}

            {/* Submit */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Complete Free Registration</span>
              </button>

              <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>Zero Login: Your digital pass & MS Teams link are issued immediately.</span>
              </div>
            </div>
          </form>
        </div>
      ) : (
        /* Confirmation State */
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Admittance Confirmed
          </span>

          <h3 className="text-2xl font-extrabold text-slate-900 mt-3">
            You're Registered!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1 mb-6">
            We look forward to seeing you at <strong>{event.title}</strong> on {event.date}.
          </p>

          {/* Ticket Card Preview */}
          <div className="bg-[#0B172B] text-white rounded-2xl p-5 max-w-sm mx-auto shadow-xl border border-slate-700/60 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F25022] via-[#7FBA00] via-[#00A4EF] to-[#FFB900]" />
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                  Ticket Admittance Pass
                </span>
                <h4 className="text-base font-bold text-white mt-0.5 leading-snug">
                  {event.title}
                </h4>
              </div>
              <div className="w-12 h-12 bg-white p-1 rounded-lg shrink-0 flex items-center justify-center">
                <QrCode className="w-10 h-10 text-slate-900" />
              </div>
            </div>

            <div className="border-t border-slate-700/80 pt-3 space-y-1.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Attendee:</span>
                <span className="font-semibold text-white">
                  {registeredAttendee?.studentName || formData.name || 'Student Attendee'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Student ID:</span>
                <span className="font-mono font-bold text-[#0078D4] bg-[#E0F2FE] px-2 py-0.5 rounded text-xs">
                  {registeredAttendee?.enrolmentId || formData.enrolmentNo || 'UWU/STD'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pass Code:</span>
                <span className="font-mono font-bold text-amber-300">
                  {registeredAttendee?.ticketNumber || ticketId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Venue:</span>
                <span className="text-slate-200 truncate max-w-[180px]">{event.venue}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 max-w-sm mx-auto">
            {registeredAttendee && (
              <button
                type="button"
                onClick={() => downloadPassFile(registeredAttendee)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Digital Pass</span>
              </button>
            )}

            {registeredAttendee && (
              <button
                type="button"
                onClick={() => printPass(registeredAttendee)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>Print / Save as PDF</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="py-2 px-4 rounded-xl text-slate-500 hover:text-slate-800 text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

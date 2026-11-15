import React, { useState } from 'react';
import { CheckCircle2, QrCode, Shield, Calendar, ArrowRight, Download, Sparkles } from 'lucide-react';
import { Modal } from '../common/Modal';
import { EventItem } from '../../types';
import { useNotification } from '../../context/NotificationContext';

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
  const { showToast } = useNotification();
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.enrolmentNo) {
      showToast({
        type: 'error',
        title: 'Missing required fields',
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

    const generatedTicket = `UWU-PASS-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedTicket);
    setSubmitted(true);

    showToast({
      type: 'success',
      title: 'Registration Confirmed!',
      message: `Your admission ticket ${generatedTicket} has been generated.`,
    });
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
                  Remaining Seats: <strong className="text-slate-800">{event.capacity - event.bookedSeats} / {event.capacity}</strong>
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Enrolment No. <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.enrolmentNo}
                  onChange={(e) => setFormData({ ...formData, enrolmentNo: e.target.value })}
                  placeholder="e.g. UWU/CST/21/045"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                />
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
                <span className="font-semibold text-white">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Student ID:</span>
                <span className="font-mono text-cyan-300">{formData.enrolmentNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pass Code:</span>
                <span className="font-mono font-bold text-amber-300">{ticketId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Venue:</span>
                <span className="text-slate-200">{event.venue}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-sm mx-auto">
            <button
              onClick={() => {
                showToast({
                  type: 'info',
                  title: 'Pass Saved',
                  message: 'Digital pass downloaded to your downloads folder.',
                });
                onClose();
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Digital Pass</span>
            </button>
            <button
              onClick={handleReset}
              className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

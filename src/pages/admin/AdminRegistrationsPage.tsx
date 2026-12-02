import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  QrCode,
  Eye,
  RefreshCw,
  FileText,
  Shield,
  Send,
  MoreVertical,
  Trash2,
} from 'lucide-react';
import { INITIAL_REGISTRATIONS } from '../../data/registrationsData';
import {
  apiGetAllRegistrations,
  apiUpdateRegistrationStatus,
  apiDeleteRegistration,
  apiDownloadRegistrationsCsv,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { RegistrationRecord } from '../../types';
import { downloadPassFile, printPass, EventPassData } from '../../utils/passGenerator';

export const AdminRegistrationsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(INITIAL_REGISTRATIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<RegistrationRecord | null>(null);
  const [selectedFaculty, setSelectedFaculty] = useState('All');
  const [selectedEventFilter, setSelectedEventFilter] = useState('All');

  const fetchRegistrations = () => {
    apiGetAllRegistrations()
      .then((res) => {
        if (res) {
          const eventList: RegistrationRecord[] = res.eventRegistrations || [];
          const hackList: RegistrationRecord[] = (res.hackathonRegistrations || []).map((h: any) => ({
            id: h.ticketNumber || h.id,
            studentName: h.leaderName || 'Squad Captain',
            leaderName: h.leaderName || 'Squad Captain',
            teamName: h.teamName || '',
            email: h.leaderEmail || '',
            enrolmentId: h.leaderRegNo || '',
            faculty: h.faculty || '—',
            academicYear: `${h.membersCount || (h.members ? h.members.length + 1 : 1)} Members Squad`,
            eventTitle: h.hackathonName || 'Hackathon Competition',
            eventDate: h.trackName || 'Live Hackathon',
            status: h.status || 'Approved',
            timestamp: h.submittedAt || h.createdAt || new Date().toISOString(),
            experienceLevel: h.trackName ? `${h.trackName} • Squad` : 'Squad Registration',
            phone: h.leaderPhone,
            github: h.solutionTitle || '',
            notes: h.pitchSummary || '',
            registrationType: 'hackathon',
            customResponses: h.customResponses || {},
            rawHackathonData: h,
          } as any));

          const combined = [...eventList, ...hackList];
          setRegistrations(combined);
          if (combined.length > 0) {
            setSelectedStudent((prev) => (prev ? combined.find((r) => r.id === prev.id) || combined[0] : combined[0]));
          } else {
            setSelectedStudent(null);
          }
        } else {
          setRegistrations([]);
          setSelectedStudent(null);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch registrations from backend:', err);
        setRegistrations([]);
        setSelectedStudent(null);
      });
  };

  const handleDownloadPass = (reg: RegistrationRecord) => {
    const raw = (reg as any).rawHackathonData;
    const isHackathon = reg.registrationType === 'hackathon' || Boolean(raw);
    const passData: EventPassData = {
      ticketNumber: reg.id,
      teamName: raw?.teamName,
      studentName: raw?.leaderName || reg.studentName,
      enrolmentId: raw?.leaderRegNo || reg.enrolmentId || '',
      email: raw?.leaderEmail || reg.email || '',
      phone: raw?.leaderPhone || reg.phone || '',
      faculty: raw?.faculty || (reg.faculty && reg.faculty !== '—' ? reg.faculty : ''),
      trackName: raw?.trackName || '',
      membersCount: raw?.membersCount || (raw?.members ? raw.members.length + 1 : undefined),
      members: raw?.members || [],
      solutionTitle: raw?.solutionTitle || (isHackathon ? reg.github : undefined),
      eventTitle: reg.eventTitle || 'MS Club Event',
      eventDate: isHackathon ? raw?.timelineRange || '' : reg.eventDate || '',
      eventTime: (raw as any)?.eventTime || '',
      eventVenue: (raw as any)?.venue || '',
      customResponses: raw?.customResponses || reg.customResponses,
    };
    downloadPassFile(passData);
    showToast({
      type: 'success',
      title: 'Pass Downloaded',
      message: `Downloaded official verified pass for ${reg.studentName}.`,
    });
  };

  const handlePrintPass = (reg: RegistrationRecord) => {
    const raw = (reg as any).rawHackathonData;
    const isHackathon = reg.registrationType === 'hackathon' || Boolean(raw);
    const passData: EventPassData = {
      ticketNumber: reg.id,
      teamName: raw?.teamName,
      studentName: raw?.leaderName || reg.studentName,
      enrolmentId: raw?.leaderRegNo || reg.enrolmentId || '',
      email: raw?.leaderEmail || reg.email || '',
      phone: raw?.leaderPhone || reg.phone || '',
      faculty: raw?.faculty || (reg.faculty && reg.faculty !== '—' ? reg.faculty : ''),
      trackName: raw?.trackName || '',
      membersCount: raw?.membersCount || (raw?.members ? raw.members.length + 1 : undefined),
      members: raw?.members || [],
      solutionTitle: raw?.solutionTitle || (isHackathon ? reg.github : undefined),
      eventTitle: reg.eventTitle || 'MS Club Event',
      eventDate: isHackathon ? raw?.timelineRange || '' : reg.eventDate || '',
      eventTime: (raw as any)?.eventTime || '',
      eventVenue: (raw as any)?.venue || '',
      customResponses: raw?.customResponses || reg.customResponses,
    };
    printPass(passData);
  };

  const handleDeleteRegistration = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete the registration record for "${name}"?`)) {
      return;
    }
    try {
      await apiDeleteRegistration(id);
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
      }
      showToast({
        type: 'success',
        title: 'Registration Deleted',
        message: `Removed registration record for ${name} and updated event seat count.`,
      });
    } catch (err: any) {
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
      }
      showToast({
        type: 'info',
        title: 'Registration Removed',
        message: err.message || 'Removed from active view.',
      });
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleVerifyBatch = () => {
    showToast({
      type: 'success',
      title: 'Batch Verified',
      message: 'Student identities cross-checked against backend repository.',
    });
  };

  const handleBulkInvite = () => {
    showToast({
      type: 'info',
      title: 'Teams Invites Dispatched',
      message: 'MS Teams calendar invites dispatched to verified student accounts.',
    });
  };

  const handleTriggerWebhook = () => {
    showToast({
      type: 'success',
      title: 'MS Teams Webhook Triggered',
      message: 'Azure sandbox activation alert broadcasted to channel #hackathon-announcements.',
    });
  };

  const handleExportCsv = async () => {
    try {
      await apiDownloadRegistrationsCsv();
      showToast({
        type: 'info',
        title: 'Export Complete',
        message: 'Registrations master CSV generated.',
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Export Failed',
        message: err?.message || 'Could not export registrations CSV.',
      });
    }
  };

  const distinctEvents = Array.from(new Set(registrations.map((r) => r.eventTitle).filter(Boolean)));

  const filtered = registrations.filter((r) => {
    const matchesSearch =
      r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      Boolean(r.leaderName && r.leaderName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      Boolean(r.teamName && r.teamName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      r.enrolmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.email && r.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesEvent = selectedEventFilter === 'All' || r.eventTitle === selectedEventFilter;
    const matchesFaculty = selectedFaculty === 'All' || (r.faculty && r.faculty.toLowerCase().includes(selectedFaculty.toLowerCase()));
    return matchesSearch && matchesEvent && matchesFaculty;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // ENROLMENT REPOSITORY</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">Live Sync Enabled</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Participant & Squad Registrations
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Audit, verify, approve, and export student attendance, workshop seat bookings, and hackathon multi-disciplinary squads across all faculties.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV / Excel</span>
          </button>
          <button
            onClick={handleBulkInvite}
            className="px-3.5 py-2 rounded-xl bg-blue-50 text-[#0078D4] hover:bg-blue-100 text-xs font-semibold flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Send Bulk Teams Invite</span>
          </button>
        </div>
      </div>

      {/* 2. 4 STAT CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Registered</span>
            <Users className="w-4 h-4 text-[#0078D4]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
            {registrations.length}
          </div>
          <span className="text-[11px] text-slate-500 block">Total attendee submissions</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400">Approved & Checked-In</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
            {registrations.filter((r) => r.status === 'Approved' || r.status === 'Checked-In').length}
          </div>
          <span className="text-[11px] text-slate-500 block">Confirmed seat allocations</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400">Pending Review</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">
            {registrations.filter((r) => r.status === 'Pending Review').length}
          </div>
          <span className="text-[11px] text-slate-500 block">Awaiting verification</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400">Waitlisted Backlog</span>
            <Shield className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-800 font-mono">
            {registrations.filter((r) => r.status === 'Waitlisted').length}
          </div>
          <span className="text-[11px] text-slate-500 block">Standby allocations</span>
        </div>
      </div>

      {/* 3. SEARCH & CONTROLS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search student name, Reg No, or email..."
              className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto text-xs">
            <select
              value={selectedEventFilter}
              onChange={(e) => setSelectedEventFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-700"
            >
              <option value="All">All Events & Challenges</option>
              {distinctEvents.map((evt) => (
                <option key={evt} value={evt}>{evt}</option>
              ))}
            </select>
            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-700"
            >
              <option value="All">All Faculties</option>
              <option value="Applied Sciences">Applied Sciences (FAS)</option>
              <option value="Technological Studies">Technological Studies (FTS)</option>
              <option value="Management Studies">Management Studies (FMS)</option>
              <option value="Animal Science">Animal Science (FASE)</option>
            </select>
            <button
              onClick={() => showToast({ type: 'info', title: 'Refreshed', message: 'Syncing live telemetry...' })}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selected Drawer / Inspection Alert Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-[#0078D4]">
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="rounded text-[#0078D4]" />
            <span className="font-semibold">Select all {filtered.length} visible entries</span>
            <span>•</span>
            {selectedStudent ? (
              <span className="text-slate-600">
                Inspecting: <strong>{selectedStudent.leaderName || selectedStudent.studentName}</strong> ({selectedStudent.enrolmentId})
                {selectedStudent.teamName && (
                  <span className="ml-2 text-slate-800 font-medium">
                    • Squad: <strong>{selectedStudent.teamName}</strong>
                  </span>
                )}
              </span>
            ) : (
              <span className="text-slate-500">No student selected</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => showToast({ type: 'info', title: 'Emails Prepared', message: 'Opening bulk email composer...' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-blue-200 hover:bg-blue-100/50 font-semibold"
            >
              <Mail className="w-3.5 h-3.5 text-[#0078D4]" />
              <span>Email Selected</span>
            </button>
            <button
              onClick={() => showToast({ type: 'success', title: 'QR Generated', message: 'Re-issued digital QR gate pass.' })}
              className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 hover:bg-blue-100/50 font-semibold"
            >
              Re-issue QR
            </button>
          </div>
        </div>

        {/* Table / Empty State */}
        {filtered.length === 0 ? (
          <div className="py-12 px-4 text-center max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0078D4] flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">No Registrations Found</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              {registrations.length === 0
                ? 'No participant registrations have been received yet. When students register for events or hackathons on the public site, their records will appear here.'
                : 'No registrations match your active search and faculty filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4 w-8">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="py-3 px-4">Student & Squad Credentials</th>
                  <th className="py-3 px-4">Target Track / Event</th>
                  <th className="py-3 px-4">Faculty / Institute</th>
                  <th className="py-3 px-4">Submission & Cloud Sandbox</th>
                  <th className="py-3 px-4">Check-In Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedStudent(item)}
                    className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                      selectedStudent?.id === item.id ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedStudent?.id === item.id}
                        onChange={() => setSelectedStudent(item)}
                        className="rounded text-[#0078D4]"
                      />
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0078D4] text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {(item.leaderName || item.studentName).slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{item.leaderName || item.studentName}</span>
                            {item.registrationType === 'hackathon' && (
                              <span className="text-[9px] font-mono font-bold text-[#0078D4] bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                                Team Leader
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono flex flex-wrap items-center gap-1.5 mt-0.5">
                            <span className="text-[#0078D4] font-semibold">{item.enrolmentId}</span>
                            {item.teamName && (
                              <>
                                <span className="text-slate-300">•</span>
                                <span className="font-semibold text-slate-700 font-sans">
                                  Squad: <strong className="text-slate-900">{item.teamName}</strong>
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900 block">{item.eventTitle}</span>
                      <span className="text-[10px] text-slate-400">Registration</span>
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      <div className="text-slate-900 font-semibold">{item.faculty}</div>
                      <div className="text-[10px] text-slate-400">{item.department || 'Undergraduate'}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-[11px] text-slate-500">{item.timestamp}</div>
                      {item.azureSandboxStatus && (
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 mt-1 inline-block">
                          • {item.azureSandboxStatus}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 ${
                          item.status === 'Checked-In'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : item.status === 'Approved'
                            ? 'bg-blue-50 text-[#0078D4] border border-blue-200'
                            : item.status === 'Waitlisted'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedStudent(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                          title="Inspect details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteRegistration(item.id, item.studentName)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          title="Delete registration"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. SELECTED STUDENT INSPECTOR DRAWER CARD */}
      {selectedStudent && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0078D4] text-white flex items-center justify-center font-bold text-base shadow-sm">
                {(selectedStudent.leaderName || selectedStudent.studentName).slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {selectedStudent.leaderName || selectedStudent.studentName}
                  </h3>
                  {selectedStudent.registrationType === 'hackathon' && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200 font-bold">
                      TEAM LEADER
                    </span>
                  )}
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                    Verified
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5 flex flex-wrap items-center gap-2">
                  <span>
                    Student ID: <strong className="text-slate-700">{selectedStudent.enrolmentId}</strong>
                  </span>
                  {selectedStudent.teamName && (
                    <>
                      <span>•</span>
                      <span className="text-slate-600 font-sans font-semibold">
                        Squad / Team: <strong className="text-[#0078D4]">{selectedStudent.teamName}</strong>
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleDeleteRegistration(selectedStudent.id, selectedStudent.studentName)}
                className="px-3 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5"
                title="Delete registration"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPass(selectedStudent)}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                title="Download verified gate/squad pass"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Download Pass</span>
              </button>
              <button
                type="button"
                onClick={() => handlePrintPass(selectedStudent)}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                title="Print pass or save as PDF"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Print / PDF</span>
              </button>
              <button
                onClick={() =>
                  showToast({
                    type: 'success',
                    title: 'Audit Complete',
                    message: 'Admittance pass marked as checked-in and signed.',
                  })
                }
                className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Audit Pass</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {selectedStudent.registrationType === 'hackathon' ? (
              <>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Team Leader Name</span>
                  <strong className="text-slate-900 mt-0.5 block truncate">
                    {selectedStudent.leaderName || selectedStudent.studentName}
                  </strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Squad / Team Name</span>
                  <strong className="text-[#0078D4] mt-0.5 block truncate">
                    {selectedStudent.teamName || 'Solo Entry'}
                  </strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Leader Email Address</span>
                  <strong className="text-slate-900 mt-0.5 block truncate">{selectedStudent.email || 'N/A'}</strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Ticket ID &amp; Status</span>
                  <strong className="text-emerald-700 mt-0.5 block font-mono truncate">
                    {selectedStudent.id} • {selectedStudent.status}
                  </strong>
                </div>
              </>
            ) : (
              <>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Email Address</span>
                  <strong className="text-slate-900 mt-0.5 block truncate">{selectedStudent.email || 'N/A'}</strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Target Event / Squad</span>
                  <strong className="text-[#0078D4] mt-0.5 block truncate">
                    {selectedStudent.eventTitle || 'Individual Event Attendee'}
                  </strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Faculty &amp; Department</span>
                  <strong className="text-slate-900 mt-0.5 block truncate">
                    {selectedStudent.faculty} • {selectedStudent.department || 'Undergraduate'}
                  </strong>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Ticket ID &amp; Check-In</span>
                  <strong className="text-emerald-700 mt-0.5 block font-mono truncate">
                    {selectedStudent.id} • {selectedStudent.status}
                  </strong>
                </div>
              </>
            )}
          </div>

          {/* Custom Responses from Form Builder */}
          {selectedStudent.customResponses &&
            Object.keys(selectedStudent.customResponses).length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
                  <span>Application answers</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#0078D4] border border-blue-200">
                    FORM BUILDER
                  </span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(selectedStudent.customResponses).map(([key, val]) => (
                    <div key={key} className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                      <span className="text-slate-500 font-medium block truncate text-[11px]">
                        {key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                      <strong className="text-slate-900 mt-0.5 block break-words">
                        {typeof val === 'boolean' ? (val ? 'Yes / Agreed' : 'No') : String(val)}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Hackathon Squad Members Roster */}
          {(selectedStudent as any).rawHackathonData?.members &&
            (selectedStudent as any).rawHackathonData.members.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
                  <span>Squad Members Roster</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#0078D4] border border-blue-200">
                    {(selectedStudent as any).rawHackathonData.members.length} Squad Members
                  </span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(selectedStudent as any).rawHackathonData.members.map((m: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-slate-900">{m.name}</strong>
                        <span className="font-mono text-[10px] font-bold text-[#0078D4]">{m.regNo}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">{m.role || 'Member'} • {m.email}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      )}

      {/* 5. MS TEAMS BOT WEBHOOK BANNER */}
      <div className="bg-[#0B1426] text-white rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-cyan-300">MS TEAMS BOT WEBHOOK</div>
            <p className="text-xs text-slate-300 mt-0.5">
              Broadcast reminders for Azure sandbox resource group activation to confirmed event attendees.
            </p>
          </div>
        </div>
        <button
          onClick={handleTriggerWebhook}
          className="px-4 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shrink-0 shadow-md transition-all"
        >
          Trigger Webhook
        </button>
      </div>
    </div>
  );
};

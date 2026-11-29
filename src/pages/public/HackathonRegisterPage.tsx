import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  UserPlus,
  AlertCircle,
  Trophy,
  CheckCircle2,
  Trash2,
  Plus,
  Shield,
  ArrowRight,
  ArrowLeft,
  Clock,
  Sparkles,
  ExternalLink,
  MessageSquare,
  HelpCircle,
  Save,
  Check,
  Edit3,
  MapPin,
  Building2,
  Layers,
  ChevronRight,
  Printer,
  Download,
} from 'lucide-react';
import { MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useNotification } from '../../context/NotificationContext';
import { HACKATHONS_DATA } from '../../data/hackathonsData';
import { HackathonItem } from '../../types';
import { apiGetHackathons, apiRegisterForHackathon } from '../../services/api';
import {
  EventPassData,
  downloadPassFile,
  printPass,
  formatUwuEnrolmentId,
  isValidUwuEnrolmentId,
  extractStudentCredentials,
} from '../../utils/passGenerator';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const HackathonRegisterPage: React.FC = () => {
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const hackathonParam = searchParams.get('hackathon');

  const [hackathonsList, setHackathonsList] = useState<HackathonItem[]>([]);
  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(hackathonParam || '');

  useEffect(() => {
    apiGetHackathons()
      .then((data) => {
        if (data && data.length > 0) {
          setHackathonsList(data);
          const match = hackathonParam
            ? data.find((h) => h.id === hackathonParam || (h as any).slug === hackathonParam)
            : null;
          const chosen = match || data.find((h) => h.status !== 'Completed') || data[0];
          setSelectedHackathonId(chosen.id);
          if (chosen.tracks && chosen.tracks.length > 0) {
            setTrack(chosen.tracks[0].title);
          }
        }
      })
      .catch((err) => console.warn('Could not fetch hackathons from backend:', err));
  }, [hackathonParam]);

  const currentHackathon =
    hackathonsList.find((h) => h.id === selectedHackathonId) || hackathonsList[0] || null;

  const [activeStep, setActiveStep] = useState(1);
  const [teamName, setTeamName] = useState('');
  const [track, setTrack] = useState(
    currentHackathon?.tracks?.[0]?.title || ''
  );
  const [registeredPass, setRegisteredPass] = useState<EventPassData | null>(null);
  const [confirmedSquad, setConfirmedSquad] = useState<{
    ticketNumber: string;
    teamName: string;
    leaderName: string;
    trackName: string;
    membersCount: number;
  } | null>(null);

  useEffect(() => {
    if (hackathonParam && hackathonsList.length > 0) {
      const match = hackathonsList.find((h) => h.id === hackathonParam || (h as any).slug === hackathonParam);
      if (match) {
        setSelectedHackathonId(match.id);
        if (match.tracks && match.tracks.length > 0) {
          setTrack(match.tracks[0].title);
        }
      }
    }
  }, [hackathonParam, hackathonsList]);

  const handleHackathonChange = (id: string) => {
    setSelectedHackathonId(id);
    setSearchParams({ hackathon: id });
    const target = hackathonsList.find((h) => h.id === id);
    if (target && target.tracks && target.tracks.length > 0) {
      setTrack(target.tracks[0].title);
    }
  };

  const [leader, setLeader] = useState({
    name: '',
    email: '',
    regNo: '',
    phone: '',
    emergencyPhone: '',
  });

  const [members, setMembers] = useState<
    Array<{
      id: string;
      roleTitle: string;
      name: string;
      email: string;
      regId: string;
      role: string;
    }>
  >([
    {
      id: 'm-2',
      roleTitle: 'Teammate 02',
      name: '',
      email: '',
      regId: '',
      role: 'Member',
    },
  ]);

  const [solutionTitle, setSolutionTitle] = useState('');
  const [pitch, setPitch] = useState('');
  const [azureServices, setAzureServices] = useState<string[]>([]);
  const [customAnswers, setCustomAnswers] = useState<Record<string, any>>({});

  const [agreed, setAgreed] = useState(true);

  const toggleAzureService = (service: string) => {
    setAzureServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const updateMember = (id: string, field: string, val: string) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        return { ...m, [field]: val };
      })
    );
  };

  const addMember = () => {
    const maxCapacity = currentHackathon?.teamSizeMax || 5;
    if (members.length + 1 >= maxCapacity) {
      showToast({
        type: 'warning',
        title: 'Squad Size Limit Reached',
        message: `Maximum squad capacity is ${maxCapacity} participants (1 Leader + ${maxCapacity - 1} Members).`,
      });
      return;
    }
    const nextIdx = members.length + 2;
    const newId = `m-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setMembers((prev) => [
      ...prev,
      {
        id: newId,
        roleTitle: `Teammate 0${nextIdx}`,
        name: '',
        email: '',
        regId: '',
        role: 'Member',
      },
    ]);
  };

  const isMemberRosterField = (field: any) => {
    if (!field) return false;
    const id = (field.id || '').toLowerCase();
    const type = (field.type || '').toLowerCase();
    const label = (field.label || '').toLowerCase();
    if (id.includes('size') || id.includes('count') || label.includes('size') || label.includes('count')) {
      return false;
    }
    return (
      type === 'team_roster' ||
      type === 'roster' ||
      id === 'members_roster' ||
      id === 'team_members' ||
      id === 'squad_members' ||
      id === 'team_roster' ||
      (label.includes('member') &&
        (label.includes('roster') ||
          label.includes('intake') ||
          label.includes('teammate') ||
          label.includes('one by one') ||
          label.includes('one-by-one')))
    );
  };

  const isTeamMode = (currentHackathon as any)?.registrationType !== 'individual';

  const hasCustomForm = Boolean(
    currentHackathon?.customFormFields && currentHackathon.customFormFields.length > 0
  );

  const hasTrackInCustomForm = Boolean(
    currentHackathon?.customFormFields?.some(
      (f: any) =>
        (f.id || '').toLowerCase().includes('track') ||
        (f.label || '').toLowerCase().includes('track')
    )
  );

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      showToast({
        type: 'warning',
        title: 'Code of Conduct',
        message: 'Please certify compliance with the Hackathon Code of Conduct.',
      });
      return;
    }

    // Validate required custom fields
    if (hasCustomForm && currentHackathon.customFormFields) {
      for (const field of currentHackathon.customFormFields) {
        const val = customAnswers[field.id];
        if (field.required) {
          if (
            val === undefined ||
            val === null ||
            val === '' ||
            (Array.isArray(val) && val.length === 0) ||
            (field.type === 'checkbox' && !val)
          ) {
            showToast({
              type: 'warning',
              title: 'Required Field Incomplete',
              message: `Please complete the required field: "${field.label}".`,
            });
            return;
          }
        }

        // Validate enrolment / student ID fields in custom form
        const isFieldStudentId =
          field.type === 'student_id' ||
          (field.id || '').toLowerCase().includes('enrol') ||
          (field.id || '').toLowerCase().includes('student_id') ||
          (field.id || '').toLowerCase().includes('reg_no') ||
          (field.id || '').toLowerCase().includes('regno') ||
          (field.label || '').toLowerCase().includes('enrolment') ||
          (field.label || '').toLowerCase().includes('enrollment') ||
          (field.label || '').toLowerCase().includes('student id') ||
          (field.label || '').toLowerCase().includes('student no') ||
          (field.label || '').toLowerCase().includes('reg no');

        if (isFieldStudentId && val && typeof val === 'string' && val.trim()) {
          const formattedVal = formatUwuEnrolmentId(val.trim());
          if (!isValidUwuEnrolmentId(formattedVal)) {
            showToast({
              type: 'error',
              title: 'Invalid Enrolment ID Format',
              message: `Field "${field.label}" must follow the official format UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).`,
            });
            return;
          }
        }
      }
    } else {
      if (!teamName.trim()) {
        showToast({
          type: 'warning',
          title: 'Squad Name Required',
          message: 'Please provide a name for your hackathon squad.',
        });
        return;
      }
      if (!leader.name.trim() || !leader.email.trim()) {
        showToast({
          type: 'warning',
          title: 'Squad Leader Details Missing',
          message: 'Please provide the leader name and email address.',
        });
        return;
      }
    }

    const creds = extractStudentCredentials(
      customAnswers,
      hasCustomForm ? currentHackathon.customFormFields : undefined,
      {
        name: leader.name,
        email: leader.email,
        regNo: leader.regNo,
        phone: leader.phone,
      }
    );

    const leaderName =
      (hasCustomForm ? creds.studentName : leader.name.trim()) ||
      leader.name.trim() ||
      'Student Participant';
    const leaderEmail =
      (hasCustomForm ? creds.email : leader.email.trim()) ||
      leader.email.trim() ||
      'student@std.uwu.ac.lk';
    const rawRegNo =
      (hasCustomForm ? creds.enrolmentId : leader.regNo.trim()) ||
      leader.regNo.trim() ||
      '';
    const formattedLeaderRegNo = formatUwuEnrolmentId(rawRegNo);

    if (!formattedLeaderRegNo || !isValidUwuEnrolmentId(formattedLeaderRegNo)) {
      showToast({
        type: 'error',
        title: 'Invalid Enrolment ID Format',
        message:
          'Student enrolment number must follow the official format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).',
      });
      return;
    }

    const leaderPhone =
      (hasCustomForm ? creds.phone : leader.phone.trim()) ||
      leader.phone.trim() ||
      '';

    // Validate teammates added one by one
    const validMembers: Array<{ name: string; email: string; regNo: string; role: string }> = [];
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      const hasContent = Boolean(m.name.trim() || m.regId?.trim() || m.email?.trim());
      if (hasContent) {
        if (!m.name.trim()) {
          showToast({
            type: 'warning',
            title: 'Teammate Name Required',
            message: `Please enter the full legal name for Squad Member 0${i + 2}.`,
          });
          return;
        }
        if (!m.regId || !m.regId.trim()) {
          showToast({
            type: 'warning',
            title: 'Enrolment ID Required',
            message: `Please enter the student enrolment number for Squad Member 0${i + 2} (${m.name}).`,
          });
          return;
        }
        const formattedReg = formatUwuEnrolmentId(m.regId.trim());
        if (!isValidUwuEnrolmentId(formattedReg)) {
          showToast({
            type: 'error',
            title: 'Invalid Member Enrolment ID',
            message: `Squad Member 0${i + 2} (${m.name}) has an invalid enrolment ID ("${m.regId}"). Format must be UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).`,
          });
          return;
        }
        validMembers.push({
          name: m.name.trim(),
          email: m.email?.trim() || '',
          regNo: formattedReg,
          role: m.role || `Squad Member ${i + 2}`,
        });
      }
    }

    const minSize = currentHackathon?.teamSizeMin || 1;
    if (isTeamMode && validMembers.length + 1 < minSize) {
      showToast({
        type: 'warning',
        title: 'Minimum Squad Size',
        message: `A minimum squad size of ${minSize} participants (including leader) is required for ${currentHackathon.name}. Please add at least ${minSize - 1} teammate(s).`,
      });
      return;
    }

    const formattedMembers = validMembers;

    const selectedTrackObj =
      currentHackathon.tracks?.find((t) => t.title === track) || currentHackathon.tracks?.[0];

    let customTrack = '';
    for (const [k, v] of Object.entries(customAnswers)) {
      const key = k.toLowerCase();
      if (key.includes('track') || key.includes('domain') || key.includes('category')) {
        if (typeof v === 'string' && v.trim()) {
          customTrack = v.trim();
          break;
        }
      }
    }

    const finalTrackName = hasCustomForm
      ? customTrack || ''
      : track || selectedTrackObj?.title || '';

    let customTeamName = '';
    for (const [k, v] of Object.entries(customAnswers)) {
      const key = k.toLowerCase();
      if (key.includes('team') || key.includes('squad') || key.includes('group')) {
        if (typeof v === 'string' && v.trim()) {
          customTeamName = v.trim();
          break;
        }
      }
    }

    const finalTeamName =
      customTeamName ||
      customAnswers.team_name ||
      customAnswers.teamName ||
      customAnswers.squad_name ||
      teamName.trim() ||
      `${leaderName}'s Squad`;

    const customSolutionTitle =
      customAnswers.solution_title ||
      customAnswers.project_title ||
      customAnswers.projectTitle ||
      '';
    const customPitch =
      customAnswers.pitch_summary ||
      customAnswers.pitch ||
      customAnswers.project_description ||
      '';

    const payload = {
      registrationType: (currentHackathon as any).registrationType || 'team',
      teamName: finalTeamName,
      trackId: selectedTrackObj?.id || '',
      trackName: finalTrackName,
      leaderName,
      leaderEmail,
      leaderRegNo: formattedLeaderRegNo,
      leaderPhone,
      faculty: '',
      membersCount: formattedMembers.length > 0 ? formattedMembers.length + 1 : 1,
      members: formattedMembers,
      solutionTitle: hasCustomForm ? customSolutionTitle : solutionTitle.trim(),
      pitchSummary: hasCustomForm ? customPitch : pitch.trim(),
      azureServices: hasCustomForm ? [] : azureServices,
      customResponses: {
        ...customAnswers,
        ...(formattedMembers.length > 0
          ? {
              members_roster: formattedMembers
                .map((m, idx) => `Member ${idx + 2}: ${m.name} (${m.regNo})`)
                .join(' | '),
              team_members: formattedMembers
                .map((m, idx) => `Member ${idx + 2}: ${m.name} (${m.regNo})`)
                .join(' | '),
            }
          : {}),
      },
    };

    try {
      const res = await apiRegisterForHackathon(currentHackathon.id, payload);
      const ticket = (res as any)?.ticketNumber || (res as any)?.id || `SQUAD-${Date.now().toString().slice(-4)}`;

      const passData: EventPassData = {
        ticketNumber: ticket,
        teamName: finalTeamName,
        studentName: leaderName,
        enrolmentId: formattedLeaderRegNo,
        email: leaderEmail,
        phone: leaderPhone,
        faculty: '',
        trackName: finalTrackName,
        membersCount: formattedMembers.length > 0 ? formattedMembers.length + 1 : 1,
        members: formattedMembers,
        solutionTitle: hasCustomForm ? customSolutionTitle : solutionTitle.trim(),
        eventTitle: currentHackathon.name,
        eventDate: currentHackathon.timelineRange && currentHackathon.timelineRange !== 'TBD' ? currentHackathon.timelineRange : '',
        eventTime: (currentHackathon as any).eventTime || '',
        eventVenue: currentHackathon.venue || '',
        customResponses: Object.keys(customAnswers).length > 0 ? customAnswers : undefined,
      };

      setRegisteredPass(passData);
      setConfirmedSquad({
        ticketNumber: ticket,
        teamName: finalTeamName,
        leaderName: leaderName,
        trackName: finalTrackName,
        membersCount: formattedMembers.length > 0 ? formattedMembers.length + 1 : 1,
      });

      showToast({
        type: 'success',
        title: 'Registration Submitted!',
        message: `Team "${finalTeamName}" registered with code ${ticket}.`,
      });
    } catch (err: any) {
      const duplicateData = err.data || err.response?.data?.data;
      if (err.status === 409 || err.message?.toLowerCase().includes('already registered')) {
        const ticket = duplicateData?.ticketNumber || duplicateData?.id || 'SQUAD-PASS';
        const passData: EventPassData = {
          ticketNumber: ticket,
          teamName: finalTeamName,
          studentName: leaderName,
          enrolmentId: formattedLeaderRegNo,
          email: leaderEmail,
          phone: leaderPhone,
          faculty: '',
          trackName: finalTrackName,
          membersCount: formattedMembers.length > 0 ? formattedMembers.length + 1 : 1,
          members: formattedMembers,
          solutionTitle: hasCustomForm ? customSolutionTitle : solutionTitle.trim(),
          eventTitle: currentHackathon.name,
          eventDate: currentHackathon.timelineRange && currentHackathon.timelineRange !== 'TBD' ? currentHackathon.timelineRange : '',
          eventTime: (currentHackathon as any).eventTime || '',
          eventVenue: currentHackathon.venue || '',
          customResponses: Object.keys(customAnswers).length > 0 ? customAnswers : undefined,
        };
        setRegisteredPass(passData);
        setConfirmedSquad({
          ticketNumber: ticket,
          teamName: finalTeamName,
          leaderName: leaderName,
          trackName: finalTrackName,
          membersCount: formattedMembers.length > 0 ? formattedMembers.length + 1 : 1,
        });
        showToast({
          type: 'info',
          title: 'Registration Found',
          message: 'Your squad is already registered. Your pass has been retrieved.',
        });
        return;
      }

      showToast({
        type: 'error',
        title: 'Registration Failed',
        message: err.message || 'Could not submit squad registration. Please try again.',
      });
    }
  };

  const isRegistrationClosed =
    !currentHackathon ||
    currentHackathon.showRegistration === false ||
    currentHackathon.status === 'Completed' ||
    (currentHackathon as any).registrationType === 'none';

  if (isRegistrationClosed) {
    return (
      <div className="min-h-screen bg-[#061324] text-white flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-xl space-y-4">
          <Trophy className="w-12 h-12 text-slate-500 mx-auto" />
          <h2 className="text-2xl font-extrabold text-white">Registration Portal Closed</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            {currentHackathon
              ? `Registrations are currently closed for "${currentHackathon.name}". Stay tuned for schedule updates and finalist announcements.`
              : 'There are currently no active hackathons open for team registration.'}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {currentHackathon && (
              <Link
                to={`/hackathons/${currentHackathon.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors"
              >
                <span>View Hackathon Details</span>
              </Link>
            )}
            <Link
              to="/hackathons"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-sm transition-colors"
            >
              <span>Explore All Competitions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (registeredPass) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] py-16 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="bg-[#061324] text-white p-6 sm:p-8 text-center border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 tracking-wider">
              SQUAD REGISTRATION CONFIRMED
            </span>
            <h2 className="text-2xl font-extrabold mt-1 text-white">
              {confirmedSquad?.teamName || 'Squad Registration Verified'}
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
              Your squad has been enrolled for {currentHackathon.name}. Keep your official ticket pass for check-in and cloud provisioning.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Official Pass Code:</span>
                <span className="font-mono font-bold text-[#0078D4]">{registeredPass.ticketNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {confirmedSquad?.membersCount && confirmedSquad.membersCount > 1
                    ? 'Squad Captain / Lead:'
                    : 'Participant Name:'}
                </span>
                <span className="font-semibold text-slate-900">
                  {confirmedSquad?.leaderName || leader.name || registeredPass.studentName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Student Enrolment ID:</span>
                <span className="font-mono font-bold text-slate-800">{registeredPass.enrolmentId}</span>
              </div>
              {Boolean(hasTrackInCustomForm || (!hasCustomForm && currentHackathon.showTracks !== false)) && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Selected Track:</span>
                  <span className="font-semibold text-slate-900">{confirmedSquad?.trackName || track}</span>
                </div>
              )}
              {Boolean(registeredPass.solutionTitle) && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Project / Solution:</span>
                  <span className="font-semibold text-slate-900">{registeredPass.solutionTitle}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Squad Strength:</span>
                <span className="font-semibold text-slate-900">
                  {confirmedSquad?.membersCount || 1} Registered Member
                  {(confirmedSquad?.membersCount || 1) > 1 ? 's' : ''}
                </span>
              </div>
              {Boolean(currentHackathon.venue && currentHackathon.venue.trim()) && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Venue:</span>
                  <span className="font-semibold text-slate-900">{currentHackathon.venue}</span>
                </div>
              )}
              {Boolean(registeredPass.members && registeredPass.members.length > 0) && (
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Squad Teammates ({registeredPass.members!.length})
                  </div>
                  <div className="space-y-1.5">
                    {registeredPass.members!.map((m, idx) => (
                      <div key={idx} className="flex justify-between items-center text-slate-700 bg-white p-2 rounded-xl border border-slate-200/80">
                        <span className="font-medium text-xs">Member 0{idx + 2}: {m.name}</span>
                        <span className="font-mono font-bold text-[11px] text-[#0078D4] bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                          {m.regNo}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => downloadPassFile(registeredPass)}
                className="py-3 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Squad Pass</span>
              </button>
              <button
                type="button"
                onClick={() => printPass(registeredPass)}
                className="py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>Print / Save PDF</span>
              </button>
            </div>

            <div className="pt-2 text-center">
              <Link
                to={`/hackathons/${currentHackathon.id}`}
                className="text-xs text-[#0078D4] hover:underline font-semibold"
              >
                Back to Hackathon Overview →
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderMemberIntakeSection = () => {
    const maxCapacity = currentHackathon?.teamSizeMax || 5;

    return (
      <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0078D4]" />
              <h4 className="text-sm font-bold text-slate-900">
                Squad Team Members Intake
              </h4>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200">
                ADD ONE BY ONE
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Add your teammates one by one with their Full Name and Student Enrolment ID (UWU/FAC/YY/XXX).
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded-xl border border-slate-200 shadow-2xs">
              Squad: <strong className="text-[#0078D4]">{members.length + 1}</strong> / {maxCapacity} Participants
            </span>
          </div>
        </div>

        {/* Member Cards List */}
        <div className="space-y-3">
          <AnimatePresence>
            {members.map((member, idx) => {
              const memberNum = idx + 2;
              const cleanReg = member.regId ? formatUwuEnrolmentId(member.regId) : '';
              const isRegValid = cleanReg ? isValidUwuEnrolmentId(cleanReg) : null;

              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0078D4] text-[10px] font-mono font-bold flex items-center justify-center">
                        0{memberNum}
                      </span>
                      <span>Squad Member {memberNum}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeMember(member.id)}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title={`Remove Member ${memberNum}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    {/* Member Full Name */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Student Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                        placeholder="e.g. Sanuthmi Jayawardane"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    </div>

                    {/* Member Student Enrolment ID */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1 flex items-center justify-between">
                        <span>Student Enrolment ID <span className="text-rose-500">*</span></span>
                        <span className="text-[10px] font-mono text-[#0078D4]">UWU/FAC/YY/XXX</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={member.regId}
                          onChange={(e) => updateMember(member.id, 'regId', e.target.value.toUpperCase())}
                          onBlur={(e) => {
                            if (e.target.value) {
                              updateMember(member.id, 'regId', formatUwuEnrolmentId(e.target.value));
                            }
                          }}
                          placeholder="e.g. UWU/CST/22/045"
                          className={`w-full font-mono text-xs px-3 py-2 rounded-xl border ${
                            isRegValid === false
                              ? 'border-rose-300 bg-rose-50/40 text-rose-900 focus:ring-rose-500'
                              : isRegValid === true
                              ? 'border-emerald-300 bg-emerald-50/30 text-emerald-900 focus:ring-emerald-500'
                              : 'border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:ring-[#0078D4]'
                          } focus:outline-none focus:ring-2`}
                        />
                        {isRegValid === true && (
                          <Check className="w-3.5 h-3.5 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      {isRegValid === false && (
                        <p className="text-[10px] text-rose-500 mt-0.5">
                          Must follow format UWU/FAC/YY/XXX
                        </p>
                      )}
                    </div>

                    {/* Member Institutional Email */}
                    <div className="sm:col-span-2 lg:col-span-1">
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        University Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={member.email || ''}
                        onChange={(e) => updateMember(member.id, 'email', e.target.value)}
                        placeholder="e.g. sanu.j@std.uwu.ac.lk"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {members.length === 0 && (
            <div className="py-6 px-4 rounded-xl border border-dashed border-slate-300 bg-white text-center space-y-1">
              <Users className="w-6 h-6 text-slate-300 mx-auto" />
              <p className="text-xs font-semibold text-slate-600">No Teammates Added Yet</p>
              <p className="text-[11px] text-slate-400">
                Click the button below to add your squad members one by one.
              </p>
            </div>
          )}
        </div>

        {/* Add Member Button */}
        {members.length + 1 < maxCapacity ? (
          <button
            type="button"
            onClick={addMember}
            className="w-full py-2.5 px-4 rounded-xl border-2 border-dashed border-blue-300 hover:border-[#0078D4] bg-blue-50/60 hover:bg-blue-50 text-[#0078D4] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Teammate 0{members.length + 2} (Name &amp; Enrolment Number)</span>
          </button>
        ) : (
          <div className="p-2.5 rounded-xl bg-slate-100 text-center text-xs text-slate-500 font-medium">
            Maximum squad capacity of {maxCapacity} members reached.
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC]">
      {/* 1. TOP PORTAL HEADER (Dark Navy) */}
      <section className="bg-[#061324] text-white py-10 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 font-medium">
              <Link to="/hackathons" className="hover:text-cyan-300 transition-colors">
                Competitions
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <Link to={`/hackathons/${currentHackathon.id}`} className="hover:text-cyan-300 transition-colors">
                {currentHackathon.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-semibold">Team Registration</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    LIVE PORTAL-- ZERO ACCOUNT REQUIRED --
                  </span>
                  <span className="text-[10px] text-cyan-400 font-mono">
                    {currentHackathon.edition}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {currentHackathon.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  {currentHackathon.tagline}
                </p>
              </div>

              {/* Clock Widget */}
              <div className="bg-[#0B172B] p-4 rounded-2xl border border-cyan-500/30 text-right self-start md:self-auto shrink-0 min-w-[200px]">
                <div className="text-[10px] text-slate-400 uppercase font-mono flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3 text-cyan-400" />
                  <span>REGISTRATION CLOCK</span>
                </div>
                <div className="text-2xl font-black text-cyan-300 font-mono mt-0.5">
                  {currentHackathon.daysRemaining ?? 12} <span className="text-sm font-sans font-normal text-slate-300">Days Left</span>
                </div>
                {!currentHackathon.hidePrizePool && (
                  <div className="text-[10px] text-amber-300 font-mono mt-1">
                    Total Prize Pool: {currentHackathon.totalPool}
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. STEPPER PROGRESS BAR */}
      <FadeIn direction="down" distance={10} className="bg-white border-b border-slate-200 py-3 shadow-xs sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hasCustomForm ? (
            <div className="flex items-center justify-between max-w-md mx-auto text-xs font-semibold py-1">
              <div className="flex items-center gap-2 text-[#0078D4]">
                <span className="w-5 h-5 rounded-full bg-[#0078D4] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                  1
                </span>
                <span>Step 01 • Application Form</span>
              </div>
              <div className="w-16 h-px bg-slate-300 mx-2" />
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                  2
                </span>
                <span>Step 02: Pass Generation</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between max-w-4xl mx-auto text-xs font-semibold overflow-x-auto py-1">
              <div className="flex items-center gap-2 text-emerald-600 shrink-0">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Step 01: Team Profile</span>
              </div>
              <div className="w-8 h-px bg-slate-300 shrink-0 mx-2" />
              <div className="flex items-center gap-2 text-[#0078D4] shrink-0">
                <span className="w-5 h-5 rounded-full bg-[#0078D4] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                  2
                </span>
                <span>Step 02 • Active: Leader & Squad</span>
              </div>
              <div className="w-8 h-px bg-slate-300 shrink-0 mx-2" />
              <div className="flex items-center gap-2 text-slate-400 shrink-0">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                  3
                </span>
                <span>Step 03: Track Pitch</span>
              </div>
              <div className="w-8 h-px bg-slate-300 shrink-0 mx-2" />
              <div className="flex items-center gap-2 text-slate-400 shrink-0">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                  4
                </span>
                <span>Step 04: Azure Stack</span>
              </div>
              <div className="w-8 h-px bg-slate-300 shrink-0 mx-2" />
              <div className="flex items-center gap-2 text-slate-400 shrink-0">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                  5
                </span>
                <span>Step 05: Submit</span>
              </div>
            </div>
          )}
        </div>
      </FadeIn>

      {/* 3. MAIN FORM BODY (2 Columns) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleFinalSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Builder & Roster */}
          <div className="lg:col-span-8 space-y-8">
            {hasCustomForm ? (
              /* DYNAMIC CUSTOM REGISTRATION FORM ONLY */
              <FadeIn direction="up">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                  {/* Form Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase text-[#0078D4] font-bold bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                          {currentHackathon.edition || 'OFFICIAL APPLICATION FORM'}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 font-bold">
                          REGISTRATION OPEN
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        {currentHackathon.name} Registration
                      </h3>
                      <p className="text-xs text-slate-500 max-w-xl">
                        {currentHackathon.tagline ||
                          'Please complete all required fields below to register and secure your verified entry pass.'}
                      </p>
                    </div>

                    {hackathonsList.length > 1 && (
                      <div className="self-start sm:self-auto shrink-0">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold mb-1">
                          Select Hackathon:
                        </label>
                        <select
                          value={selectedHackathonId}
                          onChange={(e) => handleHackathonChange(e.target.value)}
                          className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        >
                          {hackathonsList.map((h) => (
                            <option key={h.id} value={h.id}>
                              {h.name} {h.edition ? `• ${h.edition}` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Dynamic Custom Form Questions */}
                  <div className="space-y-4">
                    {(() => {
                      let renderedRoster = false;
                      return (
                        <>
                          {currentHackathon.customFormFields!.map((f: any) => {
                            if (isMemberRosterField(f)) {
                              if (renderedRoster) return null;
                              renderedRoster = true;
                              return (
                                <div key={f.id} className="pt-2">
                                  {renderMemberIntakeSection()}
                                </div>
                              );
                            }

                      const isSelect = f.type === 'select' || f.type === 'dropdown';
                      const isTextarea = f.type === 'textarea' || f.type === 'multi_text';
                      const isSingleCheckbox = f.type === 'checkbox';
                      const isMultiCheckboxes = f.type === 'checkboxes';
                      const isRadio = f.type === 'radio';
                      const isStudentId =
                        f.type === 'student_id' ||
                        (f.id || '').toLowerCase().includes('enrol') ||
                        (f.id || '').toLowerCase().includes('student_id') ||
                        (f.id || '').toLowerCase().includes('reg_no') ||
                        (f.id || '').toLowerCase().includes('regno') ||
                        (f.id || '').toLowerCase() === 'reg_id' ||
                        (f.id || '').toLowerCase() === 'reg' ||
                        (f.label || '').toLowerCase().includes('enrolment') ||
                        (f.label || '').toLowerCase().includes('enrollment') ||
                        (f.label || '').toLowerCase().includes('student id') ||
                        (f.label || '').toLowerCase().includes('student no') ||
                        (f.label || '').toLowerCase().includes('reg no') ||
                        (f.label || '').toLowerCase().includes('registration no') ||
                        (f.label || '').toLowerCase().includes('registration number');
                      const isFileUpload = f.type === 'file_upload';

                      return (
                        <div key={f.id} className="space-y-1.5">
                          <label className="block text-xs font-semibold text-slate-700">
                            {f.label} {f.required && <span className="text-rose-500">*</span>}
                          </label>

                          {isSelect ? (
                            <select
                              value={customAnswers[f.id] || ''}
                              onChange={(e) =>
                                setCustomAnswers({ ...customAnswers, [f.id]: e.target.value })
                              }
                              required={f.required}
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                            >
                              <option value="">{f.placeholder || 'Select an option'}</option>
                              {(f.options || []).map((opt: string) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : isTextarea ? (
                            <textarea
                              rows={3}
                              value={customAnswers[f.id] || ''}
                              onChange={(e) =>
                                setCustomAnswers({ ...customAnswers, [f.id]: e.target.value })
                              }
                              placeholder={f.placeholder || ''}
                              required={f.required}
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                            />
                          ) : isSingleCheckbox ? (
                            <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                              <input
                                type="checkbox"
                                checked={Boolean(customAnswers[f.id])}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [f.id]: e.target.checked })
                                }
                                required={f.required}
                                className="mt-0.5 w-4 h-4 rounded text-[#0078D4] focus:ring-[#0078D4]"
                              />
                              <span className="text-xs text-slate-700">{f.placeholder || f.label}</span>
                            </label>
                          ) : isMultiCheckboxes ? (
                            <div className="space-y-1.5 pt-1">
                              {(f.options || []).map((opt: string) => {
                                const selectedOpts: string[] = customAnswers[f.id] || [];
                                const isChecked = selectedOpts.includes(opt);
                                return (
                                  <label key={opt} className="flex items-center gap-2 cursor-pointer select-none">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={(e) => {
                                        const next = e.target.checked
                                          ? [...selectedOpts, opt]
                                          : selectedOpts.filter((item) => item !== opt);
                                        setCustomAnswers({ ...customAnswers, [f.id]: next });
                                      }}
                                      className="w-4 h-4 rounded text-[#0078D4] focus:ring-[#0078D4]"
                                    />
                                    <span className="text-xs text-slate-700">{opt}</span>
                                  </label>
                                );
                              })}
                            </div>
                          ) : isRadio ? (
                            <div className="space-y-1.5 pt-1">
                              {(f.options || []).map((opt: string) => (
                                <label key={opt} className="flex items-center gap-2 cursor-pointer select-none">
                                  <input
                                    type="radio"
                                    name={f.id}
                                    value={opt}
                                    checked={customAnswers[f.id] === opt}
                                    onChange={(e) =>
                                      setCustomAnswers({ ...customAnswers, [f.id]: e.target.value })
                                    }
                                    required={f.required}
                                    className="w-4 h-4 text-[#0078D4] focus:ring-[#0078D4]"
                                  />
                                  <span className="text-xs text-slate-700">{opt}</span>
                                </label>
                              ))}
                            </div>
                          ) : isStudentId ? (
                            <>
                              <input
                                type="text"
                                value={customAnswers[f.id] || ''}
                                onChange={(e) =>
                                  setCustomAnswers({ ...customAnswers, [f.id]: e.target.value.toUpperCase() })
                                }
                                onBlur={(e) => {
                                  if (e.target.value) {
                                    setCustomAnswers({
                                      ...customAnswers,
                                      [f.id]: formatUwuEnrolmentId(e.target.value),
                                    });
                                  }
                                }}
                                placeholder={f.placeholder || 'e.g. UWU/CST/22/045'}
                                required={f.required}
                                className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                              />
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)
                              </p>
                            </>
                          ) : isFileUpload ? (
                            <input
                              type="url"
                              value={customAnswers[f.id] || ''}
                              onChange={(e) =>
                                setCustomAnswers({ ...customAnswers, [f.id]: e.target.value })
                              }
                              placeholder={f.placeholder || 'https://drive.google.com/... or GitHub link'}
                              required={f.required}
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                            />
                          ) : (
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
                              value={customAnswers[f.id] || ''}
                              onChange={(e) =>
                                setCustomAnswers({ ...customAnswers, [f.id]: e.target.value })
                              }
                              placeholder={f.placeholder || ''}
                              required={f.required}
                              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                            />
                          )}
                          {f.helperText && (
                            <p className="text-[10px] text-slate-400 mt-1">{f.helperText}</p>
                          )}
                        </div>
                      );
                    })}

                    {/* If custom form does not have an inline roster field, but registration is for a team, render Member Intake ONCE */}
                    {isTeamMode && !renderedRoster && (
                      <div className="pt-2">
                        {renderMemberIntakeSection()}
                      </div>
                    )}
                  </>
                );
              })()}
            </div>

                  {/* Code of Conduct / Agreement */}
                  <div className="pt-4 border-t border-slate-100">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 rounded text-[#0078D4]"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        I certify that all details submitted are accurate and agree to adhere to the{' '}
                        <strong className="text-slate-800">Microsoft Student Club UWU Code of Conduct</strong>{' '}
                        and hackathon regulations.
                      </span>
                    </label>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/hackathons/${currentHackathon.id}`}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold"
                    >
                      ← Back to Hackathon Details
                    </Link>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Submit Hackathon Registration &amp; Generate Pass</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </FadeIn>
            ) : (
              /* DEFAULT FALLBACK SQUAD REGISTRATION */
              <>
                {/* Confirmed Team Identity Card & Hackathon Selector */}
                <FadeIn direction="up">
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                          HACKATHON COMPETITION SQUAD
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900">
                          {teamName || 'Register Your Hackathon Squad'}
                        </h3>
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                          {currentHackathon.showTracks !== false && (
                            <>
                              <span className="text-[#0078D4] font-medium">{track || 'Select Track'}</span>
                              <span>•</span>
                            </>
                          )}
                          <span>Configuration: <strong>{members.length + 1} of 5 Members</strong></span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <div>
                          <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold mb-1">
                            Selected Hackathon:
                          </label>
                          <select
                            value={selectedHackathonId}
                            onChange={(e) => handleHackathonChange(e.target.value)}
                            className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                          >
                            {hackathonsList.map((h) => (
                              <option key={h.id} value={h.id}>
                                {h.name} {h.edition ? `• ${h.edition}` : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Squad / Team Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your team name (e.g. Azure Titans)"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full text-xs font-bold px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    </div>
                  </div>
                </FadeIn>

            {/* Team Leader Profile (Squad Captain) */}
            <FadeIn direction="up" delay={0.06}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Team Leader Profile</h3>
                      <p className="text-xs text-slate-500">
                        Primary point of contact for hackathon logistics, Azure credit keys, and presentations.
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#0078D4] text-white">
                    SQUAD CAPTAIN
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={leader.name}
                      onChange={(e) => setLeader({ ...leader, name: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>University Email Address *</span>
                      <span className="text-[10px] text-emerald-600">.ac.lk preferred</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={leader.email}
                      onChange={(e) => setLeader({ ...leader, email: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>Student Enrolment / Reg Number *</span>
                      <span className="text-[10px] text-[#0078D4] font-mono">UWU/FAC/YY/XXX</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. UWU/CST/22/045"
                      value={leader.regNo}
                      onChange={(e) => setLeader({ ...leader, regNo: e.target.value.toUpperCase() })}
                      onBlur={() => setLeader({ ...leader, regNo: formatUwuEnrolmentId(leader.regNo) })}
                      className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">
                      Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Active WhatsApp Mobile Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={leader.phone}
                      onChange={(e) => setLeader({ ...leader, phone: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Emergency Contact Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={leader.emergencyPhone}
                      onChange={(e) => setLeader({ ...leader, emergencyPhone: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Squad Team Members Intake */}
            <FadeIn direction="up" delay={0.12}>
              {renderMemberIntakeSection()}
            </FadeIn>

            {/* Track & Solution Blueprint */}
            <FadeIn direction="up" delay={0.16}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">Track & Solution Blueprint</h3>
                  <p className="text-xs text-slate-500">
                    Provide a brief proposal synopsis of the technical product your team plans to build.
                  </p>
                </div>

                <div className="space-y-4">
                  {currentHackathon.showTracks !== false && currentHackathon.tracks && currentHackathon.tracks.length > 0 && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                        <span>Assigned Innovation Track *</span>
                        <span className="text-[10px] font-mono text-[#0078D4]">
                          {currentHackathon.tracks.length} tracks available
                        </span>
                      </label>
                      <select
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      >
                        {currentHackathon.tracks.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.number}: {t.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Solution Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={solutionTitle}
                      onChange={(e) => setSolutionTitle(e.target.value)}
                      placeholder="e.g. AgriSense: Autonomous Crop Stress & Soil Microclimate Predictor"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>Solution Pitch & Architecture Summary (Max 150 words) *</span>
                      <span className="text-[10px] font-mono text-slate-400">84 / 150 words</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={pitch}
                      onChange={(e) => setPitch(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Planned Azure & Microsoft Cloud Services (Tick all relevant)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                      {[
                        'Azure OpenAI Service',
                        'Azure IoT Hub',
                        'Cosmos DB',
                        'Azure Kubernetes (AKS)',
                        'Azure Cognitive Search',
                        'Power Platform Connectors',
                      ].map((srv) => (
                        <label
                          key={srv}
                          className={`p-2.5 rounded-xl border cursor-pointer select-none flex items-center gap-2 transition-colors ${
                            azureServices.includes(srv)
                              ? 'bg-blue-50/70 border-blue-300 text-[#0078D4]'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={azureServices.includes(srv)}
                            onChange={() => toggleAzureService(srv)}
                            className="rounded text-[#0078D4]"
                          />
                          <span className="text-[11px] font-semibold">{srv}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 rounded text-[#0078D4]"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        We certify that all team members are bona-fide registered undergraduate students in Sri Lanka. All proposed intellectual property code will be written during the 36-hour sprint phase in adherence with the <strong className="text-slate-800">Microsoft Student Hackathon Code of Conduct</strong> and academic honesty regulations.
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Bottom Form Actions */}
            <FadeIn direction="up" delay={0.22}>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    showToast({
                      type: 'info',
                      title: 'Draft Saved Locally',
                      message: 'Draft code IX25-984 saved.',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-semibold hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Draft Code: IX25-984</span>
                </button>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/hackathons/${currentHackathon.id}`}
                    className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold"
                  >
                    ← Back to Hackathon Details
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                  >
                    <span>Review & Submit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </FadeIn>
          </>
        )}
      </div>

          {/* Right Column: Prize Pool, Eligibility Checklist & Helpdesk */}
          <div className="lg:col-span-4">
            <StaggerContainer staggerDelay={0.1} className="space-y-6">
              {/* Prize Pool Card */}
              {!currentHackathon.hidePrizePool && currentHackathon.prizes && currentHackathon.prizes.length > 0 && (
                <StaggerItem>
                  <HoverCard lift={4} className="bg-[#0B1426] text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <h4 className="text-sm font-bold flex items-center gap-2 text-white">
                        <Trophy className="w-4 h-4 text-amber-400" />
                        <span>Prize Pool</span>
                      </h4>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">
                        OFFICIAL
                      </span>
                    </div>

                    <div className="space-y-3 text-xs">
                      {currentHackathon.prizes.map((p, idx) => (
                        <div
                          key={p.place}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800"
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] ${
                              idx === 0 ? 'bg-amber-400/20 text-amber-300' : 'bg-slate-700/40 text-slate-300'
                            }`}>
                              {idx + 1}
                            </span>
                            <div>
                              <strong className="block text-white">{p.title || p.place}</strong>
                              <span className="text-[10px] text-slate-400 line-clamp-1">
                                {p.perks?.[0] || 'Official Accolade'}
                              </span>
                            </div>
                          </div>
                          <span className={`font-mono font-bold ${idx === 0 ? 'text-amber-300' : 'text-white'}`}>
                            {p.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </HoverCard>
                </StaggerItem>
              )}

              {/* Eligibility Checklist */}
              <StaggerItem>
                <HoverCard lift={4} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>ELIGIBILITY CHECKLIST</span>
                  </h4>

                  <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>All members must hold valid student IDs from recognized Sri Lankan State or Private universities.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Team sizes strictly bound to 3 - 5 members. Solo or 6+ entries are automatically disqualified.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#0078D4] shrink-0 mt-0.5" />
                      <span><strong>Bonus Point Rule:</strong> Squads demonstrating gender diversity or cross-faculty collaboration receive a +5 seed weighting.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>$200 in Microsoft Azure cloud credits will be allocated upon successful pitch acceptance.</span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Visual Card: UWU Badulla Innovation Hub */}
              <StaggerItem>
                <HoverCard lift={4} className="rounded-3xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900 relative">
                  <div className="h-40 bg-gradient-to-br from-[#061324] via-[#0B1E38] to-[#0A2D54] p-5 text-white flex flex-col justify-between relative">
                    <div
                      className="absolute inset-0 opacity-[0.06] pointer-events-none"
                      style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #50E6FF 1px, transparent 0)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                        <Building2 className="w-4 h-4" />
                        <span>Physical Innovation Lab</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                        Badulla Node
                      </span>
                    </div>
                    <div className="relative z-10">
                      <div className="text-sm font-bold text-white flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#0078D4]" />
                        <span>UWU Main Campus Auditorium</span>
                      </div>
                      <div className="text-[11px] text-slate-300 mt-0.5">
                        Gigabit Fiber Backbone &amp; Cloud Sandbox
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-white text-xs">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs mb-1">
                      <MicrosoftLogoQuad size={14} />
                      <span>UWU Badulla Innovation Hub</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Finalists will be invited for the 36-hour physical hackathon on December 6-7, 2026 at the Uva Wellassa University Main Campus.
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Registration Helpdesk */}
              <StaggerItem>
                <HoverCard lift={4} className="bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-[#0078D4]" />
                    <span>Registration Helpdesk</span>
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Trouble with university emails or need verification assistance for your team roster? Reach out directly to our committee.
                  </p>
                  <div className="space-y-2 pt-1 text-xs">
                    <a
                      href="https://whatsapp.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 font-semibold text-slate-700 transition-colors"
                    >
                      <span>Live WhatsApp Helpdesk</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                    <a
                      href="mailto:inventrix@msclubuwu.org"
                      className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 font-semibold text-[#0078D4] transition-colors"
                    >
                      <span>inventrix@msclubuwu.org</span>
                      <span>→</span>
                    </a>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </form>
      </div>
    </div>
  );
};

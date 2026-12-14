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
  MessageSquare,
  Save,
  Check,
  Edit3,
  MapPin,
  Building2,
  Layers,
  ChevronRight,
  Printer,
  Download,
  CreditCard,
  Upload,
  FileText,
  X,
} from 'lucide-react';
import { MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useNotification } from '../../context/NotificationContext';
import { HACKATHONS_DATA } from '../../data/hackathonsData';
import { HackathonItem } from '../../types';
import { apiGetHackathons, apiRegisterForHackathon } from '../../services/api';
import { getHackathonCountdown } from '../../utils/countdown';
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
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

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
          if (chosen.showTracks !== false && chosen.tracks && chosen.tracks.length > 0) {
            setTrack(chosen.tracks[0].title);
          } else {
            setTrack('');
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
        if (match.showTracks !== false && match.tracks && match.tracks.length > 0) {
          setTrack(match.tracks[0].title);
        } else {
          setTrack('');
        }
      }
    }
  }, [hackathonParam, hackathonsList]);

  const handleHackathonChange = (id: string) => {
    setSelectedHackathonId(id);
    setSearchParams({ hackathon: id });
    const target = hackathonsList.find((h) => h.id === id);
    if (target && target.showTracks !== false && target.tracks && target.tracks.length > 0) {
      setTrack(target.tracks[0].title);
    } else {
      setTrack('');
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
  const [paymentReceipt, setPaymentReceipt] = useState('');
  const [paymentReceiptName, setPaymentReceiptName] = useState('');
  const [isProcessingReceipt, setIsProcessingReceipt] = useState(false);

  const [agreed, setAgreed] = useState(true);

  const handleReceiptFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validMime =
      ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'].includes(file.type) ||
      /\.(png|jpe?g|webp|pdf)$/i.test(file.name);

    if (!validMime) {
      showToast({
        type: 'error',
        title: 'Unsupported File Format',
        message: 'Please upload a PNG, JPG, WEBP image or PDF payment receipt.',
      });
      return;
    }

    if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
      if (file.size > 2 * 1024 * 1024) {
        showToast({
          type: 'warning',
          title: 'PDF Too Large',
          message: 'Please upload a PDF receipt smaller than 2 MB.',
        });
        return;
      }
      setIsProcessingReceipt(true);
      const reader = new FileReader();
      reader.onload = () => {
        setPaymentReceipt(typeof reader.result === 'string' ? reader.result : '');
        setPaymentReceiptName(file.name);
        setIsProcessingReceipt(false);
      };
      reader.onerror = () => {
        setIsProcessingReceipt(false);
        showToast({
          type: 'error',
          title: 'Upload Failed',
          message: 'Could not read the selected PDF file.',
        });
      };
      reader.readAsDataURL(file);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast({
        type: 'warning',
        title: 'Image Too Large',
        message: 'Please select an image smaller than 10 MB.',
      });
      return;
    }

    setIsProcessingReceipt(true);
    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      const img = new Image();
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          setPaymentReceipt(compressed);
        } else {
          setPaymentReceipt(rawDataUrl);
        }
        setPaymentReceiptName(file.name);
        setIsProcessingReceipt(false);
      };
      img.onerror = () => {
        setPaymentReceipt(rawDataUrl);
        setPaymentReceiptName(file.name);
        setIsProcessingReceipt(false);
      };
      img.src = rawDataUrl;
    };
    reader.onerror = () => {
      setIsProcessingReceipt(false);
      showToast({
        type: 'error',
        title: 'Upload Failed',
        message: 'Could not read the selected image.',
      });
    };
    reader.readAsDataURL(file);
  };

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

  const handleLeaderChange = (field: string, val: string) => {
    setLeader((prev) => ({ ...prev, [field]: val }));
  };

  const handleTeamNameChange = (val: string) => {
    setTeamName(val);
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

    // Validate required custom fields & ALL UWU student enrolment IDs when using custom form
    const seenCustomEnrolments = new Map<string, string>();
    const extractedCustomEnrolments: string[] = [];
    const normalizedCustomAnswers: Record<string, any> = { ...customAnswers };

    if (hasCustomForm && currentHackathon.customFormFields) {
      for (const field of currentHackathon.customFormFields) {
        const val = normalizedCustomAnswers[field.id];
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
        const fId = (field.id || '').toLowerCase();
        const fLabel = (field.label || '').toLowerCase();
        const isFieldStudentId =
          field.type === 'student_id' ||
          fId.includes('enrol') ||
          fId.includes('student_id') ||
          fId.includes('studentid') ||
          fId.includes('reg_no') ||
          fId.includes('regno') ||
          fId.includes('reg_id') ||
          fLabel.includes('enrol') ||
          fLabel.includes('student id') ||
          fLabel.includes('student no') ||
          fLabel.includes('reg no') ||
          fLabel.includes('registration no') ||
          fLabel.includes('registration number');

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

          const upperVal = formattedVal.toUpperCase();
          if (seenCustomEnrolments.has(upperVal)) {
            showToast({
              type: 'error',
              title: 'Duplicate Enrolment Number',
              message: `Duplicate enrolment ID "${formattedVal}" found in "${field.label}" (already entered in "${seenCustomEnrolments.get(upperVal)}"). Every student must have a unique enrolment ID.`,
            });
            return;
          }
          seenCustomEnrolments.set(upperVal, field.label);
          extractedCustomEnrolments.push(formattedVal);
          normalizedCustomAnswers[field.id] = formattedVal;
        }
      }
    }

    // Validate Squad Name (required in default team mode; optional/extracted in custom form mode)
    const effectiveTeamName =
      teamName.trim() ||
      normalizedCustomAnswers.team_name ||
      normalizedCustomAnswers.teamName ||
      normalizedCustomAnswers.squad_name ||
      '';

    if (!hasCustomForm && isTeamMode && !effectiveTeamName.trim()) {
      showToast({
        type: 'warning',
        title: 'Squad Name Required',
        message: 'Please provide a name for your hackathon squad.',
      });
      return;
    }

    // Extract Leader / Applicant Credentials
    const creds = extractStudentCredentials(
      normalizedCustomAnswers,
      hasCustomForm ? currentHackathon.customFormFields : undefined,
      hasCustomForm
        ? undefined
        : {
            name: leader.name,
            email: leader.email,
            regNo: leader.regNo,
            phone: leader.phone,
          }
    );

    const leaderName = (
      (!hasCustomForm ? leader.name.trim() : '') ||
      normalizedCustomAnswers.leader_name ||
      normalizedCustomAnswers.leaderName ||
      normalizedCustomAnswers.team_leader_name ||
      normalizedCustomAnswers.captain_name ||
      creds.studentName ||
      ''
    ).trim();

    if (!leaderName) {
      showToast({
        type: 'warning',
        title: hasCustomForm ? 'Applicant Name Required' : 'Team Leader Name Required',
        message: hasCustomForm
          ? 'Please include your full name in the registration form.'
          : 'Please provide the full legal name for the Team Leader (Squad Captain).',
      });
      return;
    }

    const leaderEmail = (
      (!hasCustomForm ? leader.email.trim() : '') ||
      normalizedCustomAnswers.leader_email ||
      normalizedCustomAnswers.email ||
      creds.email ||
      (hasCustomForm ? 'student@std.uwu.ac.lk' : '')
    ).trim();

    if (!leaderEmail) {
      showToast({
        type: 'warning',
        title: 'Email Required',
        message: 'Please provide a valid university email address.',
      });
      return;
    }

    const rawRegNo = (
      (!hasCustomForm ? leader.regNo.trim() : '') ||
      normalizedCustomAnswers.leader_reg_no ||
      normalizedCustomAnswers.reg_no ||
      creds.enrolmentId ||
      extractedCustomEnrolments[0] ||
      ''
    ).trim();
    const formattedLeaderRegNo = formatUwuEnrolmentId(rawRegNo);

    if (!formattedLeaderRegNo || !isValidUwuEnrolmentId(formattedLeaderRegNo)) {
      showToast({
        type: 'error',
        title: 'Invalid Enrolment ID',
        message:
          'A valid UWU student enrolment number is required in the format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).',
      });
      return;
    }

    const leaderPhone = (
      (!hasCustomForm ? leader.phone.trim() : '') ||
      normalizedCustomAnswers.leader_phone ||
      normalizedCustomAnswers.phone ||
      creds.phone ||
      ''
    ).trim();

    if (!hasCustomForm && !leaderPhone) {
      showToast({
        type: 'warning',
        title: 'Leader Phone Required',
        message: 'Please provide an active mobile/WhatsApp contact number for the Team Leader.',
      });
      return;
    }

    // Enforce unique student enrolment IDs across leader and all teammates (default form mode)
    const squadEnrolments = new Map<string, string>();
    squadEnrolments.set(formattedLeaderRegNo.toUpperCase(), `Team Leader (${leaderName})`);

    const validMembers: Array<{ name: string; email: string; regNo: string; role: string }> = [];
    if (!hasCustomForm) {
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

          const upperMemberReg = formattedReg.toUpperCase();
          if (squadEnrolments.has(upperMemberReg)) {
            const conflictingEntity = squadEnrolments.get(upperMemberReg);
            showToast({
              type: 'error',
              title: 'Duplicate Enrolment Number',
              message: `Squad Member 0${i + 2} (${m.name}) cannot have the duplicate enrolment number "${formattedReg}". It is already assigned to ${conflictingEntity}. Every squad participant must have a unique enrolment ID.`,
            });
            return;
          }
          squadEnrolments.set(upperMemberReg, `Squad Member 0${i + 2} (${m.name})`);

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
    }

    const formattedMembers = validMembers;

    const canSelectTrack =
      currentHackathon.showTracks !== false &&
      Boolean(currentHackathon.tracks && currentHackathon.tracks.length > 0);
    const selectedTrackObj =
      canSelectTrack && !hasCustomForm
        ? currentHackathon.tracks?.find((t) => t.title === track) || currentHackathon.tracks?.[0]
        : undefined;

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
      ? hasTrackInCustomForm
        ? customTrack || ''
        : ''
      : canSelectTrack
      ? track || selectedTrackObj?.title || ''
      : '';

    let customTeamName = '';
    for (const [k, v] of Object.entries(customAnswers)) {
      const key = k.toLowerCase();
      if (
        (key.includes('team') || key.includes('squad') || key.includes('group')) &&
        !key.includes('leader') &&
        !key.includes('captain') &&
        !key.includes('lead') &&
        !key.includes('member')
      ) {
        if (typeof v === 'string' && v.trim()) {
          customTeamName = v.trim();
          break;
        }
      }
    }

    const finalTeamName =
      effectiveTeamName ||
      customTeamName ||
      customAnswers.team_name ||
      customAnswers.teamName ||
      customAnswers.squad_name ||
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

    const showBlueprint = !hasCustomForm && currentHackathon.showSolutionBlueprint !== false;

    if (currentHackathon.enablePaymentReceipt && !paymentReceipt) {
      showToast({
        type: 'warning',
        title: 'Payment Receipt Required',
        message: 'Please upload your payment receipt before submitting registration.',
      });
      return;
    }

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
      solutionTitle: hasCustomForm ? customSolutionTitle : showBlueprint ? solutionTitle.trim() : '',
      pitchSummary: hasCustomForm ? customPitch : showBlueprint ? pitch.trim() : '',
      azureServices: showBlueprint ? azureServices : [],
      paymentReceipt: currentHackathon.enablePaymentReceipt ? paymentReceipt : '',
      paymentReceiptName: currentHackathon.enablePaymentReceipt ? paymentReceiptName : '',
      customResponses: hasCustomForm ? normalizedCustomAnswers : {},
    };

    if (!currentHackathon || !currentHackathon.id) {
      showToast({
        type: 'error',
        title: 'Hackathon Not Found',
        message: 'No active hackathon selected for registration. Please select a valid competition.',
      });
      return;
    }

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
        solutionTitle: hasCustomForm ? customSolutionTitle : showBlueprint ? solutionTitle.trim() : '',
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
      const errorMsg =
        err.message ||
        err.response?.data?.message ||
        (err.status === 409
          ? 'A participant or squad is already registered under this enrolment ID or email.'
          : 'Could not submit squad registration. Please try again.');

      showToast({
        type: 'error',
        title: err.status === 409 ? 'Registration Conflict' : 'Registration Failed',
        message: errorMsg,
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
    const cleanLeaderReg = formatUwuEnrolmentId(
      leader.regNo ||
      customAnswers.leader_reg_no ||
      customAnswers.reg_no ||
      ''
    ).toUpperCase();

    return (
      <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0078D4]" />
              <h4 className="text-sm font-bold text-slate-900">
                Team Members
              </h4>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200">
                Add Teammates
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Add your teammates one by one with their Full Name and Student Enrolment ID (UWU/FAC/YY/XXX).
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-700 bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-2xs">
              Team Size: <strong className="text-[#0078D4]">{members.length + 1}</strong> / {maxCapacity} Members
            </span>
          </div>
        </div>

        {/* Member Cards List */}
        <div className="space-y-3">
          <AnimatePresence>
            {members.map((member, idx) => {
              const memberNum = idx + 2;
              const cleanReg = member.regId ? formatUwuEnrolmentId(member.regId).toUpperCase() : '';
              const isRegValid = cleanReg ? isValidUwuEnrolmentId(cleanReg) : null;
              const isDuplicateOfLeader = Boolean(cleanReg && cleanLeaderReg && cleanReg === cleanLeaderReg);
              const isDuplicateOfOtherMember = Boolean(
                cleanReg &&
                members.some((other, oIdx) => oIdx !== idx && other.regId && formatUwuEnrolmentId(other.regId).toUpperCase() === cleanReg)
              );
              const isDuplicate = isDuplicateOfLeader || isDuplicateOfOtherMember;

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
                            isDuplicate
                              ? 'border-rose-400 bg-rose-50/50 text-rose-900 focus:ring-rose-500'
                              : isRegValid === false
                              ? 'border-rose-300 bg-rose-50/40 text-rose-900 focus:ring-rose-500'
                              : isRegValid === true
                              ? 'border-emerald-300 bg-emerald-50/30 text-emerald-900 focus:ring-emerald-500'
                              : 'border-slate-200 bg-slate-50/50 text-slate-800 focus:bg-white focus:ring-[#0078D4]'
                          } focus:outline-none focus:ring-2`}
                        />
                        {isRegValid === true && !isDuplicate && (
                          <Check className="w-3.5 h-3.5 text-emerald-600 absolute right-2.5 top-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      {isDuplicate && (
                        <p className="text-[10px] font-semibold text-rose-600 mt-0.5 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>
                            {isDuplicateOfLeader
                              ? 'Duplicate! Same as Team Leader enrolment ID.'
                              : 'Duplicate! Already used by another squad member.'}
                          </span>
                        </p>
                      )}
                      {!isDuplicate && isRegValid === false && (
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
      {/* 1. REGISTRATION HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7FAFF] via-white to-[#EDF7FF] text-slate-900 py-10 border-b border-blue-100">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 font-medium">
              <Link to="/hackathons" className="hover:text-[#0078D4] transition-colors">
                Hackathons
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <Link to={`/hackathons/${currentHackathon.id}`} className="hover:text-[#0078D4] transition-colors">
                {currentHackathon.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[#0078D4] font-semibold">Team Registration</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Registration open
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {currentHackathon.edition}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                  {currentHackathon.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                  {currentHackathon.tagline}
                </p>
              </div>

              {/* Clock Widget */}
              <div className="bg-white p-4 rounded-2xl border border-blue-100 text-right self-start md:self-auto shrink-0 min-w-[200px] shadow-sm">
                <div className="text-[10px] text-slate-500 uppercase flex items-center justify-end gap-1.5">
                  <Clock className="w-3 h-3 text-[#0078D4]" />
                  <span>Time remaining</span>
                </div>
                {(() => {
                  const cd = getHackathonCountdown(currentHackathon);
                  if (cd.hasValidTarget && cd.isExpired) {
                    return (
                      <div className="text-xl font-black text-rose-600 mt-0.5">
                        Closed
                      </div>
                    );
                  }
                  if (cd.hasValidTarget && cd.days === 0) {
                    return (
                      <div className="text-2xl font-black text-[#0078D4] mt-0.5">
                        {cd.hours}h {String(cd.mins).padStart(2, '0')}m{' '}
                        <span className="text-sm font-sans font-normal text-slate-500">left</span>
                      </div>
                    );
                  }
                  const displayDays = cd.hasValidTarget ? cd.days : (currentHackathon.daysRemaining ?? 12);
                  return (
                    <div className="text-2xl font-black text-[#0078D4] mt-0.5">
                      {displayDays}{' '}
                      <span className="text-sm font-sans font-normal text-slate-500">
                        {displayDays === 1 ? 'day left' : 'days left'}
                      </span>
                    </div>
                  );
                })()}
                {currentHackathon.registrationCutoff && currentHackathon.registrationCutoff !== 'TBD' && (
                  <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                    Cutoff: {currentHackathon.registrationCutoff}
                  </div>
                )}
                {!currentHackathon.hidePrizePool && (
                  <div className="text-[10px] text-amber-500 font-mono mt-1">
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
              {currentHackathon.showSolutionBlueprint !== false && (
                <>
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
                </>
              )}
              <div className="w-8 h-px bg-slate-300 shrink-0 mx-2" />
              <div className="flex items-center gap-2 text-slate-400 shrink-0">
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                  {currentHackathon.showSolutionBlueprint !== false ? 5 : 3}
                </span>
                <span>
                  Step {currentHackathon.showSolutionBlueprint !== false ? '05' : '03'}: Submit
                </span>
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
            {/* 1. Squad / Team Identity & Hackathon Selector Card */}
            <FadeIn direction="up">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase text-[#0078D4] font-bold bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                        {currentHackathon.edition || 'HACKATHON COMPETITION SQUAD'}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 font-bold">
                        REGISTRATION OPEN
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      {teamName ? `${teamName}` : `${currentHackathon.name} Registration`}
                    </h3>
                    <p className="text-xs text-slate-500 max-w-xl">
                      {currentHackathon.tagline ||
                        'Complete the official registration form below to secure your entry pass.'}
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

                {!hasCustomForm && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Squad / Team Name */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Squad / Team Name {isTeamMode && <span className="text-rose-500">*</span>}
                      </label>
                      <input
                        type="text"
                        required={isTeamMode}
                        placeholder="Enter your official team name (e.g. Azure Titans)"
                        value={teamName}
                        onChange={(e) => handleTeamNameChange(e.target.value)}
                        className="w-full text-xs font-bold px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    </div>

                    {/* Assigned Innovation Track (if hackathon has tracks) */}
                    {currentHackathon.showTracks !== false &&
                      currentHackathon.tracks &&
                      currentHackathon.tracks.length > 0 &&
                      !hasTrackInCustomForm && (
                        <div className="sm:col-span-2">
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
                  </div>
                )}
              </div>
            </FadeIn>

            {/* 2. Team Leader Profile (Disabled when Custom Form is active) */}
            {!hasCustomForm && (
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
                        Primary point of contact for hackathon logistics, team announcements, and Azure credit keys.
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
                      Team Leader Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter leader's full legal name (e.g. Kasun Jayawardena)"
                      value={leader.name}
                      onChange={(e) => handleLeaderChange('name', e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>
                        University Email Address <span className="text-rose-500">*</span>
                      </span>
                      <span className="text-[10px] text-emerald-600">.ac.lk preferred</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. student@std.uwu.ac.lk"
                      value={leader.email}
                      onChange={(e) => handleLeaderChange('email', e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                      <span>
                        Student Enrolment / Reg Number <span className="text-rose-500">*</span>
                      </span>
                      <span className="text-[10px] text-[#0078D4] font-mono">UWU/FAC/YY/XXX</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. UWU/CST/22/045"
                      value={leader.regNo}
                      onChange={(e) => handleLeaderChange('regNo', e.target.value.toUpperCase())}
                      onBlur={() => handleLeaderChange('regNo', formatUwuEnrolmentId(leader.regNo))}
                      className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Active WhatsApp Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +94 77 123 4567"
                      value={leader.phone}
                      onChange={(e) => handleLeaderChange('phone', e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Emergency Contact Number (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. +94 71 987 6543"
                      value={leader.emergencyPhone}
                      onChange={(e) => setLeader({ ...leader, emergencyPhone: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
            )}

            {/* 3. Custom Registration Form (Replaces default registration fields when active) */}
            {hasCustomForm && currentHackathon.customFormFields && currentHackathon.customFormFields.length > 0 && (
                <FadeIn direction="up" delay={0.1}>
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="text-base font-bold text-slate-900">Registration Application Form</h3>
                      <p className="text-xs text-slate-500">
                        Complete all required registration fields for {currentHackathon.name}.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {currentHackathon.customFormFields
                        .map((f: any) => {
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
                    </div>
                  </div>
                </FadeIn>
              )}

            {/* 4. Squad Team Members Intake (Disabled when Custom Form is active) */}
            {!hasCustomForm && isTeamMode && (
              <FadeIn direction="up" delay={0.12}>
                {renderMemberIntakeSection()}
              </FadeIn>
            )}

            {/* 5. Track & Solution Blueprint (if not in custom form & not hidden by admin) */}
            {!hasCustomForm && currentHackathon.showSolutionBlueprint !== false && (
              <FadeIn direction="up" delay={0.16}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                  <div className="pb-3 border-b border-slate-100">
                    <h3 className="text-base font-bold text-slate-900">Track &amp; Solution Blueprint</h3>
                    <p className="text-xs text-slate-500">
                      Provide a brief proposal synopsis of the technical product your team plans to build.
                    </p>
                  </div>

                  <div className="space-y-4">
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
                        <span>Solution Pitch &amp; Architecture Summary (Max 150 words) *</span>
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
                        Planned Azure &amp; Microsoft Cloud Services (Tick all relevant)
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
                  </div>
                </div>
              </FadeIn>
            )}

            {/* 5b. Payment Notice & Payment Receipt Upload */}
            {(currentHackathon.enablePaymentNotice || currentHackathon.enablePaymentReceipt) && (
              <FadeIn direction="up" delay={0.18}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                  <div className="pb-3 border-b border-slate-100 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#0078D4]" />
                    <h3 className="text-base font-bold text-slate-900">
                      Payment Details &amp; Receipt Upload
                    </h3>
                  </div>

                  {currentHackathon.enablePaymentNotice && currentHackathon.paymentNotice?.trim() && (
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 space-y-1.5">
                      <div className="font-bold flex items-center gap-1.5 text-amber-900 uppercase tracking-wider text-[11px]">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Payment Notice</span>
                      </div>
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {currentHackathon.paymentNotice}
                      </p>
                    </div>
                  )}

                  {currentHackathon.enablePaymentReceipt && (
                    <div className="space-y-3">
                      <label className="block text-xs font-semibold text-slate-700">
                        Upload Payment Receipt (PNG, JPG, WEBP, or PDF) <span className="text-rose-500">*</span>
                      </label>

                      {!paymentReceipt ? (
                        <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#0078D4] bg-slate-50/70 hover:bg-blue-50/40 cursor-pointer transition-all text-center">
                          <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0078D4] flex items-center justify-center">
                            <Upload className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-[#0078D4]">
                              {isProcessingReceipt ? 'Processing receipt...' : 'Click to upload payment receipt'}
                            </span>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Accepted formats: PNG, JPG, WEBP or PDF
                            </p>
                          </div>
                          <input
                            type="file"
                            accept=".png,.jpg,.jpeg,.webp,.pdf,image/png,image/jpeg,image/webp,application/pdf"
                            onChange={handleReceiptFileChange}
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 truncate">
                                  {paymentReceiptName || 'Payment Receipt Attached'}
                                </div>
                                <div className="text-[10px] text-emerald-700 font-semibold">
                                  Receipt ready for submission
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentReceipt('');
                                setPaymentReceiptName('');
                              }}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                              title="Remove Receipt"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          {/^data:image\//i.test(paymentReceipt) && (
                            <img
                              src={paymentReceipt}
                              alt="Uploaded payment receipt preview"
                              className="max-h-56 rounded-xl border border-slate-200 bg-white object-contain"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* 6. Code of Conduct & Bottom Form Actions */}
            <FadeIn direction="up" delay={0.2}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 rounded text-[#0078D4]"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      We certify that all team members are registered undergraduate students in Sri Lanka. All proposed intellectual property code will be developed in adherence with the{' '}
                      <strong className="text-slate-800">Microsoft Student Hackathon Code of Conduct</strong> and academic honesty regulations.
                    </span>
                  </label>
                </div>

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

              {/* Eligibility Checklist (Editable & Toggleable by Admin) */}
              {currentHackathon.showRegistrationEligibility !== false && (
                <StaggerItem>
                  <HoverCard lift={4} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>ELIGIBILITY CHECKLIST</span>
                    </h4>

                    <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                      {(currentHackathon.eligibility && currentHackathon.eligibility.length > 0
                        ? currentHackathon.eligibility
                        : [
                            'All members must hold valid student IDs from recognized Sri Lankan universities.',
                            `Team sizes strictly bound to ${currentHackathon.teamSizeMin || 1} - ${currentHackathon.teamSizeMax || 5} members.`,
                            'All submitted code and prototypes must comply with the competition Code of Conduct.',
                          ]
                      ).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </HoverCard>
                </StaggerItem>
              )}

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

            </StaggerContainer>
          </div>
        </form>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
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
} from 'lucide-react';
import { MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useNotification } from '../../context/NotificationContext';
import { HACKATHONS_DATA } from '../../data/hackathonsData';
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

  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(
    hackathonParam && HACKATHONS_DATA.some((h) => h.id === hackathonParam)
      ? hackathonParam
      : 'inventrix-2026'
  );

  const currentHackathon =
    HACKATHONS_DATA.find((h) => h.id === selectedHackathonId) || HACKATHONS_DATA[0];

  const [activeStep, setActiveStep] = useState(2);
  const [teamName, setTeamName] = useState('Nexus Innovators');
  const [track, setTrack] = useState(
    currentHackathon.tracks[0]?.title || 'AgriTech & Climate Intelligence'
  );

  useEffect(() => {
    if (hackathonParam && HACKATHONS_DATA.some((h) => h.id === hackathonParam)) {
      setSelectedHackathonId(hackathonParam);
      const match = HACKATHONS_DATA.find((h) => h.id === hackathonParam);
      if (match && match.tracks.length > 0) {
        setTrack(match.tracks[0].title);
      }
    }
  }, [hackathonParam]);

  const handleHackathonChange = (id: string) => {
    setSelectedHackathonId(id);
    setSearchParams({ hackathon: id });
    const target = HACKATHONS_DATA.find((h) => h.id === id);
    if (target && target.tracks.length > 0) {
      setTrack(target.tracks[0].title);
    }
  };

  const [leader, setLeader] = useState({
    name: 'Danuka Kaveen Bandara',
    email: 'cst21045@std.uwu.ac.lk',
    regNo: 'UWU/CST/21/045',
    faculty: 'Uva Wellassa University of Sri Lanka (FAS)',
    phone: '+94 77 412 8890',
    emergencyPhone: '+94 71 889 0012',
  });

  const [members, setMembers] = useState([
    {
      id: '2',
      roleTitle: 'Frontend & UI Specialist',
      name: 'Sanuthmi Jayawardane',
      email: 'sanu.j@ict.kln.ac.lk',
      regId: 'KLN/FCT/2021/119',
      role: 'Frontend & UX / UI Designer',
    },
    {
      id: '3',
      roleTitle: 'Cloud & Backend Engineer',
      name: 'Mohamed Rizwan',
      email: 'm.rizwan@eng.pdn.ac.lk',
      regId: 'E/19/284',
      role: 'Cloud Infrastructure Engineer',
    },
    {
      id: '4',
      roleTitle: 'AI & Data Specialist',
      name: 'Tharushi Wickramasinghe',
      email: 'tharushi.w@iit.ac.lk',
      regId: 'IIT/2022/6721',
      role: 'AI / Machine Learning Specialist',
    },
  ]);

  const [solutionTitle, setSolutionTitle] = useState(
    'AgriSense: Autonomous Crop Stress & Soil Microclimate Predictor'
  );
  const [pitch, setPitch] = useState(
    'AgriSense combines lightweight edge IoT telemetry with Microsoft Azure OpenAI models to predict crop pathology 72 hours before visible symptoms arise in commercial tea and vegetable cultivations. Using Azure IoT Hub for sensor telemetry ingestion and Azure Cosmos DB for real-time spatial indexing, our model delivers actionable fertilizer adjustments straight to rural farmers.'
  );

  const [azureServices, setAzureServices] = useState<string[]>([
    'Azure OpenAI Service',
    'Azure IoT Hub',
    'Cosmos DB',
    'Azure Cognitive Search',
  ]);

  const [agreed, setAgreed] = useState(true);

  const toggleAzureService = (service: string) => {
    setAzureServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const removeMember = (id: string) => {
    if (members.length <= 1) {
      showToast({
        type: 'warning',
        title: 'Minimum Squad Size',
        message: 'A minimum of 3 squad members (including leader) is required.',
      });
      return;
    }
    setMembers(members.filter((m) => m.id !== id));
  };

  const addMember = () => {
    if (members.length >= 4) {
      showToast({
        type: 'warning',
        title: 'Squad Size Limit',
        message: 'Maximum squad capacity is 5 participants.',
      });
      return;
    }
    const newId = String(Date.now());
    setMembers([
      ...members,
      {
        id: newId,
        roleTitle: `Member ${members.length + 2}: Engineer`,
        name: '',
        email: '',
        regId: '',
        role: 'Full Stack Engineer',
      },
    ]);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      showToast({
        type: 'warning',
        title: 'Code of Conduct',
        message: 'Please certify compliance with the Hackathon Code of Conduct.',
      });
      return;
    }

    showToast({
      type: 'success',
      title: 'Squad Registration Submitted!',
      message: `Team "${teamName}" registered with code IX25-984. Azure sandbox will be provisioned.`,
    });
    navigate('/hackathons');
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
                <div className="text-[10px] text-amber-300 font-mono mt-1">
                  Total Prize Pool: {currentHackathon.totalPool}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. STEPPER PROGRESS BAR */}
      <FadeIn direction="down" distance={10} className="bg-white border-b border-slate-200 py-3 shadow-xs sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </FadeIn>

      {/* 3. MAIN FORM BODY (2 Columns) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleFinalSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Builder & Roster */}
          <div className="lg:col-span-8 space-y-8">
            {/* Confirmed Team Identity Card & Hackathon Selector */}
            <FadeIn direction="up">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                        CONFIRMED TEAM IDENTITY
                      </span>
                      <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                        Verified Code: IX25-984
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">{teamName}</h3>
                    <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                      <span className="text-[#0078D4] font-medium">{track}</span>
                      <span>•</span>
                      <span>Configuration: <strong>{members.length + 1} of 5 Members</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <div className="text-right">
                      <label className="text-[10px] font-mono text-slate-400 block uppercase">
                        Target Competition:
                      </label>
                      <select
                        value={selectedHackathonId}
                        onChange={(e) => handleHackathonChange(e.target.value)}
                        className="text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      >
                        {HACKATHONS_DATA.filter((h) => h.status !== 'Completed').map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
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
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Student Enrolment / Reg Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={leader.regNo}
                      onChange={(e) => setLeader({ ...leader, regNo: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Primary University / Faculty *
                    </label>
                    <input
                      type="text"
                      required
                      value={leader.faculty}
                      onChange={(e) => setLeader({ ...leader, faculty: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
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

            {/* Squad Roster Builder */}
            <FadeIn direction="up" delay={0.12}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Squad Roster Builder</h3>
                    <p className="text-xs text-slate-500">
                      Minimum 3, maximum 5 participants per squad. Multi-disciplinary skill-mix is strongly recommended.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-[#0078D4]">
                      Members: {members.length + 1} / 5
                    </span>
                  </div>
                </div>

                {/* Dynamic Member Cards */}
                <div className="space-y-4">
                  <AnimatePresence>
                    {members.map((member, idx) => (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.25 }}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3 relative group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0078D4] text-[10px] flex items-center justify-center font-mono">
                              0{idx + 2}
                            </span>
                            <span>Member {idx + 2}: {member.roleTitle}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeMember(member.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                            title="Remove member"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="text-slate-500 block mb-1">Full Name *</label>
                            <input
                              type="text"
                              required
                              value={member.name}
                              onChange={(e) => {
                                const updated = [...members];
                                updated[idx].name = e.target.value;
                                setMembers(updated);
                              }}
                              placeholder="e.g. Sanuthmi Jayawardane"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                            />
                          </div>

                          <div>
                            <label className="text-slate-500 block mb-1">Institutional Email *</label>
                            <input
                              type="email"
                              required
                              value={member.email}
                              onChange={(e) => {
                                const updated = [...members];
                                updated[idx].email = e.target.value;
                                setMembers(updated);
                              }}
                              placeholder="e.g. sanu.j@ict.kln.ac.lk"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                            />
                          </div>

                          <div>
                            <label className="text-slate-500 block mb-1">Student Reg ID *</label>
                            <input
                              type="text"
                              required
                              value={member.regId}
                              onChange={(e) => {
                                const updated = [...members];
                                updated[idx].regId = e.target.value;
                                setMembers(updated);
                              }}
                              placeholder="e.g. KLN/FCT/2021/119"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                            />
                          </div>

                          <div>
                            <label className="text-slate-500 block mb-1">Assigned Specialization / Role *</label>
                            <input
                              type="text"
                              required
                              value={member.role}
                              onChange={(e) => {
                                const updated = [...members];
                                updated[idx].role = e.target.value;
                                setMembers(updated);
                              }}
                              placeholder="e.g. Frontend & UX / UI Designer"
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Add Member button */}
                <div className="flex items-center justify-between pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addMember}
                    disabled={members.length >= 4}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0078D4] hover:text-[#106EBE] disabled:opacity-50"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add Squad Member (Max 5)</span>
                  </motion.button>
                  <span className="text-[11px] text-emerald-600 font-medium">
                    Slot status: {5 - (members.length + 1)} slot available
                  </span>
                </div>
              </div>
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
          </div>

          {/* Right Column: Prize Pool, Eligibility Checklist & Helpdesk */}
          <div className="lg:col-span-4">
            <StaggerContainer staggerDelay={0.1} className="space-y-6">
              {/* Prize Pool Card */}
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

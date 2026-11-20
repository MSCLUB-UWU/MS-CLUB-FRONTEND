import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Trophy,
  Calendar,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  MapPin,
  Rocket,
  ShieldCheck,
  Award,
  Cloud,
  ExternalLink,
  Share2,
  Check,
  Sprout,
  HeartPulse,
  Landmark,
  GraduationCap,
  Server,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MicrosoftBanner, MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { HACKATHONS_DATA, FEATURED_HACKATHON } from '../../data/hackathonsData';
import { HackathonItem } from '../../types';
import { useNotification } from '../../context/NotificationContext';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
  Float,
} from '../../components/common/MotionWrapper';

export const HackathonDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useNotification();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const hackathon: HackathonItem =
    HACKATHONS_DATA.find((h) => h.id === id) ||
    (id === 'featured' ? FEATURED_HACKATHON : HACKATHONS_DATA[0]);

  const otherHackathons = HACKATHONS_DATA.filter((h) => h.id !== hackathon.id);

  const [leadForm, setLeadForm] = useState({
    teamName: '',
    track: hackathon.tracks[0]?.title || 'General Innovation Track',
    leaderName: '',
    leaderEmail: '',
    faculty: '',
    membersCount: `${hackathon.teamSizeMin || 3} Members`,
    agreed: false,
  });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.teamName || !leadForm.leaderName || !leadForm.leaderEmail) {
      showToast({
        type: 'error',
        title: 'Incomplete Details',
        message: 'Please complete all required fields.',
      });
      return;
    }
    showToast({
      type: 'success',
      title: 'Squad Seat Reserved!',
      message: `Team "${leadForm.teamName}" allocated for ${hackathon.name}. Proceeding to registration console.`,
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast({
        type: 'success',
        title: 'Link Copied',
        message: 'Hackathon URL copied to clipboard.',
      });
    }
  };

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sprout': return <Sprout className="w-6 h-6 text-emerald-400" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6 text-rose-400" />;
      case 'Landmark': return <Landmark className="w-6 h-6 text-blue-400" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-amber-400" />;
      case 'Server': return <Server className="w-6 h-6 text-indigo-400" />;
      default: return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'Registration Open':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/40">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>REGISTRATION OPEN</span>
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold border border-amber-500/40">
            <Clock className="w-3.5 h-3.5" />
            <span>UPCOMING ARENA</span>
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-mono font-bold border border-blue-500/40">
            <Trophy className="w-3.5 h-3.5" />
            <span>HALL OF FAME - COMPLETED</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC]">
      {/* 1. BREADCRUMBS & TOP BAR */}
      <FadeIn direction="down" distance={10} className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link to="/hackathons" className="hover:text-slate-900 transition-colors">Hackathons</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-slate-900 font-semibold truncate max-w-xs">{hackathon.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="flex items-center gap-1 text-slate-600 hover:text-[#0078D4] transition-colors font-medium"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 hidden sm:inline">Zero Student Account Required</span>
          </div>
        </div>
      </FadeIn>

      {/* 2. DYNAMIC HERO BANNER */}
      <section className="relative bg-[#061324] text-white overflow-hidden border-b border-slate-800">
        <MicrosoftBanner />
        {/* Ambient glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <FadeIn direction="up">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-slate-200 font-medium">
                    <MicrosoftLogoQuad size={13} />
                    <span>{hackathon.edition}</span>
                  </div>
                  {getStatusBadge(hackathon.status)}
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.08}>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {hackathon.name}
                </h1>
                {hackathon.theme && (
                  <p className="text-sm sm:text-base text-cyan-300 font-semibold mt-1">
                    Theme: {hackathon.theme}
                  </p>
                )}
              </FadeIn>

              <FadeIn direction="up" delay={0.14}>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {hackathon.tagline}
                </p>
              </FadeIn>

              {/* Meta stats bar */}
              <FadeIn direction="up" delay={0.2}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      Timeline
                    </div>
                    <div className="font-bold text-white mt-1">{hackathon.timelineRange}</div>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      Venue
                    </div>
                    <div className="font-bold text-white mt-1 truncate" title={hackathon.venue}>
                      {hackathon.venue?.split(',')[0] || 'UWU Campus'}
                    </div>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                      <Users className="w-3.5 h-3.5 text-cyan-400" />
                      Team Size
                    </div>
                    <div className="font-bold text-white mt-1">
                      {hackathon.teamSizeMin} - {hackathon.teamSizeMax} Members
                    </div>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      Prize Pool
                    </div>
                    <div className="font-bold text-amber-300 mt-1">{hackathon.totalPool}</div>
                  </div>
                </div>
              </FadeIn>

              {/* Action Buttons */}
              <FadeIn direction="up" delay={0.25}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  {hackathon.status === 'Registration Open' ? (
                    <>
                      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                        <Link
                          to={`/hackathons/register?hackathon=${hackathon.id}`}
                          className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                        >
                          <span>Register Squad Now</span>
                          <Rocket className="w-4 h-4 text-slate-950" />
                        </Link>
                      </motion.div>
                      <a
                        href="#tracks"
                        className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                      >
                        <span>View Tracks &amp; Specs</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </>
                  ) : hackathon.status === 'Upcoming' ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs sm:text-sm font-bold">
                        <Clock className="w-4 h-4" />
                        <span>Registration Opens Soon ({hackathon.timelineRange})</span>
                      </div>
                      <a
                        href="#timeline"
                        className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                      >
                        <span>View Schedule</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href="#winners"
                        className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                      >
                        <Trophy className="w-4 h-4" />
                        <span>View Winning Solutions</span>
                      </a>
                      <Link
                        to="/hackathons"
                        className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                      >
                        <span>Explore Current Arenas</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </>
                  )}
                </div>
              </FadeIn>
            </div>

            {/* Right Widget: Countdown or Winner Podium */}
            <div className="lg:col-span-5 space-y-4">
              <ScaleIn delay={0.15}>
                {hackathon.daysRemaining && hackathon.daysRemaining > 0 ? (
                  <div className="bg-[#07101E] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>REGISTRATION CLOSES IN</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                        OFFICIAL TIMER
                      </span>
                    </div>

                    <CountdownTimer
                      initialDays={hackathon.daysRemaining || 12}
                      initialHours={hackathon.hoursRemaining || 14}
                      initialMins={hackathon.minsRemaining || 37}
                      initialSecs={hackathon.secsRemaining || 58}
                    />

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                      <span>Cutoff: {hackathon.registrationCutoff || 'Strict deadline'}</span>
                      <span className="text-emerald-400 font-semibold font-mono">
                        {hackathon.azureCredits || '$5,000 Azure Quota'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#07101E] border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4 text-center">
                    <Float duration={5} distance={6}>
                      <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mx-auto text-amber-300">
                        <Trophy className="w-8 h-8" />
                      </div>
                    </Float>
                    <div>
                      <span className="text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
                        COMPLETED HACKATHON
                      </span>
                      <h3 className="text-xl font-extrabold text-white mt-1">
                        Grand Finale Successfully Concluded
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        60+ university squads submitted solutions evaluated by Microsoft MVPs and academic jury leads.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-center gap-4 text-xs font-mono text-slate-300">
                      <span>Total Pool: <strong className="text-amber-300">{hackathon.totalPool}</strong></span>
                      <span>•</span>
                      <span>Grand Prize: <strong className="text-emerald-300">{hackathon.grandPrize}</strong></span>
                    </div>
                  </div>
                )}
              </ScaleIn>

              {/* Quick Spec Badge */}
              <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Student IP Ownership &amp; Azure Credits</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400">UWU BADULLA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENTS / TRACKS */}
      {hackathon.tracks && hackathon.tracks.length > 0 && (
        <section id="tracks" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                    CHOOSE YOUR BATTLEFIELD
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Innovation Tracks &amp; Problem Statements
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    Squads must select one primary track during proposal submission. Multi-disciplinary teams across computing and applied sciences receive bonus consideration.
                  </p>
                </div>
                {hackathon.status === 'Registration Open' && (
                  <Link
                    to={`/hackathons/register?hackathon=${hackathon.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0078D4] hover:underline shrink-0"
                  >
                    <span>Register for a Track</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {hackathon.tracks.map((track) => (
                <StaggerItem key={track.id}>
                  <HoverCard
                    lift={6}
                    className="bg-slate-50 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between h-full space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0078D4]">
                          {track.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-xs">
                          {getTrackIcon(track.icon)}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900">{track.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {track.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {track.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-slate-500 font-mono text-[11px]">
                          <strong>{track.registeredSquads || 12}</strong> Squads Contending
                        </span>
                        {hackathon.status === 'Registration Open' ? (
                          <Link
                            to={`/hackathons/register?hackathon=${hackathon.id}`}
                            className="text-[#0078D4] font-bold hover:underline flex items-center gap-1 text-xs"
                          >
                            <span>Select Track</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Spec Locked</span>
                        )}
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 4. SPRINT TIMELINE */}
      {hackathon.timeline && hackathon.timeline.length > 0 && (
        <section id="timeline" className="py-16 bg-[#FAFAFC] border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                  ROAD TO GLORY
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Sprint Timeline &amp; Key Deadlines
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  From proposal reviews to the intensive 48-hour live finale at Uva Wellassa University.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {hackathon.timeline.map((item, idx) => (
                <StaggerItem key={item.step || idx}>
                  <div
                    className={`rounded-2xl p-5 border flex flex-col justify-between space-y-3 h-full transition-all ${
                      item.active
                        ? 'bg-blue-50/80 border-[#0078D4] shadow-sm'
                        : item.flagship
                        ? 'bg-[#0B1426] text-white border-slate-800 shadow-md'
                        : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        item.flagship
                          ? 'bg-amber-400 text-slate-950'
                          : item.active
                          ? 'bg-[#0078D4] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        STEP {item.step || `0${idx + 1}`}
                      </span>
                      <span className={`text-xs font-mono font-bold ${
                        item.flagship ? 'text-cyan-300' : 'text-[#0078D4]'
                      }`}>
                        {item.date}
                      </span>
                    </div>

                    <div>
                      <h4 className={`font-bold text-sm leading-tight ${
                        item.flagship ? 'text-white' : 'text-slate-900'
                      }`}>
                        {item.title}
                      </h4>
                      <p className={`text-[11px] leading-relaxed mt-1 ${
                        item.flagship ? 'text-slate-300' : 'text-slate-600'
                      }`}>
                        {item.description}
                      </p>
                    </div>

                    {item.active && (
                      <div className="pt-2 border-t border-blue-200/60 text-[10px] font-bold text-[#0078D4] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0078D4] animate-ping" />
                        <span>CURRENT PHASE</span>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 5. PRIZES & ACCOLADES */}
      {hackathon.prizes && hackathon.prizes.length > 0 && (
        <section id="prizes" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">
                  THE PRIZE VAULT
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Prizes, Cloud Passports &amp; Incubation
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  Over {hackathon.totalPool} in cash awards, official Microsoft Surface hardware, Azure cloud credits, and corporate accelerator entries.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hackathon.prizes.map((prize, idx) => (
                <StaggerItem key={prize.place}>
                  <HoverCard
                    lift={6}
                    className={`rounded-3xl p-6 sm:p-8 border flex flex-col justify-between space-y-6 h-full relative overflow-hidden ${
                      prize.isGrand || idx === 0
                        ? 'bg-[#061324] text-white border-amber-400/50 shadow-xl'
                        : 'bg-slate-50 border-slate-200 shadow-xs'
                    }`}
                  >
                    {prize.isGrand && (
                      <div className="absolute top-4 right-4">
                        <span className="text-[10px] font-mono font-black px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 shadow-sm">
                          {prize.badge || 'GRAND CHAMPION'}
                        </span>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        {prize.isGrand || idx === 0 ? (
                          <Float duration={4} distance={4}>
                            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center">
                              <Trophy className="w-6 h-6" />
                            </div>
                          </Float>
                        ) : (
                          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0078D4] flex items-center justify-center font-black font-mono">
                            0{idx + 1}
                          </div>
                        )}
                        <div>
                          <span className={`text-[10px] font-mono font-bold block ${
                            prize.isGrand ? 'text-amber-300' : 'text-slate-500'
                          }`}>
                            {prize.place}
                          </span>
                          <h3 className={`text-base font-extrabold ${
                            prize.isGrand ? 'text-white' : 'text-slate-900'
                          }`}>
                            {prize.title}
                          </h3>
                        </div>
                      </div>

                      <div className={`text-3xl font-black font-mono tracking-tight pt-2 ${
                        prize.isGrand ? 'text-amber-300' : 'text-slate-900'
                      }`}>
                        {prize.amount}
                      </div>

                      {prize.sponsor && (
                        <div className={`text-[11px] font-medium ${
                          prize.isGrand ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          {prize.sponsor}
                        </div>
                      )}
                    </div>

                    <div className={`pt-4 border-t space-y-2 text-xs ${
                      prize.isGrand ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-600'
                    }`}>
                      <strong className={`block text-[11px] uppercase tracking-wider font-mono ${
                        prize.isGrand ? 'text-cyan-300' : 'text-[#0078D4]'
                      }`}>
                        Included Perks:
                      </strong>
                      <ul className="space-y-1.5">
                        {prize.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                              prize.isGrand ? 'text-emerald-400' : 'text-emerald-600'
                            }`} />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 6. RULES & ELIGIBILITY */}
      <section className="py-16 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <FadeIn direction="up">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                  PARTICIPATION GUIDELINES
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Eligibility &amp; Competition Standards
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  All MS Club UWU hackathons strictly enforce national academic guidelines, institutional identity checks, and complete student intellectual property rights.
                </p>
                <div className="pt-2">
                  <div className="inline-flex items-center gap-2 p-3 bg-blue-50 text-[#0078D4] rounded-2xl border border-blue-200 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>100% Student-Owned Intellectual Property</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7">
              <StaggerContainer staggerDelay={0.08} className="space-y-3">
                {(hackathon.eligibility || [
                  'All team members must hold valid student IDs from recognized Sri Lankan State or Private universities.',
                  'Team sizes strictly bound to 3 - 5 members. Solo or 6+ entries are automatically disqualified.',
                  'Bonus Point Rule: Squads demonstrating gender diversity or cross-faculty collaboration receive a +5 seed weighting.',
                  '$200 in Microsoft Azure cloud credits will be allocated upon successful pitch acceptance.',
                ]).map((rule, idx) => (
                  <StaggerItem key={rule}>
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs text-xs text-slate-700">
                      <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold font-mono text-[11px]">
                        0{idx + 1}
                      </div>
                      <div className="leading-relaxed pt-0.5">{rule}</div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAST-TRACK SQUAD REGISTRATION CTA */}
      {hackathon.status === 'Registration Open' && (
        <section className="py-16 bg-[#061324] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScaleIn>
              <div className="bg-[#0B172B] rounded-3xl p-8 sm:p-10 border border-cyan-500/30 shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                      DIRECT DESK • FAST-TRACK
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-0.5">
                      Ready to Assemble Your Squad?
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold self-start sm:self-auto">
                    Slots Filling Fast
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Start the multi-member roster registration for <strong>{hackathon.name}</strong>. Provide your team leader credentials, squad roster, and innovation track proposal. Zero student accounts or passwords required.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to={`/hackathons/register?hackathon=${hackathon.id}`}
                      className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-7 py-3.5 rounded-xl shadow-lg transition-transform"
                    >
                      <span>Launch Full Registration Console</span>
                      <Rocket className="w-4 h-4 text-slate-950" />
                    </Link>
                  </motion.div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white px-4 py-3 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors"
                  >
                    <span>Contact Hackathon Committee</span>
                  </Link>
                </div>
              </div>
            </ScaleIn>
          </div>
        </section>
      )}

      {/* 8. PAST WINNERS (If Completed or Has Winner Teams) */}
      {hackathon.winnerTeams && hackathon.winnerTeams.length > 0 && (
        <section id="winners" className="py-16 bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">
                  HALL OF CHAMPIONS
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Winning Innovations &amp; Podium
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  Celebrated student engineering teams who built award-winning prototypes in this edition.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hackathon.winnerTeams.map((team, idx) => (
                <StaggerItem key={team.teamName}>
                  <HoverCard lift={4} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 h-full">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-800'
                        }`}>
                          {team.place}
                        </span>
                        <Trophy className={`w-4 h-4 ${idx === 0 ? 'text-amber-500' : 'text-slate-400'}`} />
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{team.teamName}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        "{team.projectTitle}"
                      </p>
                      <span className="text-[11px] text-[#0078D4] font-semibold block">
                        {team.university}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-slate-200 text-xs font-mono font-bold text-slate-800">
                      Prize: {team.prize}
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      {hackathon.faqs && hackathon.faqs.length > 0 && (
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                CLARIFICATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Everything you need to know about team formations, travel accommodations, and IP ownership for {hackathon.name}.
              </p>
            </div>
          </FadeIn>

          <div className="space-y-3">
            {hackathon.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <FadeIn key={faq.question} direction="up" delay={index * 0.06}>
                  <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs transition-all">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-[#0078D4] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0"
                      >
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      </motion.div>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>
      )}

      {/* 10. EXPLORE OTHER HACKATHONS */}
      {otherHackathons.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                    MORE COMPETITIONS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                    Explore Other MS Club UWU Hackathons
                  </h2>
                </div>
                <Link
                  to="/hackathons"
                  className="text-xs sm:text-sm font-bold text-[#0078D4] hover:underline flex items-center gap-1"
                >
                  <span>View All Hackathons</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherHackathons.slice(0, 3).map((item) => (
                <StaggerItem key={item.id}>
                  <HoverCard
                    lift={6}
                    className="bg-white rounded-3xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between overflow-hidden group h-full"
                  >
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                            {item.edition}
                          </span>
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            item.status === 'Registration Open'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : item.status === 'Upcoming'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {item.status}
                          </span>
                        </div>

                        <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug">
                          {item.name}
                        </h3>

                        <p className="text-xs text-slate-600 line-clamp-2">
                          {item.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-amber-600 text-xs">
                          {item.totalPool}
                        </span>
                        <Link
                          to={`/hackathons/${item.id}`}
                          className="font-bold text-[#0078D4] hover:underline flex items-center gap-1"
                        >
                          <span>Explore &gt;</span>
                        </Link>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}
    </div>
  );
};

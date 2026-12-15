import React, { useState, useEffect } from 'react';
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
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MicrosoftBanner, MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { TechBanner } from '../../components/common/TechVisual';
import { HACKATHONS_DATA, FEATURED_HACKATHON } from '../../data/hackathonsData';
import { HackathonItem } from '../../types';
import { apiGetHackathons, apiGetHackathonById } from '../../services/api';
import { getHackathonCountdown } from '../../utils/countdown';
import { useNotification } from '../../context/NotificationContext';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
  Float,
} from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

const renderHackathonPerkIcon = (iconName?: string, idx: number = 0) => {
  const norm = (iconName || '').toLowerCase();
  if (norm.includes('cloud') || norm.includes('azure')) return <Cloud className="w-5 h-5 text-[#0078D4]" />;
  if (norm.includes('award') || norm.includes('cert') || norm.includes('trophy'))
    return <Award className="w-5 h-5 text-amber-500" />;
  if (norm.includes('user') || norm.includes('mentor') || norm.includes('lead'))
    return <Users className="w-5 h-5 text-purple-600" />;
  if (norm.includes('server') || norm.includes('data'))
    return <Server className="w-5 h-5 text-cyan-600" />;
  const fallbacks = [
    <Cloud className="w-5 h-5 text-[#0078D4]" />,
    <Award className="w-5 h-5 text-amber-500" />,
    <Users className="w-5 h-5 text-purple-600" />,
    <Sparkles className="w-5 h-5 text-emerald-600" />,
  ];
  return fallbacks[idx % fallbacks.length];
};

const renderHackathonDescription = (description: string) =>
  description.split(/\r?\n/).map((line, index) => {
    const text = line.trim();
    if (!text || /^#{1,3}\s+About this Hackathon$/i.test(text)) {
      return <div key={index} className="h-2" aria-hidden="true" />;
    }

    const heading = text.replace(/^#{1,3}\s+/, '');
    if (
      /^#{1,3}\s+/.test(text) ||
      /^(Benefits of Participating|What to Bring|Registration Fee)$/i.test(heading)
    ) {
      return (
        <h3 key={index} className="pt-1 text-sm font-bold text-slate-900">
          {heading}
        </h3>
      );
    }

    const bullet = /^\s*\*\s+(.+)$/.exec(line);
    if (bullet) {
      return (
        <div key={index} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0078D4]" />
          <span className="whitespace-pre-wrap">{bullet[1]}</span>
        </div>
      );
    }

    return (
      <p key={index} className="whitespace-pre-wrap text-sm leading-6 text-slate-600">
        {line}
      </p>
    );
  });

const HackathonEligibilityPanel: React.FC<{ hackathon: HackathonItem }> = ({ hackathon }) => (
  <div className="space-y-3">
    <FadeIn direction="up">
      <header className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xs sm:p-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0078D4]">
          Participation Guidelines
        </span>
        <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
          Eligibility &amp; Ground Rules
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Clear guidelines to support student innovation and ensure complete ownership of your creations.
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-[11px] font-semibold text-[#0078D4]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>100% Student-Owned Intellectual Property</span>
        </div>
      </header>
    </FadeIn>

    <StaggerContainer staggerDelay={0.05} className="space-y-2">
      {(hackathon.eligibility || [
        'Open to all undergraduate students with a valid university student ID.',
        'Squad sizes are 3 to 5 members. Cross-faculty teams combining computing, tech, and science are warmly encouraged.',
        'All software, code, and designs created during the event remain 100% your squad’s intellectual property.',
        'Direct Microsoft Azure student cloud subscription passes are provided to each accepted team to deploy functional prototypes.',
      ]).map((rule, idx) => (
        <StaggerItem key={`${rule}-${idx}`}>
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-700 shadow-xs">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-[10px] font-bold text-emerald-600">
              {String(idx + 1).padStart(2, '0')}
            </div>
            <div className="pt-0.5 leading-relaxed">
              {rule.replace(/^\s*\*\s*/, '')}
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  </div>
);

export const HackathonDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { showToast } = useNotification();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isLoading, setIsLoading] = useState(true);

  const [currentHackathon, setCurrentHackathon] = useState<HackathonItem | null>(() =>
    HACKATHONS_DATA.find((h) => h.id === id) || null
  );
  const [otherHackathons, setOtherHackathons] = useState<HackathonItem[]>([]);

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      apiGetHackathonById(id)
        .then((data) => {
          if (data) {
            setCurrentHackathon(data);
          } else {
            const fallback = HACKATHONS_DATA.find((h) => h.id === id) || null;
            setCurrentHackathon(fallback);
          }
        })
        .catch(() => {
          apiGetHackathons()
            .then((list) => {
              const pool = list && list.length > 0 ? list : HACKATHONS_DATA;
              const match = pool.find((h) => h.id === id);
              setCurrentHackathon(match || HACKATHONS_DATA.find((h) => h.id === id) || null);
              setOtherHackathons(pool.filter((h) => h.id !== id));
            })
            .catch((err) => {
              console.warn('Could not load hackathon from backend:', err);
              const fallback = HACKATHONS_DATA.find((h) => h.id === id) || null;
              setCurrentHackathon(fallback);
              setOtherHackathons(HACKATHONS_DATA.filter((h) => h.id !== id));
            });
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [id]);

  const [leadForm, setLeadForm] = useState({
    teamName: '',
    track: currentHackathon?.tracks?.[0]?.title || 'General Innovation Track',
    leaderName: '',
    leaderEmail: '',
    faculty: '',
    membersCount: `${currentHackathon?.teamSizeMin || 3} Members`,
    agreed: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#061324] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#50E6FF] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-cyan-300 font-medium">Getting the hackathon details ready...</p>
        </div>
      </div>
    );
  }

  if (!currentHackathon) {
    return (
      <div className="min-h-screen bg-[#061324] text-white flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-xl space-y-4">
          <Trophy className="w-12 h-12 text-slate-500 mx-auto" />
          <h2 className="text-2xl font-extrabold text-white">We couldn't find that hackathon</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            This hackathon may have moved or ended. You can still explore what is coming up.
          </p>
          <div className="pt-2">
            <Link
              to="/hackathons"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-sm transition-colors"
            >
              <span>Explore All Hackathons</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const hackathon = currentHackathon;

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/40 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Registration Open</span>
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/40 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5" />
            <span>Upcoming Hackathon</span>
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-semibold border border-blue-500/40 whitespace-nowrap">
            <Trophy className="w-3.5 h-3.5" />
            <span>Past Event</span>
          </span>
        );
      default:
        return null;
    }
  };

  const regCountdown = getHackathonCountdown(hackathon);
  const hasActiveCountdown = regCountdown.hasValidTarget
    ? !regCountdown.isExpired
    : (hackathon.daysRemaining ?? 0) > 0;
  const hackathonDescription = Array.isArray(hackathon.description)
    ? hackathon.description.join('\n\n')
    : hackathon.description || '';
  const hasHackathonDescription = Boolean(hackathonDescription.trim());
  const showEligibility = hackathon.showEligibility !== false;
  const showAboutAndRules = hasHackathonDescription && showEligibility;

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
            <span className="text-slate-500 hidden sm:inline">Open to All Undergraduates</span>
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
                    {hackathon.hidePrizePool ? (
                      hackathon.showTracks !== false && hackathon.tracks && hackathon.tracks.length > 0 ? (
                        <>
                          <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                            <Layers className="w-3.5 h-3.5 text-cyan-400" />
                            Tracks
                          </div>
                          <div className="font-bold text-white mt-1">
                            {hackathon.tracks.length} Challenge Tracks
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                            Edition
                          </div>
                          <div className="font-bold text-white mt-1 truncate">
                            {hackathon.edition || 'Official Sprint'}
                          </div>
                        </>
                      )
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                          <Trophy className="w-3.5 h-3.5 text-amber-400" />
                          Prize Pool
                        </div>
                        <div className="font-bold text-amber-300 mt-1">{hackathon.totalPool || 'LKR 300,000+'}</div>
                      </>
                    )}
                  </div>
                </div>
              </FadeIn>

              {/* Action Buttons */}
              <FadeIn direction="up" delay={0.25}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  {hackathon.status === 'Registration Open' && hackathon.showRegistration !== false ? (
                    <>
                      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                        <Link
                          to={`/hackathons/register?hackathon=${hackathon.id}`}
                          className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                        >
                          <span>Register Your Team</span>
                          <Rocket className="w-4 h-4 text-slate-950" />
                        </Link>
                      </motion.div>
                      {hackathon.showTracks !== false ? (
                        <a
                          href="#tracks"
                          className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                        >
                          <span>View Tracks &amp; Specs</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <a
                          href="#timeline"
                          className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                        >
                          <span>View Schedule</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      )}
                    </>
                  ) : hackathon.status === 'Upcoming' || (hackathon.status === 'Registration Open' && hackathon.showRegistration === false) ? (
                    <>
                      <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs sm:text-sm font-bold">
                        <Clock className="w-4 h-4" />
                        <span>{hackathon.showRegistration === false ? 'Direct Registration Closed' : `Registration Opens Soon (${hackathon.timelineRange})`}</span>
                      </div>
                      <a
                        href={hackathon.showTracks !== false ? "#tracks" : "#timeline"}
                        className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                      >
                        <span>{hackathon.showTracks !== false ? 'View Tracks & Specs' : 'View Schedule'}</span>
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
                        <span>Explore All Hackathons</span>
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
                {hackathon.isComingSoon || hackathon.status === 'Coming Soon' ? (
                  <div className="relative bg-[#071120] border border-cyan-500/30 rounded-3xl p-6 sm:p-7 shadow-[0_0_35px_rgba(0,120,212,0.25)] space-y-4 text-center overflow-hidden">
                    {/* Top highlight line */}
                    <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#50E6FF] to-transparent opacity-80" />
                    
                    {/* Ambient glow */}
                    <div className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#0078D4]/20 blur-3xl" />
                    
                    {/* Prominent Visual Banner */}
                    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/40 aspect-[16/10] bg-slate-900 shadow-md">
                      <TechBanner
                        title={hackathon.name}
                        category={hackathon.theme || hackathon.edition}
                        imageUrl={hackathon.bannerImage}
                        type="hackathon"
                        size="md"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-950/80 backdrop-blur-md border border-cyan-500/40 text-cyan-300">
                        Upcoming
                      </div>
                    </div>

                    <div className="relative z-10 space-y-2">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#0078D4]/15 border border-[#50E6FF]/40 text-[#50E6FF] shadow-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                        </span>
                        <span className="tracking-wide">
                          {hackathon.comingSoonBanner?.badge || 'Coming Soon • Official Season'}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#50E6FF]">
                        Details Announcing Soon
                      </h3>

                      <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto font-normal">
                        {hackathon.comingSoonBanner?.headline ||
                          hackathon.tagline ||
                          'Challenge tracks, team registration, and Azure cloud resources will open soon.'}
                      </p>
                    </div>

                    <div className="relative z-10 pt-3 border-t border-slate-800/80 flex items-center justify-center gap-4 text-xs font-medium text-slate-400">
                      <span>Edition: <strong className="text-cyan-400">{hackathon.edition}</strong></span>
                      <span className="text-slate-600">•</span>
                      <span>Venue: <strong className="text-slate-300">{hackathon.venue || 'UWU Campus'}</strong></span>
                    </div>
                  </div>
                ) : hackathon.status === 'Registration Open' && hasActiveCountdown ? (
                  <div className="bg-[#07101E] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>Registration Closes In</span>
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                        Official Timer
                      </span>
                    </div>

                    <CountdownTimer
                      targetDate={hackathon.registrationCloseDate}
                      fallbackCutoff={hackathon.registrationCutoff}
                      initialDays={hackathon.daysRemaining || 12}
                      initialHours={hackathon.hoursRemaining || 14}
                      initialMins={hackathon.minsRemaining || 37}
                      initialSecs={hackathon.secsRemaining || 58}
                    />
                  </div>
                ) : (
                  <div className="bg-[#07101E] border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4 text-center">
                    <Float duration={5} distance={6}>
                      <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mx-auto text-amber-300">
                        <Trophy className="w-8 h-8" />
                      </div>
                    </Float>
                    <div>
                      <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold">
                        Completed Hackathon
                      </span>
                      <h3 className="text-xl font-extrabold text-white mt-1">
                        Grand Finale Successfully Concluded
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        60+ university squads submitted solutions evaluated by Microsoft MVPs and academic jury leads.
                      </p>
                    </div>
                    {!hackathon.hidePrizePool && (
                      <div className="pt-2 border-t border-slate-800 flex justify-center gap-4 text-xs font-medium text-slate-300">
                        <span>Total Pool: <strong className="text-amber-300">{hackathon.totalPool}</strong></span>
                        <span>•</span>
                        <span>Grand Prize: <strong className="text-emerald-300">{hackathon.grandPrize}</strong></span>
                      </div>
                    )}
                  </div>
                )}
              </ScaleIn>

              {/* Quick Spec Badge */}
              <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Student IP Ownership &amp; Azure Credits</span>
                </div>
                <span className="text-xs font-medium text-cyan-400">UWU Campus, Badulla</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(hasHackathonDescription || showEligibility) && (
        <section className="border-b border-slate-200 bg-[#FAFAFC] py-6 sm:py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:px-8 lg:gap-6">
            {showAboutAndRules && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                <FadeIn direction="up" className="lg:col-span-5">
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
                    <h2 className="mb-2 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                      About this Hackathon
                    </h2>
                    <div className="space-y-1">
                      {renderHackathonDescription(hackathonDescription)}
                    </div>
                  </article>
                </FadeIn>

                <div className="lg:col-span-7">
                  <HackathonEligibilityPanel hackathon={hackathon} />
                </div>
              </div>
            )}

            {!showAboutAndRules && hasHackathonDescription && (
              <FadeIn direction="up" className="mx-auto w-full max-w-5xl">
                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
                  <h2 className="mb-2 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    About this Hackathon
                  </h2>
                  <div className="space-y-1">
                    {renderHackathonDescription(hackathonDescription)}
                  </div>
                </article>
              </FadeIn>
            )}

            {!showAboutAndRules && showEligibility && (
              <div className="mx-auto w-full max-w-5xl">
                <HackathonEligibilityPanel hackathon={hackathon} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. PROBLEM STATEMENTS / TRACKS */}
      {hackathon.showTracks !== false && hackathon.tracks && hackathon.tracks.length > 0 && (
        <section id="tracks" className="relative overflow-hidden py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-20">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                    CHALLENGE TRACKS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Challenge Tracks &amp; Problem Statements
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    Select your squad's primary problem track. Cross-faculty teams combining software, hardware, business, or domain expertise are warmly welcomed!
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
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0078D4]">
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
                            className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-slate-600 text-xs font-medium flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#0078D4]" />
                          <span><strong>{track.registeredSquads || 12}</strong> Teams Registered</span>
                        </span>
                        {hackathon.status === 'Registration Open' ? (
                          <Link
                            to={`/hackathons/register?hackathon=${hackathon.id}`}
                            className="text-[#0078D4] font-bold hover:underline flex items-center gap-1 text-xs"
                          >
                            <span>Choose Track</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <span className="text-slate-400 text-xs">Tracks Confirmed</span>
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
      {hackathon.showTimeline !== false && hackathon.timeline && hackathon.timeline.length > 0 && (
        <section id="timeline" className="py-16 bg-[#FAFAFC] border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  EVENT SCHEDULE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Hackathon Schedule &amp; Milestones
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  From initial proposal submission to mentorship checkpoints, the live coding sprint, and final pitches.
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
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        item.flagship
                          ? 'bg-amber-400 text-slate-950'
                          : item.active
                          ? 'bg-[#0078D4] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        STEP {item.step || `0${idx + 1}`}
                      </span>
                      <span className={`text-xs font-semibold ${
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
      {!hackathon.hidePrizePool && hackathon.showPrizes !== false && hackathon.prizes && hackathon.prizes.length > 0 && (
        <section id="prizes" className="relative overflow-hidden py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-20">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  AWARDS &amp; RECOGNITION
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Prizes, Awards &amp; Recognition
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  {hackathon.totalPool ? `Over ${hackathon.totalPool} in` : 'Prestigious'} cash rewards, Microsoft awards, Azure cloud credits, and accelerator support for winning prototypes.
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
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 shadow-sm">
                          {prize.badge || 'Grand Champion'}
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
                          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0078D4] flex items-center justify-center font-bold text-sm">
                            0{idx + 1}
                          </div>
                        )}
                        <div>
                          <span className={`text-xs font-semibold block ${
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

                      <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight pt-2 ${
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
                      <strong className={`block text-xs uppercase tracking-wider font-semibold ${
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

      {/* 6.5 HACKER PERKS & DELIVERABLES */}
      {hackathon.showPerks !== false && (
        <section className="relative overflow-hidden py-16 sm:py-20 bg-white border-b border-slate-200">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                    PARTICIPANT BENEFITS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    What Every Squad Receives
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    Every registered student squad receives dedicated Microsoft development resources, cloud passes, and direct mentorship support.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200 self-start sm:self-auto">
                  Included for Every Team
                </span>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {(hackathon.perks && hackathon.perks.length > 0
                ? hackathon.perks
                : [
                    {
                      title: 'Azure Student Cloud Pass',
                      desc: 'Direct Microsoft Azure subscription passes for each squad member to deploy and test functional cloud prototypes.',
                      icon: 'Cloud',
                    },
                    {
                      title: 'Verified Innovation Certificate',
                      desc: 'Official digital certificate signed by Microsoft Club UWU recognizing your participation and team prototype.',
                      icon: 'Award',
                    },
                    {
                      title: '1-on-1 Mentor Guidance',
                      desc: 'Design reviews and technical troubleshooting clinics with senior student leads, MLSA mentors, and guest engineers.',
                      icon: 'Users',
                    },
                  ]
              ).map((perk, pIdx) => (
                <HoverCard
                  key={pIdx}
                  lift={4}
                  className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center">
                    {renderHackathonPerkIcon(perk.icon, pIdx)}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{perk.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{perk.desc}</p>
                </HoverCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FAST-TRACK SQUAD REGISTRATION CTA */}
      {hackathon.showRegistration !== false && hackathon.status === 'Registration Open' && (
        <section className="py-16 bg-[#061324] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScaleIn>
              <div className="bg-[#0B172B] rounded-3xl p-8 sm:p-10 border border-cyan-500/30 shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                      ASSEMBLE YOUR TEAM
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-0.5">
                      Ready to Assemble Your Squad?
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 self-start sm:self-auto">
                    Registration Active
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Register your team for this edition of <strong>{hackathon.name}</strong>. Simply submit your squad leader and member student IDs to claim your spot and receive your verified team pass.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to={`/hackathons/register?hackathon=${hackathon.id}`}
                      className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-7 py-3.5 rounded-xl shadow-lg transition-transform"
                    >
                      <span>Register Your Squad Now</span>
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
      {hackathon.showWinners !== false && hackathon.winnerTeams && hackathon.winnerTeams.length > 0 && (
        <section id="winners" className="py-16 bg-white border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  COMMUNITY SHOWCASE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  Past Winners &amp; Community Showcase
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                  Celebrating creative student engineering teams and innovative prototypes built in previous editions.
                </p>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hackathon.winnerTeams.map((team, idx) => (
                <StaggerItem key={team.teamName}>
                  <HoverCard lift={4} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 h-full">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded ${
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
                    <div className="pt-3 border-t border-slate-200 text-xs font-semibold text-slate-800">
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
      {hackathon.showFaqs !== false && hackathon.faqs && hackathon.faqs.length > 0 && (
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                GOT QUESTIONS?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Everything you need to know about team formations, submissions, and student intellectual property for {hackathon.name}.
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
        <section className="relative overflow-hidden py-16 bg-white border-t border-slate-200">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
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
                          <span className="text-xs font-semibold text-slate-400 uppercase">
                            {item.edition}
                          </span>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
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
                        <span className={`font-bold text-xs ${item.hidePrizePool ? 'text-cyan-700' : 'text-amber-600'}`}>
                          {item.hidePrizePool ? 'Competitive Sprint' : item.totalPool}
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

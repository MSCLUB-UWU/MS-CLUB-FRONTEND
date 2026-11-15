import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  Zap,
  Play,
  FileText,
  Info,
  Sparkles,
  Trophy,
  Ticket,
  Code2,
  Laptop,
  Hash,
  Video,
  Image as ImageIcon,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { EVENTS_DATA, PAST_EVENTS } from '../../data/eventsData';
import { EventRegistrationModal } from '../../components/forms/EventRegistrationModal';
import { EventItem } from '../../types';
import { TechBanner } from '../../components/common/TechVisual';
import { TiltCard } from '../../components/common/TiltCard';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  ScaleIn,
  AnimatedCounter,
} from '../../components/common/MotionWrapper';

/* ---------- Display helpers (keep data intact, format for Figma) ---------- */

const MARKERS = {
  square: 'bg-[#0078D4] rounded-[2px]',
  green: 'bg-[#7FBA00] rounded-full',
  amber: 'bg-[#FFB900] rounded-full',
} as const;

const SectionLabel: React.FC<{ text: string; marker: keyof typeof MARKERS }> = ({ text, marker }) => (
  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0078D4]">
    <span className={`w-2 h-2 ${MARKERS[marker]}`} />
    {text}
  </span>
);

const WEEKDAYS: Record<string, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

const shortDate = (d: string) =>
  d.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/, (m) => WEEKDAYS[m]);

const getTimeLabel = (evt: EventItem) => {
  if (evt.category === 'Bootcamp Series' && evt.badgeText) return evt.badgeText;
  const m = evt.time.match(/\d{1,2}:\d{2}\s?(AM|PM)/i);
  return m ? m[0] : evt.time.replace('Non-stop ', '');
};

const shortVenue = (v: string) => {
  if (/discord/i.test(v)) return 'Virtual via Discord';
  return v.split(/\s+&\s+|\s*[,+•]\s*/)[0].replace(/^Software\s+/, '').trim();
};

const shortRole = (r: string) =>
  r
    .replace('Microsoft Most Valuable Professional', 'Microsoft MVP')
    .replace(/\s*\(.*?\)/g, '')
    .split(/\s+[&@]\s+/)[0]
    .trim();

const isPreRegister = (evt: EventItem) => !!evt.badgeText?.startsWith('Opens Soon');

const getVenueIcon = (venue: string): React.ElementType => {
  const v = venue.toLowerCase();
  if (v.includes('discord')) return Hash;
  if (v.includes('teams') || v.includes('online') || v.includes('virtual')) return Video;
  return MapPin;
};

const LinkIcon: React.FC<{ label: string }> = ({ label }) => {
  const l = label.toLowerCase();
  const Icon =
    l.includes('repo') || l.includes('github')
      ? Code2
      : l.includes('photo')
      ? ImageIcon
      : l.includes('watch') || l.includes('stream')
      ? Play
      : FileText;
  return <Icon className="w-3.5 h-3.5" />;
};

/* ---------- Page ---------- */

export const EventsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openOnly, setOpenOnly] = useState(false);
  const [selectedEventForReg, setSelectedEventForReg] = useState<EventItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const categories = [
    { label: 'All Events', count: 18, key: 'All' },
    { label: 'Workshops', count: 6, key: 'Workshop' },
    { label: 'Tech Talks & Panels', count: 4, key: 'Tech Talk & Panel' },
    { label: 'Bootcamps', count: 3, key: 'Bootcamp Series' },
    { label: 'Certification Jams', count: 3, key: 'Certification Jam' },
    { label: 'Competitions', count: 2, key: 'Competitions' },
  ];

  const filteredEvents = EVENTS_DATA.filter((evt) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      evt.title.toLowerCase().includes(q) ||
      evt.shortDescription.toLowerCase().includes(q) ||
      evt.category.toLowerCase().includes(q);
    const matchesCat = selectedCategory === 'All' || evt.category === selectedCategory;
    const matchesOpen = !openOnly || evt.status === 'Open' || evt.status === 'Filling Fast';
    return matchesSearch && matchesCat && matchesOpen;
  });

  const flagshipEvent = EVENTS_DATA[0];
  const flagshipPct =
    flagshipEvent.capacity > 0
      ? Math.floor((flagshipEvent.bookedSeats / flagshipEvent.capacity) * 100)
      : 0;

  // Exclude flagship from grid on "All" so it doesn't duplicate the flagship card
  const gridEvents = filteredEvents.filter(
    (evt) => !(selectedCategory === 'All' && evt.id === flagshipEvent.id)
  );

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Filling Fast':
        return 'bg-amber-500 text-white shadow-amber-500/30';
      case 'Upcoming':
        return 'bg-slate-800/90 text-slate-100 border border-slate-600/60';
      default:
        return 'bg-emerald-500 text-white shadow-emerald-500/30';
    }
  };

  const getMetaBadge = (
    evt: EventItem
  ): { label: string; icon: React.ElementType; className: string } => {
    if (evt.category === 'Competitions') {
      return { label: 'LKR 150K+ Prize Pool', icon: Trophy, className: 'text-amber-600' };
    }
    if (evt.category === 'Certification Jam') {
      return { label: 'Free Practice Pass', icon: Ticket, className: 'text-[#0078D4]' };
    }
    if (evt.category === 'Bootcamp Series') {
      return { label: '3 Coding Sprints', icon: Code2, className: 'text-slate-600' };
    }
    if (evt.category === 'Tech Talk & Panel') {
      return {
        label: 'Unlimited Online + 150 Onsite',
        icon: Users,
        className: 'text-emerald-600',
      };
    }
    if (evt.category === 'Workshop' && evt.status === 'Upcoming') {
      return { label: 'Bring Own Device', icon: Laptop, className: 'text-slate-600' };
    }
    const spotsLeft = Math.max(0, evt.capacity - evt.bookedSeats);
    return { label: `${spotsLeft} seats left`, icon: Users, className: 'text-amber-600' };
  };

  const faqs = [
    {
      q: 'Are MS Club UWU events free for non-computing students?',
      a: 'Yes, 100%! All MS Club UWU workshops and webinars are open to students from every faculty (Applied Sciences, Technological Studies, Management, Science, etc.). No prior computer science degree or background is needed for beginner tracks.',
    },
    {
      q: 'Do I receive an official certificate for attending?',
      a: 'Yes. Attendees who complete the practical lab checkpoints or check in via our digital QR system receive a verified digital Certificate of Attendance signed by Microsoft Learn Student Ambassadors and UWU faculty.',
    },
    {
      q: 'What do I need to bring for hands-on lab sessions?',
      a: 'Bring your personal laptop and charger. We provision free Azure cloud sandbox environments and temporary API keys, so you do not need a personal credit card or paid Azure account.',
    },
    {
      q: 'Can I attend if I am unable to come to campus in Badulla?',
      a: 'Most of our flagship events are hosted in a hybrid setup via Microsoft Teams or Discord live stream. Remote attendees can join interactive Q&A channels and submit assignments for certification.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00] origin-left z-50"
      />

      {/* 1. HERO */}
      <section className="relative pt-12 sm:pt-16 pb-12 bg-gradient-to-b from-blue-50/60 via-white to-[#FAFAFC] overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, 16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[320px] rounded-full bg-blue-400/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -36, 0], y: [0, 20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-16 right-1/4 w-[380px] h-[300px] rounded-full bg-amber-200/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <FadeIn direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/90 text-[#0078D4] text-[11px] font-bold tracking-wide shadow-sm">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[#0078D4] opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-[#0078D4]" />
              </span>
              DISCOVER &amp; LEARN
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="max-w-4xl mx-auto text-3xl sm:text-5xl font-extrabold text-[#0B1426] tracking-tight leading-[1.15]">
              Level Up Your Skills With{' '}
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% auto' }}
                className="bg-gradient-to-r from-[#0078D4] via-cyan-500 to-[#0078D4] bg-clip-text text-transparent"
              >
                Hands-On
              </motion.span>{' '}
              Tech Experiences
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Join free workshops, tech talks, bootcamps, and certification study jams hosted by industry experts and Microsoft Student Ambassadors. Open to all students — no login or account required.
            </p>
          </FadeIn>

          {/* Search */}
          <FadeIn direction="up" delay={0.3}>
            <div className="max-w-2xl mx-auto pt-4">
              <div className="relative flex items-center group">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-[#0078D4] transition-colors absolute left-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search events by keyword, speaker, or tech stack..."
                  className="w-full pl-12 pr-36 py-3.5 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md text-sm shadow-card focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent focus:shadow-glow-blue transition-all"
                />
                <div className="absolute right-2.5 flex items-center gap-1.5">
                  {searchTerm && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setSearchTerm('')}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Clear
                    </motion.button>
                  )}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setOpenOnly((v) => !v)}
                    aria-pressed={openOnly}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      openOnly
                        ? 'bg-[#0078D4] text-white shadow-md shadow-blue-500/30'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filter Mode</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Category tabs */}
          <FadeIn direction="up" delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <motion.button
                    key={cat.key}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`relative text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-[#0078D4]/40 hover:text-[#0078D4]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="events-active-pill"
                        className="absolute inset-0 bg-[#0B1426] rounded-full shadow-lg shadow-slate-900/20"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">
                      {cat.label} ({cat.count})
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. FLAGSHIP */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <TiltCard
            maxTilt={2.5}
            className="bg-slate-800/80 rounded-3xl"
            innerClassName="bg-[#0B1426] text-white rounded-[23px]"
            glow="rgba(80,230,255,0.9)"
            spotlight="rgba(80,230,255,0.07)"
          >
            <div className="relative p-6 sm:p-10">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.32, 0.2] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0078D4] blur-3xl"
              />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                      <Sparkles className="w-3 h-3" />
                      NEXT FLAGSHIP MASTERCLASS
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      In-Demand • Free Registration
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                    {flagshipEvent.title}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-100">{flagshipEvent.date}</div>
                        <div className="text-xs text-slate-400">{flagshipEvent.time}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-100">{shortVenue(flagshipEvent.venue)}</div>
                        <div className="text-xs text-slate-400">
                          {flagshipEvent.isHybrid ? 'MS Teams Hybrid Stream Active' : 'On-site session'}
                        </div>
                      </div>
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-100">Keynote Speakers &amp; Instructors</div>
                        <div className="text-xs text-slate-400">
                          {flagshipEvent.instructors
                            .map((i) => `${i.name} (${shortRole(i.role)})`)
                            .join(' & ')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Glass seat panel */}
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-2.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Live Seat Availability</span>
                      <span className="font-bold text-cyan-300">
                        <AnimatedCounter target={flagshipEvent.bookedSeats} /> / {flagshipEvent.capacity} Seats Reserved ({flagshipPct}% full)
                      </span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${flagshipPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00] h-full rounded-full"
                      >
                        <motion.span
                          animate={{ x: ['-100%', '300%'] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
                          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        />
                      </motion.div>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Frictionless pass: registration takes under 20 seconds. No login necessary.
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedEventForReg(flagshipEvent)}
                      className="group/btn px-6 py-3 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-glow-blue transition-all flex items-center gap-2"
                    >
                      <span>Register for Free</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </motion.button>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to={`/events/${flagshipEvent.slug}`}
                        className="inline-block px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-md text-slate-100 font-semibold text-sm border border-white/15 transition-colors"
                      >
                        View Agenda &amp; Details
                      </Link>
                    </motion.div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 min-h-[280px] shadow-2xl">
                  <TechBanner
                    title={flagshipEvent.title}
                    category={flagshipEvent.category}
                    imageUrl={flagshipEvent.bannerImage || '/workshop-preview.png'}
                    size="lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-4 z-20 pointer-events-none">
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Hands-on Sandbox Provisioned</span>
                      <span className="text-cyan-300">Azure Pass Included</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </ScaleIn>
      </section>

      {/* 3. UPCOMING GRID */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="flex items-end justify-between mb-8">
            <div className="space-y-1.5">
              <SectionLabel text="Calendar & Sessions" marker="square" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                Upcoming Scheduled Events
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              Showing <AnimatedCounter target={gridEvents.length} className="font-bold text-slate-700" /> curated sessions
            </span>
          </div>
        </FadeIn>

        <AnimatePresence mode="popLayout">
          {gridEvents.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-white rounded-3xl border border-slate-200"
            >
              <p className="text-slate-600 font-semibold">No matching events found.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setOpenOnly(false);
                }}
                className="mt-3 text-xs font-bold text-[#0078D4] hover:underline"
              >
                Reset filters
              </button>
            </motion.div>
          ) : (
            <StaggerContainer
              key={`${selectedCategory}-${openOnly}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {gridEvents.map((evt) => {
                const badge = getMetaBadge(evt);
                const VenueIcon = getVenueIcon(evt.venue);
                const pill = isPreRegister(evt) ? 'Opens Soon' : evt.status;
                return (
                  <StaggerItem key={evt.id} className="h-full">
                    <TiltCard>
                      {/* Figma multi-color top accent */}
                      <div className="absolute top-0 inset-x-0 h-[3px] z-40 bg-gradient-to-r from-[#0078D4] via-[#50E6FF] to-[#7FBA00]" />

                      <div className="flex flex-col h-full">
                        {/* Clean image header: only category + status pills */}
                        <div className="h-44 overflow-hidden relative bg-slate-900 shrink-0">
                          <img
                            src={evt.bannerImage}
                            alt={evt.title}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.style.visibility = 'hidden';
                            }}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />

                          <div className="absolute top-3 left-3 z-20">
                            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/80 text-slate-800 backdrop-blur-md border border-white/60 shadow-sm">
                              {evt.category}
                            </span>
                          </div>

                          <div className="absolute top-3 right-3 z-20">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md ${getStatusBadgeStyle(
                                evt.status
                              )}`}
                            >
                              {(evt.status === 'Open' || evt.status === 'Filling Fast') && (
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                              )}
                              {pill}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            <div className="text-[11px] text-[#0078D4] font-semibold flex items-center gap-1.5 mb-2">
                              <Calendar className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {shortDate(evt.date)} • {getTimeLabel(evt)}
                              </span>
                            </div>
                            <h3 className="font-bold text-base text-[#0B1426] group-hover:text-[#0078D4] transition-colors leading-snug">
                              {evt.title}
                            </h3>
                            <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                              {evt.shortDescription}
                            </p>
                          </div>

                          <div className="space-y-3.5 pt-3 border-t border-slate-100">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="text-slate-500 flex items-center gap-1 truncate max-w-[50%]">
                                <VenueIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{shortVenue(evt.venue)}</span>
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 font-bold shrink-0 ${badge.className}`}
                              >
                                <badge.icon className="w-3.5 h-3.5" />
                                {badge.label}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => setSelectedEventForReg(evt)}
                                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow-lg ${
                                  isPreRegister(evt)
                                    ? 'bg-[#0B1426] hover:bg-slate-800 text-white hover:shadow-slate-900/25'
                                    : 'bg-[#0078D4] hover:bg-[#106EBE] text-white hover:shadow-blue-500/30'
                                }`}
                              >
                                {isPreRegister(evt) ? 'Pre-Register Interest' : 'Register Now'}
                              </motion.button>

                              <motion.div whileHover={{ rotate: 8, scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                                <Link
                                  to={`/events/${evt.slug}`}
                                  title="View Event Details"
                                  className="block p-2.5 rounded-xl border border-slate-200 hover:border-[#0078D4] hover:bg-blue-50/60 text-slate-600 hover:text-[#0078D4] transition-colors"
                                >
                                  <Info className="w-4 h-4" />
                                </Link>
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          )}
        </AnimatePresence>
      </section>

      {/* 4. PAST EVENTS */}
      <section className="py-12 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-1.5">
                <SectionLabel text="Knowledge Archive" marker="green" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                  Past Events &amp; Resource Hub
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Missed a live session? Access recorded webinars, open decks, and GitHub starter codebases anytime.
                </p>
              </div>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="https://github.com/MSCLUB-UWU"
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0078D4]/50 text-xs font-bold text-[#0078D4] shadow-sm transition-colors self-start sm:self-auto"
              >
                <span>Explore All 35+ Past Sessions</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </motion.a>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAST_EVENTS.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <TiltCard maxTilt={4}>
                  <div className="p-5 flex flex-col justify-between gap-4 h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          {item.attendees}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-[#0B1426] group-hover:text-[#0078D4] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                      <span className="flex items-center gap-1.5 text-[#0078D4] hover:underline cursor-pointer">
                        <LinkIcon label={item.linkType} />
                        <span>{item.linkType}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 cursor-pointer">
                        <LinkIcon label={item.slideLink} />
                        <span>{item.slideLink}</span>
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. ZERO FRICTION & FAQ */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <FadeIn direction="right">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-50/90 via-white to-blue-50/40 border border-blue-200/90 rounded-3xl p-6 sm:p-8 space-y-5 shadow-card">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-tr from-[#0078D4]/15 to-cyan-300/20 blur-2xl"
                />
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-12 h-12 rounded-2xl bg-[#0078D4] text-white flex items-center justify-center shadow-lg shadow-blue-500/30"
                >
                  <Zap className="w-6 h-6" />
                </motion.div>

                <div className="relative">
                  <h3 className="text-xl font-extrabold text-[#0B1426]">Zero Friction, 100% Free</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    No account creation or password required. Simply click any event, enter your student name and email, and receive your calendar invite and ticket pass immediately.
                  </p>
                </div>

                <StaggerContainer className="relative space-y-2.5 pt-2 text-xs text-slate-700" staggerDelay={0.1}>
                  {[
                    'Official Microsoft Learn Certificate of Attendance',
                    'Free Azure Cloud Sandbox credits for workshops',
                    'Priority access to MLSA Mentorship tracks',
                  ].map((t) => (
                    <StaggerItem key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t}</span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <div className="relative pt-2">
                  <Link
                    to="/contact"
                    className="group/pitch text-xs font-bold text-[#0078D4] inline-flex items-center gap-1.5"
                  >
                    <span className="group-hover/pitch:underline">Want to propose a tech talk? Pitch a session</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/pitch:translate-x-1" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn direction="left">
              <div className="space-y-1.5">
                <SectionLabel text="Frequently Asked Questions" marker="amber" />
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                  Everything You Need To Know
                </h3>
              </div>

              <div className="space-y-3 pt-5">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <motion.div
                      key={faq.q}
                      layout
                      className={`border rounded-2xl bg-white overflow-hidden transition-colors ${
                        isOpen
                          ? 'border-[#0078D4]/40 shadow-card-hover'
                          : 'border-slate-200 shadow-subtle hover:border-slate-300'
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className={`w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base transition-colors ${
                          isOpen ? 'text-[#0078D4]' : 'text-[#0B1426] hover:text-[#0078D4]'
                        }`}
                      >
                        <span>{faq.q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0"
                        >
                          <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-[#0078D4]' : 'text-slate-400'}`} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {selectedEventForReg && (
        <EventRegistrationModal
          isOpen={!!selectedEventForReg}
          onClose={() => setSelectedEventForReg(null)}
          event={selectedEventForReg}
        />
      )}
    </div>
  );
};
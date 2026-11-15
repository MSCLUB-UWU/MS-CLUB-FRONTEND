import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Calendar,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  Search,
  Filter,
  CheckCircle2,
  Award,
  Cloud,
  Rocket,
  ExternalLink,
  Layers,
  MapPin,
  ShieldCheck,
  Check,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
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

type FilterCategory = 'All' | 'Registration Open' | 'Upcoming' | 'Completed';
type SortOption = 'featured' | 'prize' | 'date';

export const HackathonsPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Filter and sort hackathons dynamically (supports any number of hackathons)
  const filteredHackathons = useMemo(() => {
    let list = [...HACKATHONS_DATA];

    // Category filter
    if (filterCategory !== 'All') {
      list = list.filter((h) => h.status === filterCategory);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.theme.toLowerCase().includes(q) ||
          h.tagline.toLowerCase().includes(q) ||
          h.tracks.some(
            (t) =>
              t.title.toLowerCase().includes(q) ||
              t.tags.some((tag) => tag.toLowerCase().includes(q))
          )
      );
    }

    // Sort order
    if (sortBy === 'prize') {
      list.sort((a, b) => {
        const getVal = (str: string) => {
          const num = parseInt(str.replace(/[^0-9]/g, ''), 10);
          return isNaN(num) ? 0 : num;
        };
        return getVal(b.totalPool) - getVal(a.totalPool);
      });
    } else if (sortBy === 'date') {
      list.sort((a, b) => (a.daysRemaining || 999) - (b.daysRemaining || 999));
    } else {
      // Featured first
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [filterCategory, searchQuery, sortBy]);

  const categories: { label: FilterCategory; count: number }[] = [
    { label: 'All', count: HACKATHONS_DATA.length },
    {
      label: 'Registration Open',
      count: HACKATHONS_DATA.filter((h) => h.status === 'Registration Open').length,
    },
    {
      label: 'Upcoming',
      count: HACKATHONS_DATA.filter((h) => h.status === 'Upcoming').length,
    },
    {
      label: 'Completed',
      count: HACKATHONS_DATA.filter((h) => h.status === 'Completed').length,
    },
  ];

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-mono font-bold border border-blue-500/40">
            <Clock className="w-3.5 h-3.5 text-cyan-300" />
            <span>UPCOMING EDITION</span>
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-700/60 text-slate-300 text-xs font-mono font-bold border border-slate-600">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>HALL OF FAME</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-cyan-400 text-xs font-mono font-bold border border-blue-500/30">
            <span>ACTIVE</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      {/* 1. HERO HEADER */}
      <section className="relative bg-[#061324] text-white pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-hidden border-b border-slate-800">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #50E6FF 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <FadeIn direction="down">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-700/50 text-cyan-400 text-xs font-mono font-bold shadow-md">
                <MicrosoftLogoQuad size={14} />
                <span>MS CLUB UWU COMPETITIONS ARENA</span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                National Hackathons &amp;{' '}
                <span className="text-[#50E6FF]">Code Sprints</span>
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Empowering undergraduate engineers across Sri Lanka to architect cloud-native solutions, harness Azure AI models, and compete for prestige, trophies, and massive prize pools.
              </p>
            </FadeIn>

            {/* Quick Metrics Bar */}
            <FadeIn direction="up" delay={0.3}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 max-w-2xl mx-auto text-left">
                <div className="bg-slate-900/80 border border-slate-800 p-3 sm:p-4 rounded-2xl">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Total Prize Vault</div>
                  <div className="text-lg sm:text-xl font-mono font-extrabold text-amber-300 mt-0.5">
                    LKR 700,000+
                  </div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3 sm:p-4 rounded-2xl">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Student Hackers</div>
                  <div className="text-lg sm:text-xl font-mono font-extrabold text-cyan-300 mt-0.5">
                    1,200+
                  </div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3 sm:p-4 rounded-2xl">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Azure Passports</div>
                  <div className="text-lg sm:text-xl font-mono font-extrabold text-emerald-300 mt-0.5">
                    $15,000+
                  </div>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-3 sm:p-4 rounded-2xl">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Entry Fee</div>
                  <div className="text-lg sm:text-xl font-mono font-extrabold text-white mt-0.5">
                    100% Free
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. FEATURED HACKATHON SPOTLIGHT CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <ScaleIn>
          <div className="bg-[#0B172B] border-2 border-cyan-500/50 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl text-white relative overflow-hidden">
            {/* Background badge banner */}
            <div className="absolute top-0 right-0 bg-[#0078D4] text-white text-[10px] sm:text-xs font-mono font-black uppercase px-5 py-1.5 rounded-bl-2xl tracking-wider flex items-center gap-1.5 shadow-md">
              <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span>MARQUEE NATIONAL COMPETITION</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  {getStatusBadge(FEATURED_HACKATHON.status)}
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60">
                    {FEATURED_HACKATHON.edition}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {FEATURED_HACKATHON.name}: <br />
                  <span className="text-[#50E6FF]">{FEATURED_HACKATHON.theme}</span>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  {FEATURED_HACKATHON.tagline}
                </p>

                {/* Quick specs */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>Grand Prize: <strong className="text-amber-300">{FEATURED_HACKATHON.grandPrize}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <span>Team: <strong className="text-white">{FEATURED_HACKATHON.teamSizeMin}–{FEATURED_HACKATHON.teamSizeMax} Members</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-400" />
                    <span>Sprint: <strong className="text-white">{FEATURED_HACKATHON.timelineRange}</strong></span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to={`/hackathons/${FEATURED_HACKATHON.id}`}
                      className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#34d8f5] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                    >
                      <span>Explore Hackathon Details</span>
                      <ArrowRight className="w-4 h-4 text-slate-950" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to={`/hackathons/register?hackathon=${FEATURED_HACKATHON.id}`}
                      className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-colors"
                    >
                      <Rocket className="w-4 h-4" />
                      <span>Register Squad</span>
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Right Countdown Box */}
              <div className="lg:col-span-5 bg-[#06101E] border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
                      REGISTRATION CUTOFF
                    </span>
                    <div className="text-sm font-bold text-white mt-0.5 flex items-center gap-2">
                      <span>Countdown Active</span>
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {FEATURED_HACKATHON.registrationCutoff.split('•')[0]}
                  </span>
                </div>

                <CountdownTimer
                  initialDays={FEATURED_HACKATHON.daysRemaining}
                  initialHours={FEATURED_HACKATHON.hoursRemaining}
                  initialMins={FEATURED_HACKATHON.minsRemaining}
                  initialSecs={FEATURED_HACKATHON.secsRemaining}
                />

                <div className="text-[11px] text-slate-400 flex items-center gap-2 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Azure sandbox subscriptions auto-issued to verified team leaders.</span>
                </div>
              </div>
            </div>
          </div>
        </ScaleIn>
      </section>

      {/* 3. SEARCH, FILTER & CATALOG DIRECTORY */}
      <section id="all-hackathons" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4] block mb-1">
                COMPETITION CATALOG
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                All Hackathons &amp; Challenges
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Click any competition card to view its dedicated tracks, sprint roadmap, prize vault, and team registration.
              </p>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-slate-500 font-semibold">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort hackathons"
                className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              >
                <option value="featured">Featured First</option>
                <option value="prize">Highest Prize Pool</option>
                <option value="date">Sprint Dates (Soonest)</option>
              </select>
            </div>
          </div>

          {/* Search Bar & Category Filter Pills */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                {categories.map((cat) => {
                  const isActive = filterCategory === cat.label;
                  return (
                    <button
                      key={cat.label}
                      onClick={() => setFilterCategory(cat.label)}
                      className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                        isActive
                          ? 'text-white'
                          : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="hackathon-filter-pill"
                          className="absolute inset-0 bg-[#0078D4] rounded-xl shadow-xs -z-10"
                          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                      <span
                        className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full font-mono font-semibold ${
                          isActive
                            ? 'bg-blue-800 text-cyan-200'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative min-w-[240px] md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tracks, tags, or name..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Hackathons Cards Grid (Dynamic, cleanly scales for any number of hackathons) */}
          {filteredHackathons.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs max-w-lg mx-auto">
              <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">No hackathons match your search</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try searching with different keywords or switch your filter category to "All".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterCategory('All');
                }}
                className="mt-4 px-4 py-2 bg-[#0078D4] text-white rounded-xl text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {filteredHackathons.map((h) => {
                const isCompleted = h.status === 'Completed';
                const isOpen = h.status === 'Registration Open';

                return (
                  <StaggerItem key={h.id}>
                    <HoverCard lift={6} className="h-full">
                      <div
                        onClick={() => navigate(`/hackathons/${h.id}`)}
                        className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden cursor-pointer h-full group"
                      >
                        {/* Top Banner / Image Area */}
                        <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-900">
                          {h.bannerImage ? (
                            <img
                              src={h.bannerImage}
                              alt={h.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#061324] via-[#0B1E38] to-[#0A2D54] flex items-center justify-center p-6">
                              <Trophy className="w-16 h-16 text-cyan-400/40" />
                            </div>
                          )}

                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-900/90 text-white backdrop-blur-xs border border-slate-700/80">
                              {h.edition}
                            </span>
                            {getStatusBadge(h.status)}
                          </div>

                          {/* Bottom Banner Title info */}
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <div className="text-[11px] font-mono text-cyan-300 font-semibold truncate">
                              {h.theme}
                            </div>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug">
                              {h.name}
                            </h3>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {h.tagline}
                            </p>
                          </div>

                          {/* Metrics Pill Grid */}
                          <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                              <span className="text-[10px] uppercase font-mono text-slate-400 block">Prize Pool</span>
                              <span className="font-mono font-bold text-amber-600 text-xs mt-0.5 block truncate">
                                {h.totalPool}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                              <span className="text-[10px] uppercase font-mono text-slate-400 block">Team Roster</span>
                              <span className="font-mono font-bold text-slate-700 text-xs mt-0.5 block truncate">
                                {h.teamSizeMin}–{h.teamSizeMax} Members
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                              <span className="text-[10px] uppercase font-mono text-slate-400 block">Dates</span>
                              <span className="font-mono font-bold text-slate-700 text-xs mt-0.5 block truncate" title={h.timelineRange}>
                                {h.timelineRange.split('•')[0]}
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                              <span className="text-[10px] uppercase font-mono text-slate-400 block">Venue</span>
                              <span className="font-mono font-bold text-[#0078D4] text-xs mt-0.5 block truncate" title={h.venue}>
                                {h.venue.split(',')[0]}
                              </span>
                            </div>
                          </div>

                          {/* Tracks Preview */}
                          <div className="pt-2 border-t border-slate-100">
                            <div className="text-[10px] font-mono uppercase text-slate-400 font-semibold mb-1.5 flex items-center justify-between">
                              <span>Tracks &amp; Domains</span>
                              <span className="text-[#0078D4]">{h.tracks.length} tracks</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {h.tracks.slice(0, 3).map((track) => (
                                <span
                                  key={track.id}
                                  className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 truncate max-w-[150px]"
                                >
                                  {track.title}
                                </span>
                              ))}
                              {h.tracks.length > 3 && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500">
                                  +{h.tracks.length - 3}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Bottom Action Area */}
                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <Link
                              to={`/hackathons/${h.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0078D4] group-hover:text-[#106EBE] transition-colors"
                            >
                              <span>View Hackathon Details</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            {isOpen && (
                              <Link
                                to={`/hackathons/register?hackathon=${h.id}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
                              >
                                <span>Register</span>
                                <Rocket className="w-3 h-3" />
                              </Link>
                            )}

                            {isCompleted && (
                              <span className="text-[10px] font-mono text-amber-600 font-semibold flex items-center gap-1">
                                <Award className="w-3.5 h-3.5 text-amber-500" />
                                <span>Winners Crowned</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </HoverCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* 4. WHY COMPETE WITH MS CLUB UWU */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                THE MS CLUB EXPERIENCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                Why Compete in Our National Hackathons?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Designed to bridge academic research with world-class cloud engineering, venture capital pitching, and Microsoft community mentorship.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs h-full flex flex-col justify-between space-y-3">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0078D4] flex items-center justify-center font-bold">
                      <Cloud className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Dedicated Azure Passports</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Every qualified squad receives real Azure cloud subscriptions loaded with credits to deploy OpenAI models, AKS clusters, and IoT Hub backends.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-[#0078D4] font-semibold">100% Cloud Subsidized</span>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs h-full flex flex-col justify-between space-y-3">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                      <Users className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Microsoft MVP Mentors</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Round-the-clock 1-on-1 architecture clinics with recognized Microsoft MVPs, distinguished faculty, and principal software architects.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-purple-600 font-semibold">Live Mentorship Pods</span>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs h-full flex flex-col justify-between space-y-3">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                      <Rocket className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Startup Incubation Pipeline</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Winning solutions receive direct pathways to the UWU Center for Innovation and Sri Lankan tech incubators to commercialize prototypes.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-amber-600 font-semibold">Venture Fast-Track</span>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs h-full flex flex-col justify-between space-y-3">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                      <Award className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Verified Digital Credentials</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Recognized certificates and digital badges issued directly by MS Club UWU for your LinkedIn, GitHub, and professional portfolio.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-600 font-semibold">Credly-Verifiable</span>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 5. HALL OF FAME TEASER SECTION */}
      <section className="py-16 sm:py-20 bg-[#061324] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <FadeIn direction="left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>UWU HACKATHON HALL OF FAME</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Relive Past Champions &amp; Historic Solutions
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every season brings new engineering breakthroughs. See how past champions engineered solutions for precision tea agriculture and clinical triage that transitioned into real-world pilots.
                </p>

                <div className="pt-2">
                  <Link
                    to="/hackathons/inventrix-2025"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    <span>Explore INVENTRIX 2025 Champions</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-6">
              <FadeIn direction="right">
                <div className="bg-[#0B172B] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-mono text-cyan-300 font-bold uppercase">
                      Featured Historic Champion
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700">
                      Season 1 Winner
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-white">Team AgroSense</h4>
                    <div className="text-xs text-cyan-400 font-medium">Uva Wellassa University of Sri Lanka</div>
                    <p className="text-xs text-slate-300 italic mt-2">
                      "IoT Telemetry &amp; Edge AI for Commercial Tea Blight Detection"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>LKR 150,000 + Surface Go Bundle</span>
                    </span>
                    <Link
                      to="/hackathons/inventrix-2025"
                      className="text-cyan-400 hover:text-cyan-300 underline font-semibold text-xs"
                    >
                      Read Case Study →
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TEAMMATE FINDER & DISCORD GUILD CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0078D4] via-[#005A9E] to-[#061324] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <FadeIn direction="up">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-300 bg-blue-900/60 px-3.5 py-1.5 rounded-full border border-cyan-400/30">
              LOOKING FOR TEAMMATES?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
              Join the MS Club UWU Discord Guild &amp; Form Your Squad
            </h2>
            <p className="text-xs sm:text-sm text-cyan-100 max-w-2xl mx-auto leading-relaxed">
              Don't have a team yet? Connect with over 1,420+ student software engineers, UI/UX designers, and domain specialists in our dedicated `#hackathon-squad-finder` Discord channel.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  showToast({
                    type: 'success',
                    title: 'Discord Invite',
                    message: 'Redirecting to MS Club UWU Discord Server #hackathon-squad-finder channel...',
                  })
                }
                className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#34d8f5] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-transform"
              >
                <span>Join Discord Squad Finder</span>
                <Users className="w-4 h-4 text-slate-950" />
              </motion.button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-colors"
              >
                <span>Contact Organizing Committee</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

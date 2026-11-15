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
  ChevronUp,
  CheckCircle2,
  Sparkles,
  Zap,
  Play,
  FileText,
  Github,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EVENTS_DATA, PAST_EVENTS } from '../../data/eventsData';
import { EventRegistrationModal } from '../../components/forms/EventRegistrationModal';
import { EventItem } from '../../types';
import { TechBanner } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const EventsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedEventForReg, setSelectedEventForReg] = useState<EventItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categories = [
    { label: 'All Events', count: 18, key: 'All' },
    { label: 'Workshops', count: 6, key: 'Workshop' },
    { label: 'Tech Talks & Panels', count: 4, key: 'Tech Talk & Panel' },
    { label: 'Bootcamps', count: 3, key: 'Bootcamp Series' },
    { label: 'Certification Jams', count: 3, key: 'Certification Jam' },
    { label: 'Competitions', count: 2, key: 'Competitions' },
  ];

  const filteredEvents = EVENTS_DATA.filter((evt) => {
    const matchesSearch =
      evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || evt.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const flagshipEvent = EVENTS_DATA[0];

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
      {/* 1. HERO HEADER */}
      <section className="pt-12 sm:pt-16 pb-12 border-b border-slate-200 bg-gradient-to-b from-blue-50/50 via-white to-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <FadeIn direction="down">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0078D4] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#0078D4]" />
              <span>DISCOVER &amp; LEARN</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="max-w-5xl mx-auto text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Level Up Your Skills With{' '}
              <span className="text-[#0078D4]">
                Hands-On
              </span>{' '}
              Tech Experiences
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Join free workshops, tech talks, bootcamps, and certification study jams hosted by industry experts and Microsoft Student Ambassadors. Open to all students — no login or account required.
            </p>
          </FadeIn>

          {/* Search Bar */}
          <FadeIn direction="up" delay={0.3}>
            <div className="max-w-2xl mx-auto pt-4">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-slate-400 absolute left-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search events by keyword, speaker, or tech stack..."
                  className="w-full pl-12 pr-28 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                />
                <button className="absolute right-2.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter</span>
                </button>
              </div>
            </div>
          </FadeIn>

          {/* Category Filter Pills with layoutId */}
          <FadeIn direction="up" delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`relative text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="events-active-pill"
                        className="absolute inset-0 bg-slate-900 rounded-full shadow-xs -z-10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">
                      {cat.label} ({cat.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. NEXT FLAGSHIP MASTERCLASS */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <div className="bg-[#0B1426] rounded-3xl border border-slate-800 text-white overflow-hidden shadow-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 border border-cyan-500/30">
                    NEXT FLAGSHIP MASTERCLASS
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    In-Demand • Free Registration
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                  {flagshipEvent.title}
                </h2>

                <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Saturday, Nov 15, 2026 • 9:00 AM – 1:00 PM (+05:30 SLST)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>UWU Computer Lab 02 • MS Teams Hybrid Stream Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Keynote Speakers: Kasun Perera (Cloud Solutions Arch) &amp; Senuri Fernando (Microsoft MVP)</span>
                  </div>
                </div>

                {/* Progress */}
                <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Live Seat Availability</span>
                    <span className="font-bold text-cyan-400">85 / 120 Seats Reserved (70% full)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '70%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="bg-[#0078D4] h-full"
                    />
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Frictionless pass: registration takes under 20 seconds. No login necessary.
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedEventForReg(flagshipEvent)}
                    className="px-6 py-3 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    <span>Register for Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <Link
                    to={`/events/${flagshipEvent.slug}`}
                    className="px-5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm border border-slate-700 transition-colors"
                  >
                    View Agenda &amp; Details
                  </Link>
                </div>
              </div>

              {/* Right Graphic: Tech Banner */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-700 min-h-[280px]">
                <TechBanner
                  title={flagshipEvent.title}
                  category={flagshipEvent.category}
                  imageUrl={flagshipEvent.bannerImage || '/workshop-preview.png'}
                  size="lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-4 z-20 pointer-events-none">
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Hands-on Sandbox Provisioned • Azure Pass Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScaleIn>
      </section>

      {/* 3. UPCOMING SCHEDULED EVENTS GRID */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                CALENDAR &amp; SESSIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Upcoming Scheduled Events
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              Showing {filteredEvents.length} curated sessions
            </span>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <StaggerItem key={evt.id}>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden group h-full">
                  <div className="h-44 overflow-hidden relative bg-slate-900">
                    <TechBanner
                      title={evt.title}
                      category={evt.category}
                      imageUrl={evt.bannerImage}
                      size="md"
                    />
                    <div className="absolute top-3 right-3 z-20">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-white shadow-xs">
                        {evt.badgeText || 'Open'}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] text-[#0078D4] font-semibold flex items-center gap-1 mb-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{evt.date}</span>
                      </div>
                      <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                        {evt.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400 text-[11px] flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate max-w-[140px]">{evt.venue}</span>
                      </span>
                      <Link
                        to={`/events/${evt.slug}`}
                        className="font-bold text-[#0078D4] hover:text-[#106EBE] inline-flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 4. PAST EVENTS ARCHIVE */}
      <section className="py-12 bg-slate-100/70 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  ARCHIVE &amp; RESOURCES
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                  Past Events &amp; Resource Center
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Missed a session? Catch up on recordings, GitHub repos, and slide decks from our previous events.
                </p>
              </div>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAST_EVENTS.map((item) => (
              <StaggerItem key={item.title}>
                <HoverCard lift={4} className="h-full">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 h-full">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                        <span>{item.date}</span>
                        <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full text-[10px]">
                          {item.attendees}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0078D4]">
                      <span className="flex items-center gap-1.5 hover:underline cursor-pointer">
                        <Play className="w-3.5 h-3.5" />
                        <span>{item.linkType}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 cursor-pointer">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{item.slideLink}</span>
                      </span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. ZERO FRICTION & FAQS */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Zero Friction Card */}
          <div className="lg:col-span-5">
            <FadeIn direction="right">
              <div className="bg-blue-50/70 border border-blue-200/90 rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="w-12 h-12 rounded-2xl bg-[#0078D4] text-white flex items-center justify-center shadow-md">
                  <Zap className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Zero Friction, 100% Free
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    No account creation or password required. Simply click any event, enter your student name and email, and receive your calendar invite and ticket pass immediately.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Official Microsoft Learn Certificate of Attendance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Free Azure Cloud Sandbox credits for workshops</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Priority access to MLSA Mentorship tracks</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="text-xs font-bold text-[#0078D4] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Want to propose a tech talk? Pitch a session →</span>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <FadeIn direction="left">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Everything You Need To Know
                </h3>
              </div>

              <div className="space-y-3 pt-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={faq.q}
                      className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all shadow-xs"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-[#0078D4] transition-colors"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Interactive Registration Modal */}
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

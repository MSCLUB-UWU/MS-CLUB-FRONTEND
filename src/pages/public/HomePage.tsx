import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Calendar,
  Sparkles,
  Trophy,
  Code2,
  Cpu,
  GraduationCap,
  Cloud,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Clock,
  MapPin,
  Flame,
  Award,
  Layers,
  HeartHandshake,
  MessageSquare,
  Compass,
  Rocket,
  Check,
  Laptop,
  Terminal,
  BrainCircuit,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { getHackathonCountdown } from '../../utils/countdown';
import { EVENTS_DATA } from '../../data/eventsData';
import { ARTICLES_DATA } from '../../data/articlesData';
import { GALLERY_DATA } from '../../data/galleryData';
import { readLocalData } from '../../data/localData';
import { FEATURED_HACKATHON, HACKATHONS_DATA } from '../../data/hackathonsData';
import { EventRegistrationModal } from '../../components/forms/EventRegistrationModal';
import { PUBLIC_EVENTS_AND_HACKATHONS_ENABLED } from '../../config/features';
import { LightboxModal } from '../../components/gallery/LightboxModal';
import { TechBanner, AvatarBadge } from '../../components/common/TechVisual';
import { apiGetEvents, apiGetHackathons, apiGetArticles } from '../../services/api';
import { EventItem, HackathonItem, ArticleItem } from '../../types';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  Float,
  AnimatedCounter,
  ScaleIn,
} from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

const getEventStartDate = (date: string): number => {
  const startDate = date.replace(/(\d{1,2})[–-]\d{1,2}/, '$1');
  return Date.parse(startDate);
};

export const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<ArticleItem[]>(() => readLocalData('msclub-articles', ARTICLES_DATA));
  const [galleryItems] = useState(() => readLocalData('msclub-gallery', GALLERY_DATA));
  const [selectedEventForReg, setSelectedEventForReg] = useState<any | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<any | null>(null);
  const [galleryRotation, setGalleryRotation] = useState(0);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const wheelDeltaRef = useRef(0);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const [eventsList, setEventsList] = useState<EventItem[]>(EVENTS_DATA);
  const [hackathonsList, setHackathonsList] = useState<HackathonItem[]>(HACKATHONS_DATA);

  useEffect(() => {
    apiGetEvents()
      .then((data) => {
        if (data && data.length > 0) {
          setEventsList(data);
        } else {
          setEventsList([]);
        }
      })
      .catch((err) => {
        console.warn('Could not load events on home page:', err);
        setEventsList([]);
      });

    apiGetHackathons()
      .then((data) => {
        if (data && data.length > 0) {
          setHackathonsList(data);
        } else {
          setHackathonsList([]);
        }
      })
      .catch((err) => {
        console.warn('Could not load hackathons on home page:', err);
        setHackathonsList([]);
      });

    apiGetArticles()
      .then((data) => {
        if (data && data.length > 0) {
          setArticles(data);
        }
      })
      .catch((err) => {
        console.warn('Could not load articles on home page:', err);
      });
  }, []);

  const latestHackathon = hackathonsList[0] || null;
  const featuredHackathon = latestHackathon;

  const featuredEvent = eventsList.find((e) => e.isFlagship) || eventsList[0] || null;
  const otherUpcomingEvents = eventsList.filter((e) => e.id !== featuredEvent?.id).slice(0, 3);
  const liveArticles = articles.filter((a) => !a.status || a.status === 'Live');
  const sortedArticles = [...liveArticles].sort((a, b) => {
    const dateA = new Date((a as any).createdAt || a.publishedAt || 0).getTime();
    const dateB = new Date((b as any).createdAt || b.publishedAt || 0).getTime();
    return dateB - dateA;
  });
  const featuredArticles = sortedArticles.slice(0, 3);
  const galleryPreview = galleryItems.slice(0, 7);

  useEffect(() => {
    const track = galleryTrackRef.current;
    if (!track) return;

    const handleWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;
      if (delta === 0) return;

      event.preventDefault();
      const normalizedDelta = event.deltaMode === 1
        ? delta * 16
        : event.deltaMode === 2
          ? delta * track.clientWidth
          : delta;
      wheelDeltaRef.current += normalizedDelta;

      const steps = Math.trunc(wheelDeltaRef.current / 80);
      if (steps === 0) return;

      wheelDeltaRef.current -= steps * 80;
      setGalleryRotation((rotation) => (
        (rotation + steps) % galleryPreview.length + galleryPreview.length
      ) % galleryPreview.length);
    };

    track.addEventListener('wheel', handleWheel, { passive: false });
    return () => track.removeEventListener('wheel', handleWheel);
  }, [galleryPreview.length]);

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#f3f8ff] via-white to-[#f8fbff] py-14 sm:py-20 lg:py-24">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)] sm:[mask-image:radial-gradient(650px_circle_at_center,white,transparent)]"
          )}
        />
        <motion.div
          className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-200/35 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-48 left-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-100/50 blur-3xl"
          animate={{ x: [0, 18, 0], y: [0, -12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-7">
              <FadeIn direction="down" delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#0078D4] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  A student community at Uva Wellassa University
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
                    className="block"
                  >
                    Empowering Students to
                  </motion.span>
                  {' '}
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.5, ease: 'easeOut' }}
                    className="block bg-gradient-to-r from-[#0078D4] to-cyan-500 bg-clip-text text-transparent"
                  >
                    Build What's Next.
                  </motion.span>
                </h1>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                  Come curious, meet your people, and make something real. We’re UWU students learning technology by building, sharing, and figuring it out together.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-3">
                  {PUBLIC_EVENTS_AND_HACKATHONS_ENABLED && (
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to="/events"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0078D4] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all hover:bg-[#106EBE] hover:shadow-xl"
                      >
                        Find your next event
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </motion.div>
                  )}
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <Users className="h-4 w-4 text-[#0078D4]" />
                      Get to know us
                    </Link>
                  </motion.div>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.4}>
                <div className="border-t border-slate-200/80 pt-6">
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {[
                      {
                        target: 500,
                        label: 'Workshop attendees',
                        icon: Users,
                        valueColor: 'text-[#0078D4]',
                        iconColor: 'bg-blue-50 text-[#0078D4]',
                      },
                      {
                        target: 5,
                        label: 'Hackathon awards',
                        icon: Trophy,
                        valueColor: 'text-amber-600',
                        iconColor: 'bg-amber-50 text-amber-600',
                      },
                      {
                        target: 20,
                        label: 'Sessions conducted',
                        icon: Award,
                        valueColor: 'text-emerald-600',
                        iconColor: 'bg-emerald-50 text-emerald-600',
                      },
                    ].map((metric, index) => {
                      const Icon = metric.icon;

                      return (
                        <motion.div
                          key={metric.label}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          whileHover={{ y: -4 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="min-w-0 rounded-2xl border border-white bg-white/80 p-3 shadow-sm transition-shadow hover:shadow-md sm:p-4"
                        >
                          <div className={`mb-3 flex h-8 w-8 items-center justify-center rounded-xl sm:h-9 sm:w-9 ${metric.iconColor}`}>
                            <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                          </div>
                          <div className={`whitespace-nowrap text-xl font-extrabold tracking-tight sm:text-2xl ${metric.valueColor}`}>
                            <AnimatedCounter target={metric.target} suffix="+" />
                          </div>
                          <div className="mt-1 text-[10px] font-semibold leading-snug text-slate-500 sm:text-xs">
                            {metric.label}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            </div>

            <FadeIn direction="left" delay={0.15}>
              <div className="relative mx-auto w-full max-w-xl">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                    scale: { duration: 0.3, ease: 'easeOut' },
                  }}
                  className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-slate-200 shadow-2xl shadow-slate-900/15"
                >
                  <motion.img
                    src="./hero.jpeg"
                    alt="Students sharing a laugh while learning together around a laptop"
                    fetchPriority="high"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
                    className="h-[360px] w-full object-cover object-center sm:h-[480px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/10" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                      Learn it. Try it. Share it.
                    </span>
                    <p className="mt-2 max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                      A great idea gets even better together.
                    </p>
                  </div>
                </motion.div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-lg sm:p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0078D4]">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Room to learn together</p>
                    <p className="mt-0.5 text-xs text-slate-500">For curious students across UWU</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. FEATURED HACKATHON SECTION (Dark Contrast) */}
      {featuredHackathon && (
        <section className="relative bg-[#061324] text-white py-16 sm:py-24 overflow-hidden border-y border-slate-800">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0078D4]/15 border border-[#50E6FF]/30 text-[#50E6FF] text-xs font-bold tracking-wider uppercase">
                      <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                      STUDENT HACKATHONS &amp; SQUAD SPRINT
                    </span>
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      {featuredHackathon?.edition || 'MS Club UWU'}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    Build Real Software. <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#50E6FF] via-cyan-200 to-white">
                      Grow With Your Squad.
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
                    Where Uva Wellassa students turn ambitious ideas into working software. Team up across faculties, build hands-on prototypes with free Azure cloud credits, and get feedback from experienced mentors.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold self-start md:self-auto">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {featuredHackathon?.isComingSoon || featuredHackathon?.status === 'Coming Soon'
                      ? 'Coming Soon — Pre-Announcement'
                      : featuredHackathon
                        ? (() => {
                            const cd = getHackathonCountdown(featuredHackathon);
                            if (cd.hasValidTarget && cd.isExpired) return 'Registration Closed';
                            if (cd.hasValidTarget && cd.days === 0) {
                              return `Registration Active — ${cd.hours}h ${cd.mins}m Left`;
                            }
                            const daysLeft = cd.hasValidTarget
                              ? cd.days
                              : featuredHackathon.daysRemaining || 14;
                            return `Registration Active — ${daysLeft} ${daysLeft === 1 ? 'Day' : 'Days'} Left`;
                          })()
                        : 'National Competitions Arena'}
                  </span>
                </div>
              </div>
            </FadeIn>

            <ScaleIn delay={0.1}>
              <div className="bg-[#071120] rounded-3xl border border-cyan-500/30 p-6 sm:p-10 shadow-[0_0_50px_rgba(0,120,212,0.2)] relative overflow-hidden">
                {/* Top highlight light beam */}
                <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#50E6FF] to-transparent opacity-80" />

                {/* Ambient atmospheric radial glows */}
                <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#0078D4]/20 blur-[80px]" />
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#50E6FF]/15 blur-[80px]" />

                {/* Subtle cyber grid backdrop */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

                {featuredHackathon ? (
                  featuredHackathon.isComingSoon || featuredHackathon.status === 'Coming Soon' ? (
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4 sm:py-6">
                      {/* Left Column (7 cols): Announcement Content */}
                      <div className="lg:col-span-7 space-y-5 text-left">
                        {/* Highlighted Pulsing Beacon Badge */}
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-[#0078D4]/15 border border-[#50E6FF]/40 text-[#50E6FF] backdrop-blur-md shadow-[0_0_20px_rgba(80,230,255,0.25)]">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                          </span>
                          <span className="tracking-widest uppercase">
                            {featuredHackathon.comingSoonBanner?.badge || 'COMING SOON • PRE-ANNOUNCEMENT'}
                          </span>
                        </div>

                        {/* Highlight Hero Title */}
                        <div className="space-y-2">
                          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#50E6FF] tracking-tight leading-tight">
                            {featuredHackathon.name}
                          </h3>
                          {featuredHackathon.theme && (
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-sm sm:text-base font-bold text-[#50E6FF] shadow-sm">
                              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                              <span>{featuredHackathon.theme}</span>
                            </div>
                          )}
                        </div>

                        {/* Clean Teaser Headline */}
                        <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed font-normal max-w-xl">
                          {featuredHackathon.comingSoonBanner?.headline ||
                            featuredHackathon.tagline ||
                            'Official challenge tracks, team registrations, and Azure cloud sandbox quotas will be revealed soon. Stay tuned!'}
                        </p>

                        {/* Minimal Metadata Spec Chip */}
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                          <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-xl">
                            <span className="text-cyan-400 font-semibold">{featuredHackathon.edition}</span>
                            <span className="text-slate-600">•</span>
                            <span>{featuredHackathon.venue || 'UWU Innovation Center'}</span>
                          </div>
                        </div>

                        {/* High-Impact Glowing CTA Button */}
                        <div className="pt-2">
                          <Link
                            to={`/hackathons/${featuredHackathon.id}`}
                            className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0078D4] to-[#00A4EF] hover:from-[#006cbd] hover:to-[#50E6FF] text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-xl shadow-[0_0_25px_rgba(0,120,212,0.45)] hover:shadow-[0_0_35px_rgba(80,230,255,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
                          >
                            <span>Explore Competition Details</span>
                            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Column (5 cols): THE VISUAL BANNER */}
                      <div className="lg:col-span-5">
                        <div className="relative group rounded-2xl overflow-hidden border border-cyan-500/40 shadow-[0_0_40px_rgba(0,120,212,0.35)] bg-slate-900 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] flex items-center justify-center">
                          <TechBanner
                            title={featuredHackathon.name}
                            category={featuredHackathon.theme || featuredHackathon.edition}
                            imageUrl={featuredHackathon.bannerImage}
                            type="hackathon"
                            size="lg"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 backdrop-blur-md border border-cyan-500/40 text-cyan-300 shadow-md">
                            PREVIEW
                          </div>
                          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent flex items-center justify-between text-[11px] font-mono text-slate-300 pointer-events-none">
                            <span className="text-white font-semibold truncate max-w-[65%]">{featuredHackathon.name}</span>
                            <span className="text-cyan-400 font-bold shrink-0">{featuredHackathon.edition}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-6">
                        <div>
                          <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-600/40 px-3 py-1 rounded-lg mb-2">
                            {featuredHackathon.edition}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                            {featuredHackathon.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                            <strong className="text-cyan-300">Theme:</strong> {featuredHackathon.theme}. {featuredHackathon.tagline}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                              Timeline
                            </div>
                            <div className="font-bold text-white mt-1 truncate">{featuredHackathon.timelineRange}</div>
                          </div>

                          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                              Venue
                            </div>
                            <div className="font-bold text-white mt-1 truncate">{featuredHackathon.venue}</div>
                          </div>

                          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                              <Users className="w-3.5 h-3.5 text-cyan-400" />
                              Team Size
                            </div>
                            <div className="font-bold text-white mt-1">
                              {featuredHackathon.teamSizeMin}–{featuredHackathon.teamSizeMax} Members
                            </div>
                          </div>

                          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                            {featuredHackathon.hidePrizePool ? (
                              <>
                                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                                  Format
                                </div>
                                <div className="font-bold text-cyan-300 mt-1 truncate">
                                  Competitive Sprint
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                                  Grand Prize
                                </div>
                                <div className="font-bold text-amber-300 mt-1 truncate">
                                  {featuredHackathon.grandPrize || featuredHackathon.totalPool || 'LKR 350,000'}
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3.5 pt-2">
                          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            <Link
                              to={`/hackathons/${featuredHackathon.id}`}
                              className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                            >
                              <span>View Hackathon Details</span>
                              <ArrowRight className="w-4 h-4 text-slate-950" />
                            </Link>
                          </motion.div>
                          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            <Link
                              to={`/hackathons/register?hackathon=${featuredHackathon.id}`}
                              className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-colors"
                            >
                              <Rocket className="w-4 h-4" />
                              <span>Register Team</span>
                            </Link>
                          </motion.div>
                          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            <Link
                              to="/hackathons"
                              className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800 text-slate-200 font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-700 transition-colors"
                            >
                              <span>View All Hackathons</span>
                            </Link>
                          </motion.div>
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-4">
                        <div className="bg-[#07101E] border border-cyan-500/40 rounded-2xl p-5 shadow-inner">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider">
                            <span>REGISTRATION CLOSES IN</span>
                            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                          </div>
                          <CountdownTimer
                            targetDate={featuredHackathon.registrationCloseDate}
                            fallbackCutoff={featuredHackathon.registrationCutoff}
                            initialDays={featuredHackathon.daysRemaining || 14}
                            initialHours={featuredHackathon.hoursRemaining || 10}
                            initialMins={featuredHackathon.minsRemaining || 30}
                            initialSecs={featuredHackathon.secsRemaining || 0}
                          />
                          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                            <span>Includes Azure Cloud Credits</span>
                            <span className="font-mono text-cyan-300 font-bold">
                              {featuredHackathon.azureCredits || '$3,000 USD Value'}
                            </span>
                          </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden relative border border-cyan-500/30 shadow-md aspect-[16/10] bg-slate-900">
                          <TechBanner
                            title={featuredHackathon.name}
                            category={featuredHackathon.theme || featuredHackathon.edition}
                            imageUrl={featuredHackathon.bannerImage}
                            type="hackathon"
                            size="md"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="relative z-10 py-8 px-4 text-center max-w-2xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-[#0078D4]/15 border border-[#50E6FF]/40 text-[#50E6FF] backdrop-blur-md shadow-[0_0_20px_rgba(80,230,255,0.25)]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                      </span>
                      <span className="tracking-widest uppercase">
                        UPCOMING SEASON PREVIEW
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#50E6FF] tracking-tight leading-tight">
                        UWU Student Hackathons
                      </h3>
                      <p className="text-base sm:text-lg font-bold text-[#50E6FF]">
                        Hands-On Student Development &amp; Cloud Innovation
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg mx-auto font-normal">
                      The Microsoft Club committee is crafting our next university hackathon. Gather 3 to 5 teammates from any faculty, get access to free Azure student sandboxes, and build software that makes a real impact.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono text-slate-300 max-w-lg mx-auto">
                      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex items-center justify-center gap-2">
                        <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>3–5 Member Teams</span>
                      </div>
                      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex items-center justify-center gap-2">
                        <Cloud className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Free Azure Credits</span>
                      </div>
                      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 flex items-center justify-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Awards &amp; Certificates</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        to="/hackathons"
                        className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0078D4] to-[#00A4EF] hover:from-[#006cbd] hover:to-[#50E6FF] text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-xl shadow-[0_0_25px_rgba(0,120,212,0.45)] hover:shadow-[0_0_35px_rgba(80,230,255,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
                      >
                        <span>View All Hackathons</span>
                        <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </ScaleIn>
          </div>
        </section>
      )}


      {/* 3. CLUB INTRODUCTION ("A Community Built for Curious Minds") */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-slate-200">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Ecosystem Showcase */}
            <div className="lg:col-span-6 relative">
              <FadeIn direction="right">
                <Float duration={7} distance={6}>
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-white group">
                    <img
                      src="./about.jpeg"
                      alt="MS Club UWU Community - Founded 2019"
                      className="w-full h-auto object-cover rounded-3xl transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </div>
                </Float>
              </FadeIn>
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-6 space-y-5">
              <FadeIn direction="left" delay={0.1}>
                <div className="text-xs font-extrabold text-[#0078D4] tracking-wider uppercase">
                  A LITTLE ABOUT US
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  A Community Built for Curious Minds.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  MS Club UWU is a student-driven technology community that inspires learning, innovation, collaboration, and professional growth.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Operating from the scenic hills of Badulla at Uva Wellassa University, we bridge the gap between academic theory and enterprise engineering. By partnering directly with Microsoft student networks, Microsoft MVPs, and global software leaders, we cultivate a rich ecosystem where students build real-world software, deploy cloud systems, and gain high-demand skills before graduating.
                </p>

                {/* Bullet Points */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1.0" />
                    <span className="text-xs sm:text-sm text-slate-700">
                      <strong className="text-slate-900">Inclusive to all disciplines:</strong> Computing, Engineering Technology, Science, and Management.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.2" />
                    <span className="text-xs sm:text-sm text-slate-700">
                      <strong className="text-slate-900">Hands-on Labs:</strong> Direct access to Azure credits, GitHub Enterprise tools, and Copilot studios.
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-0.2 text-xs sm:text-sm font-bold text-[#0078D4] hover:text-[#106EBE] transition-colors"
                  >
                    <span>Learn More About Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT'S HAPPENING NEXT? (Featured Workshop Card) */}
      {featuredEvent && (
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  WHAT'S NEXT
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Come build something with us.
                </h2>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.15}>
              {featuredEvent ? (
                <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:shadow-xl transition-shadow duration-300">
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0078D4]">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Up next · {featuredEvent.category}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                        {featuredEvent.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {featuredEvent.shortDescription}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                            Date &amp; Time
                          </span>
                          <strong className="text-slate-800 mt-0.5 block">{featuredEvent.date}</strong>
                          <span className="mt-1 block text-slate-500">{featuredEvent.time}</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                            Venue
                          </span>
                          <strong className="text-slate-800 mt-0.5 block">{featuredEvent.venue}</strong>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="text-[10px] text-slate-400 font-semibold block uppercase">Booking progress</span>
                          <strong className="text-slate-800 mt-0.5 block">
                            {featuredEvent.bookedSeats} / {featuredEvent.capacity} seats booked
                          </strong>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1.5">
                          <span>{Math.max(0, featuredEvent.capacity - featuredEvent.bookedSeats)} seats left</span>
                          <span className="text-[#0078D4] font-semibold">
                            {featuredEvent.capacity > 0
                              ? Math.round((featuredEvent.bookedSeats / featuredEvent.capacity) * 100)
                              : 0}% booked
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${featuredEvent.capacity > 0 ? Math.min(100, Math.round((featuredEvent.bookedSeats / featuredEvent.capacity) * 100)) : 0}%`,
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="bg-[#0078D4] h-full rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedEventForReg(featuredEvent)}
                        className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-xs transition-all"
                      >
                        <span>Save your spot</span>
                        <Rocket className="w-4 h-4 text-white" />
                      </motion.button>
                      <Link
                        to={`/events/${featuredEvent.slug || featuredEvent.id}`}
                        className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
                      >
                        <span>View Event Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative bg-slate-900 min-h-[300px]">
                    <TechBanner
                      title={featuredEvent.title}
                      category={featuredEvent.category}
                      imageUrl={featuredEvent.bannerImage || '/workshop-preview.png'}
                      size="lg"
                    />
                    <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 z-20">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>{featuredEvent.isHybrid ? 'Join on campus or online' : 'On campus'}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-xl mx-auto space-y-3.5 shadow-sm">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0078D4] text-[11px] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>UPCOMING WORKSHOPS • ADDED SOON</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    New Hands-On Events Added Soon
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Join free workshops, tech talks, bootcamps, and certification study jams hosted by industry experts and Microsoft Student Ambassadors. Official session registrations will open soon!
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0078D4] text-white font-bold text-xs hover:bg-[#106EBE] transition-colors shadow-xs"
                    >
                      <span>Browse Events Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* 5. GOOD THINGS ARE COMING UP (Grid) */}
      {otherUpcomingEvents.length > 0 && (
        <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-slate-200">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                    GOOD THINGS ARE COMING UP
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    Find your next favorite thing.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Workshops, conversations, and projects are better when you’re part of them.
                  </p>
                </div>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0078D4] hover:text-[#106EBE] self-start sm:self-auto"
                >
                  <span className="hover:underline underline-offset-2 decoration-1.5">View All Events</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherUpcomingEvents.map((evt) => (
                <StaggerItem key={evt.id}>
                  <HoverCard lift={6} className="h-full">
                    <div className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden group h-full">
                      <div className="h-44 overflow-hidden relative bg-slate-900">
                        <TechBanner
                          title={evt.title}
                          category={evt.category}
                          imageUrl={evt.bannerImage}
                          size="sm"
                        />
                      </div>

                      <div className="min-w-0 p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="mb-2 flex flex-col items-start gap-1.5">
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${evt.status === 'Filling Fast'
                                  ? 'bg-amber-50 text-amber-700'
                                  : evt.status === 'Open'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                            >
                              {evt.status}
                            </span>
                            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0078D4]">
                              <Calendar className="h-3.5 w-3.5 shrink-0" />
                              <span>{evt.date}</span>
                            </div>
                          </div>
                          <h3 className="min-w-0 font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug">
                            {evt.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                            {evt.shortDescription}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 text-xs xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
                          <span className="flex min-w-0 items-start gap-1 text-[11px] text-slate-400" title={evt.venue}>
                            <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                            <span className="break-words">{evt.venue}</span>
                          </span>
                          <Link
                            to={`/events/${evt.slug || evt.id}`}
                            className="inline-flex items-center gap-1 whitespace-nowrap font-bold text-[#0078D4] hover:text-[#106EBE]"
                          >
                            <span className="hover:underline underline-offset-4 decoration-1.5">View Details</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 6. WHAT WE DO / CLUB SERVICES ("More Than a Tech Club") */}
      <section className="py-16 sm:py-24 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                LEARN BY DOING, GROW TOGETHER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                More Than a Tech Club.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                We operate across six specialized tracks to nurture well-rounded software engineers, cloud architects, and technological innovators.
              </p>
            </div>
          </FadeIn>

          {/* 6 Cards Grid with Stagger & Hover */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Technical Workshops',
                desc: 'Turn curiosity into capability. Dive into hands-on workshops exploring cloud computing, modern web technologies, DevOps, AI, and emerging tools while building skills that matter in the real world.',
                icon: Code2,
                color: 'bg-blue-50 text-[#0078D4]',
              },
              {
                title: 'Hackathons & Competitions',
                desc: 'Think boldly. Build fearlessly. Compete passionately. Challenge yourself in exciting coding marathons and innovation competitions where creative ideas transform into real-world solutions.',
                icon: Trophy,
                color: 'bg-amber-50 text-amber-600',
              },
              {
                title: 'Knowledge Sharing',
                desc: 'Great ideas grow when shared. Connect with fellow tech enthusiasts, exchange insights, showcase your discoveries, and learn from a community that believes in growing together.',
                icon: MessageSquare,
                color: 'bg-cyan-50 text-cyan-600',
              },
              {
                title: 'Mentorship & Careers',
                desc: 'Your future deserves a strong foundation. Get guidance from experienced professionals, sharpen your interview skills, build an outstanding CV, and discover opportunities that take your career further.',
                icon: GraduationCap,
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                title: 'Microsoft Tech Learning',
                desc: 'Dedicated study paths for Microsoft Azure Fundamentals (AZ-900), AI Fundamentals (AI-900), and Power Platform certifications.',
                icon: Cloud,
                color: 'bg-purple-50 text-purple-600',
              },
              {
                title: 'Community Projects',
                desc: 'Code with purpose. Create with impact. Collaborate on meaningful open-source projects and innovative digital solutions that address real challenges across our university and wider community.',
                icon: Users,
                color: 'bg-sky-50 text-sky-600',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <HoverCard lift={6} className="h-full">
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-blue-200 shadow-xs hover:shadow-card transition-all space-y-3 h-full flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${pillar.color} transition-transform group-hover:scale-110`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-base font-bold text-slate-900">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. FEATURED ARTICLES ("Ideas, Insights & Innovation") */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-slate-200">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Ideas, Insights &amp; Innovation.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Thought leadership, technical guides, and stories published directly by UWU student developers and club researchers.
                </p>
              </div>
              <Link
                to="/articles"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0078D4] hover:text-[#106EBE] self-start sm:self-auto"
              >
                <span className="hover:underline underline-offset-4 decoration-1.5">View All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          {/* 3 Article Cards */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((art) => {
              const articleUrl = art.externalUrl || `https://medium.com/@msclubuwu/${art.slug}`;

              return (
                <StaggerItem key={art.id}>
                  <HoverCard lift={6} className="h-full">
                    <div
                      onClick={() => window.open(articleUrl, '_blank', 'noopener,noreferrer')}
                      className="flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 group hover:border-[#0078D4] hover:shadow-card-hover"
                    >
                      <div className="h-44 overflow-hidden relative bg-slate-900">
                        <TechBanner
                          title={art.title}
                          category={art.category}
                          imageUrl={art.coverImage}
                          size="sm"
                        />
                      </div>

                      <div className="min-w-0 flex-1 p-5 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="mb-2 text-[11px] font-medium text-slate-400">
                            {art.readTime} • {art.publishedAt}
                          </div>
                          <h3 className="flex min-h-[2.8rem] min-w-0 items-start gap-2 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0078D4]">
                            <span className="min-w-0 flex-1 break-words line-clamp-2">{art.title}</span>
                            <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#0078D4]" />
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-3">
                            {art.excerpt}
                          </p>
                        </div>

                        <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 pt-3 text-xs lg:flex-row lg:items-center lg:justify-between">
                          <div className="flex min-w-0 items-center gap-2">
                            <AvatarBadge
                              name={art.author.name}
                              avatarUrl={art.author.avatar}
                              size="xs"
                            />
                            <span className="min-w-0 truncate text-xs font-semibold text-slate-800">
                              {art.author.name}
                            </span>
                          </div>
                          <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                            <a
                              href={articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 whitespace-nowrap font-bold text-[#0078D4] hover:text-[#106EBE]"
                            >
                              <span className="hover:underline underline-offset-4 decoration-1.5">Read on Medium</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. GALLERY PREVIEW ("Moments That Make Us") */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#e9e9e9] py-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          <div className="absolute -left-40 -top-24 h-36 w-80 rounded-3xl border border-white/70 bg-white/40" />
          <div className="absolute -right-36 -top-28 h-40 w-96 rounded-3xl border border-white/70 bg-white/40" />
          <div className="absolute -left-48 top-[38%] h-48 w-80 rounded-3xl border border-white/70 bg-white/40" />
          <div className="absolute -right-48 top-[38%] h-48 w-80 rounded-3xl border border-white/70 bg-white/40" />
          <div className="absolute -bottom-28 left-[12%] h-36 w-80 rounded-3xl border border-white/70 bg-white/40" />
          <div className="absolute -bottom-24 right-[10%] h-32 w-96 rounded-3xl border border-white/70 bg-white/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-white/90 bg-[#fcfcfc] px-4 py-9 shadow-[0_18px_70px_rgba(15,23,42,0.07)] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <FadeIn direction="up">
              <div className="mx-auto max-w-2xl text-center">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 sm:text-xs">
                  MS Club UWU · Community archive
                </p>
                <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-black uppercase leading-[0.95] tracking-[-0.045em] text-slate-950">
                  The people behind
                  <br />
                  the projects.
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-slate-600 sm:text-sm">
                  A few snapshots of the people, projects, and small wins that make this community feel like ours.
                </p>
                <Link
                  to="/gallery"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#0078D4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0078D4]/30 sm:text-sm"
                >
                  Explore gallery
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>

            <div
              ref={galleryTrackRef}
              role="region"
              aria-label="Gallery photos. Scroll over the images to rotate through the collection."
              onPointerLeave={() => {
                wheelDeltaRef.current = 0;
              }}
              className="relative mx-auto mt-8 flex h-[140px] items-end justify-center gap-0 [perspective:1200px] sm:mt-10 sm:h-[160px] sm:gap-2 md:mt-12 md:h-[190px]"
            >
              {galleryPreview.map((_, position) => {
                const item = galleryPreview[
                  (position + galleryRotation) % galleryPreview.length
                ];
                const offsetFromCenter = position - Math.floor(galleryPreview.length / 2);
                const distanceFromCenter = Math.abs(offsetFromCenter);
                const isEdge = position === 0 || position === galleryPreview.length - 1;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    className={`shrink-0 ${isEdge ? 'hidden sm:block' : ''}`}
                    style={{ marginBottom: distanceFromCenter * 5 }}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      layout: { type: 'spring', stiffness: 280, damping: 28 },
                      opacity: { duration: 0.5, delay: position * 0.05 },
                      y: { duration: 0.5, delay: position * 0.05, ease: 'easeOut' },
                    }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -12, scale: 1.06, zIndex: 20 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      animate={{
                        rotateY: offsetFromCenter * -15,
                        rotateZ: offsetFromCenter * -1.25,
                        scale: 1 - distanceFromCenter * 0.035,
                      }}
                      onClick={() => setSelectedGalleryItem(item)}
                      aria-label={`Open photo: ${item.title}`}
                      className="group relative block h-[118px] w-[58px] overflow-hidden rounded-xl border border-white/80 bg-slate-200 text-left shadow-lg shadow-slate-900/15 outline-none focus-visible:ring-4 focus-visible:ring-[#0078D4]/50 sm:h-[140px] sm:w-[68px] md:h-[158px] md:w-[78px] lg:h-[190px] lg:w-[105px] xl:w-[120px]"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <img
                        src={item.imageUrl}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-1.5 pb-2 pt-8 text-left text-[9px] font-semibold leading-tight text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-[10px]">
                        {item.title}
                      </span>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. VALUE PROPOSITION ("Find Your People. Build Your Future") */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-slate-200">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                Find Your People. Build Your Future.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Joining MS Club UWU unlocks practical pathways from university student to industry-ready engineer.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Learn New Technologies',
                desc: 'Gain immediate exposure to enterprise tools: Microsoft Azure, GitHub Enterprise, TypeScript, Copilot APIs, and cloud-native databases.',
                icon: Cloud,
              },
              {
                title: 'Meet Like-Minded Students',
                desc: 'Form lasting friendships with ambitious builders across departments who share your drive to create impactful software.',
                icon: Users,
              },
              {
                title: 'Gain Practical Experience',
                desc: 'Move past lecture slides by configuring cloud virtual networks, managing production databases, and debugging live codebases.',
                icon: Code2,
              },
              {
                title: 'Build Real-World Projects',
                desc: 'Ship products that solve real campus problems and build portfolio pieces that stand out to tech recruiters globally.',
                icon: Sparkles,
              },
              {
                title: 'Participate in Competitions',
                desc: 'Get coached for national hackathons, the Microsoft Imagine Cup, and regional competitive programming showcases.',
                icon: Trophy,
              },
              {
                title: 'Develop Professional Skills',
                desc: 'Cultivate public speaking, technical writing, team leadership, and agile sprint delivery inside a supportive peer network.',
                icon: Compass,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <HoverCard lift={5} className="h-full">
                    <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:bg-white hover:shadow-card transition-all space-y-3 h-full">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-[#0078D4]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 10. CALL TO ACTION SECTION (Microsoft Branded Navy) */}
      <section className="py-20 bg-[#061324] text-white relative overflow-hidden">
        {/* Subtle animated gradient rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
          <FadeIn direction="up">
            {/* Microsoft 4-color dots */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-[#F25022]" />
              <span className="w-3 h-3 rounded-full bg-[#7FBA00]" />
              <span className="w-3 h-3 rounded-full bg-[#00A4EF]" />
              <span className="w-3 h-3 rounded-full bg-[#FFB900]" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Your Next Big Idea Starts Here.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed mt-3">
              Be part of a community that learns together, builds together, and creates the future together. Join UWU's premier tech chapter today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
              {PUBLIC_EVENTS_AND_HACKATHONS_ENABLED && (
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Explore Our Events</span>
                  </Link>
                </motion.div>
              )}
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-slate-700 transition-all"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            <div className="text-xs text-slate-400 pt-4">
              Open to every undergraduate at Uva Wellassa University.
            </div>
          </FadeIn>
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

      {/* Interactive Lightbox Modal */}
      {selectedGalleryItem && (
        <LightboxModal
          isOpen={!!selectedGalleryItem}
          item={selectedGalleryItem}
          items={galleryItems}
          onClose={() => setSelectedGalleryItem(null)}
          onSelectIndex={(idx) => setSelectedGalleryItem(galleryItems[idx])}
        />
      )}
    </div>
  );
};

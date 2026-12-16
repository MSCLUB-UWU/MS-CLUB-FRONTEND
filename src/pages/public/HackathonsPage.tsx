import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import {
  Trophy,
  Calendar,
  Users,
  Clock,
  ArrowRight,
  Search,
  CheckCircle2,
  Award,
  Cloud,
  Rocket,
  Flame,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  Variants,
  Transition,
} from 'framer-motion';
import { MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { TechBanner } from '../../components/common/TechVisual';
import { HACKATHONS_DATA, FEATURED_HACKATHON } from '../../data/hackathonsData';
import { HackathonItem } from '../../types';
import { apiGetHackathons } from '../../services/api';
import { getHackathonCountdown } from '../../utils/countdown';
import { FadeIn, AnimatedCounter } from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

type FilterCategory = 'All' | 'Registration Open' | 'Upcoming' | 'Completed';
type SortOption = 'featured' | 'prize' | 'date';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured First' },
  { value: 'prize', label: 'Highest Prize Pool' },
  { value: 'date', label: 'Sprint Dates (Soonest)' },
];

/* ---------- SpiritX Motion Primitives ---------- */

const pressSpring: Transition = { type: 'spring', stiffness: 400, damping: 17 };
const cardSpring: Transition = { type: 'spring', stiffness: 260, damping: 20 };
const tiltSpring = { stiffness: 260, damping: 20, mass: 0.6 };
const spatialTiltSpring = { stiffness: 220, damping: 22, mass: 0.7 };

const wordContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const wordItem: Variants = {
  hidden: { opacity: 0, y: 36, rotateX: -50 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: cardSpring },
};

const useCursorGlow = () => {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    nx.set(x / r.width);
    ny.set(y / r.height);
  };

  const onLeave = () => {
    mx.set(-400);
    my.set(-400);
    nx.set(0.5);
    ny.set(0.5);
  };

  return { mx, my, nx, ny, onMove, onLeave };
};

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  index?: number;
  glow?: string;
  spotlight?: string;
  onClick?: () => void;
  disableReveal?: boolean;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = 'bg-slate-200/90',
  innerClassName = 'bg-white',
  maxTilt = 5,
  index = 0,
  glow = 'rgba(0,120,212,0.95)',
  spotlight = 'rgba(0,120,212,0.10)',
  onClick,
  disableReveal = false,
}) => {
  const reduceMotion = useReducedMotion();
  const { mx, my, nx, ny, onMove, onLeave } = useCursorGlow();

  const sx = useSpring(nx, tiltSpring);
  const sy = useSpring(ny, tiltSpring);
  const rotateX = useTransform(sy, [0, 1], reduceMotion ? [0, 0] : [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], reduceMotion ? [0, 0] : [-maxTilt, maxTilt]);

  const borderBg = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;
  const innerBg = useMotionTemplate`radial-gradient(400px circle at ${mx}px ${my}px, ${spotlight}, transparent 65%)`;

  const inner = (
    <motion.div
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`group relative h-full rounded-3xl p-px will-change-transform transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-950/15 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: borderBg }}
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className={`relative h-full overflow-hidden rounded-[23px] ${innerClassName}`}>
        {children}
        <motion.div
          aria-hidden
          style={{ background: innerBg }}
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    </motion.div>
  );

  if (disableReveal) {
    return <div className="h-full">{inner}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...cardSpring, delay: (index % 3) * 0.07 }}
      className="h-full"
    >
      {inner}
    </motion.div>
  );
};

/* ---------- Scroll-Driven Morphing Hackathon Card ---------- */

interface MorphHackathonCardProps {
  h: HackathonItem;
  index: number;
  onNavigate: (id: string) => void;
  getStatusBadge: (status?: string) => React.ReactNode;
}

const MorphHackathonCard: React.FC<MorphHackathonCardProps> = ({
  h,
  index,
  onNavigate,
  getStatusBadge,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'start 42%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 24,
    mass: 0.65,
  });

  const col = index % 3;
  const startRotateY = col === 0 ? 14 : col === 2 ? -14 : 0;
  const startX = col === 0 ? -24 : col === 2 ? 24 : 0;

  const y = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [56, 0]);
  const x = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [startX, 0]);
  const scale = useTransform(smooth, [0, 1], reduceMotion ? [1, 1] : [0.88, 1]);
  const rotateX = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [22, 0]);
  const rotateY = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [startRotateY, 0]);
  const opacity = useTransform(smooth, [0, 0.35, 1], reduceMotion ? [1, 1, 1] : [0.15, 0.85, 1]);
  const morphRadius = useTransform(smooth, [0, 1], reduceMotion ? [24, 24] : [56, 24]);

  const isCompleted = h.status === 'Completed';
  const isOpen = h.status === 'Registration Open';

  return (
    <motion.div
      ref={cardRef}
      layout
      style={{
        y,
        x,
        scale,
        rotateX,
        rotateY,
        opacity,
        borderRadius: morphRadius,
        transformPerspective: 1200,
      }}
      className="h-full will-change-transform"
    >
      <InteractiveCard
        index={index}
        maxTilt={5}
        disableReveal
        onClick={() => onNavigate(h.id)}
      >
        {/* Multi-Color Microsoft Top Accent */}
        <div className="absolute top-0 inset-x-0 h-[3px] z-40 bg-gradient-to-r from-[#0078D4] via-[#50E6FF] to-[#7FBA00]" />

        <div className="flex flex-col justify-between h-full bg-white">
          {/* Top Banner / Image Area */}
          <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-900 shrink-0">
            {h.bannerImage ? (
              <img
                src={h.bannerImage}
                alt={h.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#061324] via-[#0B1E38] to-[#0A2D54] flex items-center justify-center p-6">
                <Trophy className="w-16 h-16 text-cyan-400/40" />
              </div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-20">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900/90 text-white backdrop-blur-xs border border-slate-700/80">
                {h.edition}
              </span>
              {getStatusBadge(h.status)}
            </div>

            {/* Bottom Banner Theme */}
            <div className="absolute bottom-3 left-3 right-3 text-white z-20">
              <div className="text-xs text-cyan-300 font-medium truncate">
                {h.theme}
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1426] group-hover:text-[#0078D4] transition-colors leading-snug">
                {h.name}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {h.tagline}
              </p>
            </div>

            {/* Metrics Pill Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-medium text-slate-400 block">
                  {h.hidePrizePool ? 'Format' : 'Prize Pool'}
                </span>
                <span className={`font-bold text-xs mt-0.5 block truncate ${h.hidePrizePool ? 'text-cyan-700' : 'text-amber-600'}`}>
                  {h.hidePrizePool ? 'Competitive Sprint' : h.totalPool}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-medium text-slate-400 block">Team Size</span>
                <span className="font-bold text-slate-700 text-xs mt-0.5 block truncate">
                  {h.teamSizeMin}–{h.teamSizeMax} Members
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-medium text-slate-400 block">Timeline</span>
                <span
                  className="font-bold text-slate-700 text-xs mt-0.5 block truncate"
                  title={h.timelineRange}
                >
                  {h.timelineRange.split('•')[0]}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[11px] font-medium text-slate-400 block">Location</span>
                <span
                  className="font-bold text-[#0078D4] text-xs mt-0.5 block truncate"
                  title={h.venue}
                >
                  {h.venue.split(',')[0]}
                </span>
              </div>
            </div>

            {/* Tracks Preview (Only shown when tracks exist and are enabled) */}
            {h.showTracks !== false && h.tracks && h.tracks.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-500 mb-1.5 flex items-center justify-between">
                  <span>Tracks &amp; Themes</span>
                  <span className="text-[#0078D4] font-medium">{h.tracks.length} tracks</span>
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
            )}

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
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} transition={pressSpring}>
                  <Link
                    to={`/hackathons/register?hackathon=${h.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
                  >
                    <span>Register</span>
                    <Rocket className="w-3 h-3" />
                  </Link>
                </motion.div>
              )}

              {isCompleted && (
                <span className="text-xs font-semibold text-amber-600 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span>Winners Announced</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </InteractiveCard>
    </motion.div>
  );
};

/* ---------- 3D Spatial Pillar Card (Why Compete) ---------- */

interface PillarItem {
  title: string;
  description: string;
  tag: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  tagColor: string;
}

const SpatialPillarCard: React.FC<{ item: PillarItem; index: number }> = ({ item, index }) => {
  const reduceMotion = useReducedMotion();
  const { mx, my, nx, ny, onMove, onLeave } = useCursorGlow();

  const sx = useSpring(nx, spatialTiltSpring);
  const sy = useSpring(ny, spatialTiltSpring);
  const rotateX = useTransform(sy, [0, 1], reduceMotion ? [0, 0] : [10, -10]);
  const rotateY = useTransform(sx, [0, 1], reduceMotion ? [0, 0] : [-10, 10]);

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(255,255,255,0.85), rgba(80,230,255,0.16) 40%, transparent 72%)`;
  const rimGlow = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(0,120,212,0.9), rgba(80,230,255,0.6) 45%, transparent 75%)`;

  const Icon = item.icon;

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 44, rotateX: 26, scale: 0.94 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 190, damping: 20, delay: index * 0.08 }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={reduceMotion ? undefined : { y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-slate-200 via-slate-200/80 to-blue-200/70 shadow-sm hover:shadow-[0_24px_48px_-12px_rgba(0,120,212,0.22)] transition-shadow duration-300 will-change-transform"
      >
        <motion.div
          aria-hidden
          style={{ background: rimGlow }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full rounded-[14.5px] bg-slate-50/90 group-hover:bg-white p-6 flex flex-col justify-between gap-4 transition-colors duration-300"
        >
          {/* Clipped foil glare */}
          <div className="pointer-events-none absolute inset-0 rounded-[14.5px] overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0078D4] via-[#50E6FF] to-[#7FBA00] opacity-70 group-hover:opacity-100 transition-opacity" />
            <motion.div
              style={{ background: glareBg }}
              className="absolute inset-0 opacity-0 group-hover:opacity-65 mix-blend-soft-light transition-opacity duration-300"
            />
          </div>

          <div style={{ transformStyle: 'preserve-3d' }} className="space-y-3.5">
            <div
              style={{ transform: reduceMotion ? undefined : 'translateZ(34px)' }}
              className={`w-11 h-11 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shadow-xs transition-transform duration-300`}
            >
              <Icon className="w-5 h-5" />
            </div>

            <div
              style={{ transform: reduceMotion ? undefined : 'translateZ(20px)' }}
              className="space-y-2 transition-transform duration-300"
            >
              <h3 className="font-extrabold text-base text-[#0B1426] group-hover:text-[#0078D4] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </div>

          <div
            style={{ transform: reduceMotion ? undefined : 'translateZ(26px)' }}
            className="pt-2 border-t border-slate-200/70 transition-transform duration-300"
          >
            <span className={`text-[11px] font-mono font-bold ${item.tagColor}`}>
              {item.tag}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- Display Helpers ---------- */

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

/* ---------- Main Page Component ---------- */

export const HackathonsPage: React.FC = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [hackathonsList, setHackathonsList] = useState<HackathonItem[]>(HACKATHONS_DATA);
  const [isLoadingHackathons, setIsLoadingHackathons] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement>(null);
  const sortTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let isMounted = true;

    apiGetHackathons()
      .then((data) => {
        if (!isMounted) return;
        if (data && data.length > 0) {
          setHackathonsList(data);
        } else {
          setHackathonsList([]);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Could not fetch hackathons from backend:', err);
        setHackathonsList([]);
      })
      .finally(() => {
        if (isMounted) setIsLoadingHackathons(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isSortMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !sortMenuRef.current?.contains(event.target)) {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isSortMenuOpen]);

  const featuredHackathon: HackathonItem | null = hackathonsList[0] || null;

  /* Lenis smooth inertia scroll (matching EventsPage) */
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  /* Global scroll progress bar */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  /* Hero cursor spotlight */
  const heroGlow = useCursorGlow();
  const heroX = useSpring(heroGlow.mx, { stiffness: 120, damping: 20 });
  const heroY = useSpring(heroGlow.my, { stiffness: 120, damping: 20 });
  const heroSpot = useMotionTemplate`radial-gradient(560px circle at ${heroX}px ${heroY}px, rgba(80,230,255,0.14), transparent 65%)`;

  /* Scroll-linked Featured Spotlight card */
  const spotlightRef = useRef<HTMLElement>(null);
  const { scrollYProgress: spotProgress } = useScroll({
    target: spotlightRef,
    offset: ['start end', 'start 0.35'],
  });
  const spotSmooth = useSpring(spotProgress, { stiffness: 150, damping: 26, mass: 0.6 });
  const spotScale = useTransform(spotSmooth, [0, 1], [0.96, 1]);
  const spotY = useTransform(spotSmooth, [0, 1], [32, 0]);
  const spotRotateX = useTransform(spotSmooth, [0, 1], [6, 0]);

  const spotCursor = useCursorGlow();
  const spotCursorGlow = useMotionTemplate`radial-gradient(460px circle at ${spotCursor.mx}px ${spotCursor.my}px, rgba(80,230,255,0.09), transparent 65%)`;

  /* Scroll-Driven Liquid Morph Arena for "All Hackathons & Challenges" */
  const catalogRef = useRef<HTMLElement>(null);
  const { scrollYProgress: catalogProgress } = useScroll({
    target: catalogRef,
    offset: ['start 92%', 'start 22%'],
  });
  const catalogSmooth = useSpring(catalogProgress, { stiffness: 140, damping: 24, mass: 0.6 });
  const arenaRadius = useTransform(catalogSmooth, [0, 1], reduceMotion ? [28, 28] : [76, 28]);
  const arenaScale = useTransform(catalogSmooth, [0, 1], reduceMotion ? [1, 1] : [0.94, 1]);
  const arenaGlowOpacity = useTransform(catalogSmooth, [0, 0.5, 1], [0.15, 0.9, 0.45]);

  // Filter and sort hackathons dynamically
  const filteredHackathons = useMemo(() => {
    let list = [...hackathonsList];

    if (filterCategory !== 'All') {
      list = list.filter((h) => h.status === filterCategory);
    }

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

    if (sortBy === 'prize') {
      list.sort((a, b) => {
        const getVal = (str: string) => {
          const num = parseInt(str.replace(/[^0-9]/g, ''), 10);
          return isNaN(num) ? 0 : num;
        };
        return getVal(b.totalPool) - getVal(a.totalPool);
      });
    } else if (sortBy === 'date') {
      list.sort((a, b) => {
        const aCd = getHackathonCountdown(a);
        const bCd = getHackathonCountdown(b);
        const aVal = aCd.totalSeconds > 0 ? aCd.totalSeconds : Number.MAX_SAFE_INTEGER;
        const bVal = bCd.totalSeconds > 0 ? bCd.totalSeconds : Number.MAX_SAFE_INTEGER;
        return aVal - bVal;
      });
    } else {
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [hackathonsList, filterCategory, searchQuery, sortBy]);

  const categories: { label: FilterCategory; count: number }[] = [
    { label: 'All', count: hackathonsList.length },
    {
      label: 'Registration Open',
      count: hackathonsList.filter((h) => h.status === 'Registration Open').length,
    },
    {
      label: 'Upcoming',
      count: hackathonsList.filter((h) => h.status === 'Upcoming').length,
    },
    {
      label: 'Completed',
      count: hackathonsList.filter((h) => h.status === 'Completed').length,
    },
  ];

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'Registration Open':
        return (
          <span className="inline-flex items-center gap-2 rounded-sm border-l-2 border-emerald-400 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Sign-ups are open</span>
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-semibold border border-blue-500/40 backdrop-blur-xs whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-cyan-300" />
            <span>Upcoming</span>
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/90 text-slate-200 text-xs font-semibold border border-slate-600/80 backdrop-blur-xs whitespace-nowrap">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Completed</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-cyan-400 text-xs font-semibold border border-blue-500/30 whitespace-nowrap">
            <span>Active</span>
          </span>
        );
    }
  };

  const pillars: PillarItem[] = [
    {
      title: 'Free Azure Cloud Sponsorship',
      description:
        'Every registered team receives Microsoft Azure student credits and cloud tools to build, test, and deploy functional prototypes.',
      tag: '100% Free For Students',
      icon: Cloud,
      iconBg: 'bg-blue-100',
      iconColor: 'text-[#0078D4]',
      tagColor: 'text-[#0078D4]',
    },
    {
      title: 'Guidance from Mentors',
      description:
        'Get practical support and architecture advice from Microsoft Student Ambassadors, university faculty, and industry software engineers.',
      tag: 'Hands-On Mentorship',
      icon: Users,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      tagColor: 'text-purple-600',
    },
    {
      title: 'Project Support & Incubation',
      description:
        'Top hackathon projects receive ongoing guidance to continue development through the UWU innovation community and local incubators.',
      tag: 'Project Growth',
      icon: Rocket,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      tagColor: 'text-amber-600',
    },
    {
      title: 'Recognized Certificates',
      description:
        'Official certificates of participation and achievement issued directly by Microsoft Club UWU for your LinkedIn and portfolio.',
      tag: 'Verified Digital Pass',
      icon: Award,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      tagColor: 'text-emerald-600',
    },
  ];

  const heroWordsA = ['University', 'Hackathons', '&'];
  const heroWordsB = ['Code', 'Sprints'];

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-clip">
      {/* Global Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0078D4] via-[#50E6FF] to-[#7FBA00] origin-left z-50"
      />

      {/* 1. HERO ARENA */}
      <section
        onMouseMove={heroGlow.onMove}
        onMouseLeave={heroGlow.onLeave}
        className="relative bg-[#061324] text-white pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-hidden border-b border-slate-800"
      >
        {/* Cursor-tracking spotlight */}
        <motion.div
          aria-hidden
          style={{ background: heroSpot }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Ambient floating glow orbs */}
        <motion.div
          animate={{ x: [0, 45, -15, 0], y: [0, 25, 30, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 left-1/4 w-[440px] h-[340px] rounded-full bg-[#0078D4]/25 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -40, 15, 0], y: [0, 20, -12, 0], scale: [1, 0.95, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-12 right-1/4 w-[380px] h-[300px] rounded-full bg-cyan-500/15 blur-3xl"
        />

        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #50E6FF 1px, transparent 0)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse at top, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at top, black 25%, transparent 75%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <FadeIn direction="down">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-700/50 text-cyan-400 text-xs font-semibold shadow-md backdrop-blur-md">
                <MicrosoftLogoQuad size={14} />
                <span>Microsoft Club UWU Hackathons</span>
              </div>
            </FadeIn>

            {/* Staggered 3D Spring Word Reveal */}
            <motion.h1
              variants={wordContainer}
              initial="hidden"
              animate="show"
              style={{ perspective: 900 }}
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]"
            >
              {heroWordsA.map((w) => (
                <motion.span key={w} variants={wordItem} className="inline-block origin-bottom mr-[0.25em]">
                  {w}
                </motion.span>
              ))}
              <br className="hidden sm:inline" />
              {heroWordsB.map((w) => (
                <motion.span key={w} variants={wordItem} className="inline-block origin-bottom mr-[0.25em]">
                  <motion.span
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    style={{ backgroundSize: '200% auto' }}
                    className="inline-block bg-gradient-to-r from-[#50E6FF] via-cyan-300 to-[#0078D4] bg-clip-text text-transparent"
                  >
                    {w}
                  </motion.span>
                </motion.span>
              ))}
            </motion.h1>

            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
                Organized by students at Uva Wellassa University. Form a team, build practical prototypes with Microsoft Azure cloud tools, and share what you create.
              </p>
            </FadeIn>

            {/* Practical Guidelines & Overview Bar */}
            <FadeIn direction="up" delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-2xl mx-auto text-center">
                <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-3.5 sm:p-4 rounded-2xl transition-colors">
                  <div className="text-xs font-medium text-slate-400">Eligibility</div>
                  <div className="text-base sm:text-lg font-bold text-amber-300 mt-0.5">
                    All Faculties
                  </div>
                </div>

                <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-3.5 sm:p-4 rounded-2xl transition-colors">
                  <div className="text-xs font-medium text-slate-400">Cloud Support</div>
                  <div className="text-base sm:text-lg font-bold text-emerald-300 mt-0.5">
                    Azure Provided
                  </div>
                </div>

                <div className="col-span-2 w-1/2 justify-self-center bg-slate-900/80 backdrop-blur-md border border-slate-800 p-3.5 sm:col-span-1 sm:w-full sm:justify-self-auto sm:p-4 rounded-2xl transition-colors">
                  <div className="text-xs font-medium text-slate-400">Event Format</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Team-Based
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. FEATURED HACKATHON SPOTLIGHT CARD (Scroll-linked + Shimmer Border) */}
      <section ref={spotlightRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <motion.div
          onMouseMove={spotCursor.onMove}
          onMouseLeave={spotCursor.onLeave}
          style={{
            scale: spotScale,
            y: spotY,
            rotateX: spotRotateX,
            transformPerspective: 1200,
          }}
          className="relative rounded-3xl p-[1.5px] overflow-hidden bg-cyan-500/40 shadow-2xl will-change-transform"
        >
          {/* Rotating Conic Shimmer Border */}
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              x: '-50%',
              y: '-50%',
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(80,230,255,0.95) 45deg, rgba(0,120,212,0.95) 95deg, transparent 160deg)',
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 w-[200%] aspect-square"
          />

          <div className="relative rounded-[24px] bg-[#071120] border border-cyan-500/30 p-8 sm:p-12 md:p-14 text-white overflow-hidden shadow-[0_0_50px_rgba(0,120,212,0.22)]">
            {/* Top highlight light beam */}
            <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#50E6FF] to-transparent opacity-80" />

            {/* Ambient atmospheric radial glows */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0078D4]/25 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#50E6FF]/15 blur-[90px]" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#0078D4]/15 blur-[100px]" />

            {/* Subtle cyber grid backdrop */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

            {/* Optional blurred banner backdrop */}
            {featuredHackathon?.bannerImage && (
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15 filter blur-lg scale-105"
                style={{ backgroundImage: `url(${featuredHackathon.bannerImage})` }}
              />
            )}

            {/* Top-right marquee ribbon */}
            <div className="absolute top-0 right-0 bg-gradient-to-r from-[#0078D4] to-[#005A9E] text-white text-[10px] sm:text-xs font-mono font-black uppercase px-5 py-1.5 rounded-bl-2xl tracking-wider flex items-center gap-1.5 shadow-md z-20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>FLAGSHIP UWU HACKATHON</span>
            </div>

            {featuredHackathon && featuredHackathon.name ? (
              featuredHackathon.isComingSoon || featuredHackathon.status === 'Coming Soon' ? (
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-4 sm:py-6">
                  {/* Left Column (7 cols): Highlighted Pre-Announcement Info */}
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

                    {/* Highlight Hero Title & Theme */}
                    <div className="space-y-2">
                      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#50E6FF] tracking-tight leading-tight">
                        {featuredHackathon.name}
                      </h2>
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
                        'Official challenge tracks, team registrations, and Azure cloud sandbox quotas will be revealed soon. Get your squad ready!'}
                    </p>

                    {/* Minimal Specs Chip */}
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400">
                      <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-xl">
                        <span className="text-cyan-400 font-semibold">{featuredHackathon.edition}</span>
                        <span className="text-slate-600">•</span>
                        <span>{featuredHackathon.venue || 'UWU Badulla Innovation Center'}</span>
                      </div>
                    </div>

                    {/* High-Impact Glowing CTA Button */}
                    <div className="pt-2">
                      <Link
                        to={`/hackathons/${featuredHackathon.id}`}
                        className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0078D4] to-[#00A4EF] hover:from-[#006cbd] hover:to-[#50E6FF] text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-xl shadow-[0_0_25px_rgba(0,120,212,0.45)] hover:shadow-[0_0_35px_rgba(80,230,255,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
                      >
                        <span>View Hackathon Details</span>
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
                      {/* Banner corner tag */}
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-950/80 backdrop-blur-md border border-cyan-500/40 text-cyan-300 shadow-md">
                        Upcoming Hackathon
                      </div>
                      {/* Banner subtle bottom gradient strip */}
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent flex items-center justify-between text-xs font-medium text-slate-300 pointer-events-none">
                        <span className="text-white font-semibold truncate max-w-[65%]">{featuredHackathon.name}</span>
                        <span className="text-cyan-400 font-bold shrink-0">{featuredHackathon.edition}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-3 sm:pt-2">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {getStatusBadge(featuredHackathon.status)}
                      <span className="text-xs font-semibold text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60">
                        {featuredHackathon.edition}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                      {featuredHackathon.name}: <br />
                      <span className="text-[#50E6FF]">{featuredHackathon.theme}</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                      {featuredHackathon.tagline}
                    </p>

                    {/* Quick specs */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 pt-1">
                      {!featuredHackathon.hidePrizePool && (
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-amber-400" />
                          <span>
                            Grand Prize: <strong className="text-amber-300">{featuredHackathon.grandPrize}</strong>
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-cyan-400" />
                        <span>
                          Team:{' '}
                          <strong className="text-white">
                            {featuredHackathon.teamSizeMin}–{featuredHackathon.teamSizeMax} Members
                          </strong>
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-emerald-400" />
                        <span>
                          Timeline: <strong className="text-white">{featuredHackathon.timelineRange}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={pressSpring}>
                        <Link
                          to={`/hackathons/${featuredHackathon.id}`}
                          className="group/btn inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#34d8f5] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/20 transition-colors"
                        >
                          <span>Explore Hackathon Details</span>
                          <ArrowRight className="w-4 h-4 text-slate-950 transition-transform group-hover/btn:translate-x-1" />
                        </Link>
                      </motion.div>

                      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={pressSpring}>
                        <Link
                          to={`/hackathons/register?hackathon=${featuredHackathon.id}`}
                          className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md shadow-blue-600/30 transition-colors"
                        >
                          <Rocket className="w-4 h-4" />
                          <span>Register Squad</span>
                        </Link>
                      </motion.div>
                    </div>
                  </div>

                  {/* Right Countdown Box */}
                  <div className="lg:col-span-5 bg-[#06101E]/95 backdrop-blur-md border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-inner">
                    <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                          Registration Cutoff
                        </span>
                        <div className="text-sm font-bold text-white mt-0.5 flex items-center gap-2">
                          <span>Registrations Active</span>
                          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-lg border border-cyan-800/80">
                        {(featuredHackathon.registrationCutoff || 'Mar 01, 2027').split('•')[0]}
                      </span>
                    </div>

                    <CountdownTimer
                      targetDate={featuredHackathon.registrationCloseDate}
                      fallbackCutoff={featuredHackathon.registrationCutoff}
                      initialDays={featuredHackathon.daysRemaining || 30}
                      initialHours={featuredHackathon.hoursRemaining || 12}
                      initialMins={featuredHackathon.minsRemaining || 0}
                      initialSecs={featuredHackathon.secsRemaining || 0}
                    />
                  </div>
                </div>
              )
            ) : (
              /* Hackathons Added Soon Card */
              <div className="relative z-10 py-10 px-4 text-center max-w-3xl mx-auto space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Upcoming Hackathon Season</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Upcoming Hackathon Season <br className="hidden sm:inline" />
                  <span className="text-[#50E6FF]">Coming Soon</span>
                </h2>
                <p className="text-base font-semibold text-slate-200">
                  Hands-on Software Sprint &amp; Cloud Innovation
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
                  Get your team ready! Microsoft Club of Uva Wellassa University is organizing our next flagship hackathon. Expect 12 hours of focused building, free Azure cloud sandboxes, direct mentor reviews, and awards for working prototypes.
                </p>

                

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#34d8f5] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg transition-transform"
                  >
                    <span>About MS Club UWU</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </Link>
                </div>
              </div>
            )}

            {/* Cursor spotlight overlay */}
            <motion.div
              aria-hidden
              style={{ background: spotCursorGlow }}
              className="pointer-events-none absolute inset-0 z-30"
            />
          </div>
        </motion.div>
      </section>

      {/* 3. SEARCH, FILTER & SCROLL-MORPH CATALOG DIRECTORY */}
      <section
        ref={catalogRef}
        id="all-hackathons"
        className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Scroll-Driven Liquid Morph Arena Wrapper */}
        <motion.div
          style={{
            borderRadius: arenaRadius,
            scale: arenaScale,
          }}
          className="relative p-5 sm:p-8 lg:p-10 bg-gradient-to-b from-white via-blue-50/35 to-white border border-slate-200/90 shadow-[0_24px_60px_-20px_rgba(11,20,38,0.08)] overflow-hidden will-change-transform"
        >
          {/* Morphing Top Rim Light */}
          <motion.div
            aria-hidden
            style={{ opacity: arenaGlowOpacity }}
            className="pointer-events-none absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#0078D4] to-transparent"
          />

          {/* Subtle Morphing Ambient Orb */}
          <motion.div
            aria-hidden
            animate={{
              borderRadius: [
                '42% 58% 65% 35% / 45% 35% 65% 55%',
                '58% 42% 35% 65% / 55% 65% 35% 45%',
                '42% 58% 65% 35% / 45% 35% 65% 55%',
              ],
              rotate: [0, 120, 360],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-32 -right-24 w-96 h-96 bg-gradient-to-br from-[#0078D4]/10 via-cyan-300/10 to-[#7FBA00]/10 blur-3xl"
          />

          <div className="relative z-10 space-y-8">
            {/* Section Header */}
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <SectionLabel text="Competition Catalog" marker="square" />
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426] tracking-tight">
                    All Hackathons &amp; Challenges
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Explore hackathons, challenge tracks, timeline details, and team registration.
                  </p>
                </div>

                {/* Sort Selector */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#0078D4]" />
                    <span>Sort by:</span>
                  </span>
                  <div
                    ref={sortMenuRef}
                    className="relative"
                    onBlur={(event) => {
                      const nextTarget = event.relatedTarget;
                      if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                        setIsSortMenuOpen(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' && isSortMenuOpen) {
                        event.preventDefault();
                        setIsSortMenuOpen(false);
                        sortTriggerRef.current?.focus();
                      }
                    }}
                  >
                    <button
                      ref={sortTriggerRef}
                      type="button"
                      aria-label={`Sort by: ${SORT_OPTIONS.find((option) => option.value === sortBy)?.label}`}
                      aria-expanded={isSortMenuOpen}
                      aria-controls="hackathon-sort-options"
                      onClick={() => setIsSortMenuOpen((open) => !open)}
                      className="flex min-w-[12rem] items-center justify-between gap-4 px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white text-slate-700 text-xs font-bold shadow-sm hover:border-slate-300 hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078D4]/25 focus-visible:border-[#0078D4] transition-all"
                    >
                      <span>{SORT_OPTIONS.find((option) => option.value === sortBy)?.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isSortMenuOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isSortMenuOpen && (
                      <div
                        id="hackathon-sort-options"
                        role="group"
                        aria-label="Sort options"
                        className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_16px_40px_-16px_rgba(11,20,38,0.28)] backdrop-blur-md"
                      >
                        {SORT_OPTIONS.map((option) => {
                          const isSelected = sortBy === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => {
                                setSortBy(option.value);
                                setIsSortMenuOpen(false);
                                sortTriggerRef.current?.focus();
                              }}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0078D4] ${
                                isSelected
                                  ? 'bg-[#0B1426] text-white'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              <span>{option.label}</span>
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-[#50E6FF]' : 'bg-transparent'}`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Search Bar & Category Filter Pills */}
            <FadeIn direction="up" delay={0.08}>
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Filter Pills with layoutId spring morph */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                    {categories.map((cat) => {
                      const isActive = filterCategory === cat.label;
                      return (
                        <motion.button
                          key={cat.label}
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.96 }}
                          transition={pressSpring}
                          onClick={() => setFilterCategory(cat.label)}
                          className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-colors shrink-0 flex items-center gap-2 ${
                            isActive
                              ? 'text-white'
                              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                          }`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="hackathon-filter-pill"
                              className="absolute inset-0 bg-[#0B1426] rounded-xl shadow-md shadow-slate-900/15"
                              transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                            />
                          )}
                          <span className="relative z-10">{cat.label}</span>
                          <span
                            className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                              isActive
                                ? 'bg-[#0078D4] text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {cat.count}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Search Input */}
                  <div className="relative min-w-[240px] md:w-72 group">
                    <Search className="w-4 h-4 text-slate-400 group-focus-within:text-[#0078D4] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tracks, tags, or name..."
                      className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4] transition-all"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Scroll-Morphing Hackathons Cards Grid + Dynamic Bento Filler */}
            <AnimatePresence mode="popLayout">
              {isLoadingHackathons ? (
                <motion.div
                  key="loading-state"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white p-12 text-center border border-slate-200 shadow-xs max-w-lg mx-auto"
                >
                  <div className="w-8 h-8 border-4 border-[#0078D4] border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-slate-500 font-medium mt-3">Loading hackathons...</p>
                </motion.div>
              ) : filteredHackathons.length === 0 ? (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.94, borderRadius: 48 }}
                  animate={{ opacity: 1, scale: 1, borderRadius: 24 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={cardSpring}
                  className="bg-white p-12 text-center border border-slate-200 shadow-xs max-w-lg mx-auto"
                >
                  <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-lg font-extrabold text-[#0B1426]">
                    {hackathonsList.length === 0
                      ? 'No hackathons or competitions currently published'
                      : 'No hackathons match your search'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {hackathonsList.length === 0
                      ? 'Stay tuned! Exciting university sprints and challenges will be announced here soon.'
                      : 'Try searching with different keywords or switch your filter category to "All".'}
                  </p>
                  {hackathonsList.length > 0 && (
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      transition={pressSpring}
                      onClick={() => {
                        setSearchQuery('');
                        setFilterCategory('All');
                      }}
                      className="mt-4 px-5 py-2 bg-[#0078D4] text-white rounded-xl text-xs font-bold shadow-sm"
                    >
                      Reset Filters
                    </motion.button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  layout
                  transition={{ layout: { type: 'spring', stiffness: 280, damping: 28 } }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
                >
                  {filteredHackathons.map((h, index) => (
                    <MorphHackathonCard
                      key={h.id}
                      h={h}
                      index={index}
                      onNavigate={(id) => navigate(`/hackathons/${id}`)}
                      getStatusBadge={getStatusBadge}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* 4. WHY COMPETE WITH MS CLUB UWU (3D Spatial Depth Pillars) */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-white border-y border-slate-200">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
              <SectionLabel text="The MS Club Experience" marker="green" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1426] tracking-tight">
                Why Compete in Our University Hackathons?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Designed to bridge academic research with world-class cloud engineering, venture capital pitching, and Microsoft community mentorship.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, idx) => (
              <SpatialPillarCard key={item.title} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. HALL OF FAME TEASER SECTION */}
      {hackathonsList.some((h) => h.status === 'Completed' || (h.winnerTeams && h.winnerTeams.length > 0)) && (
      <section className="py-16 sm:py-20 bg-[#061324] text-white relative overflow-hidden">
        {/* Ambient golden glow */}
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <FadeIn direction="left">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Past Winners &amp; Highlights</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Celebrating Student Innovation &amp; Project Success
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Every hackathon inspires creative engineering breakthroughs. Discover how past student teams designed practical solutions for agriculture and healthcare that progressed to real-world impact.
                  </p>

                  <div className="pt-2">
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      transition={pressSpring}
                      className="inline-block"
                    >
                      <Link
                        to="/hackathons"
                        className="group/hof inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-colors"
                      >
                        <span>Explore Past Champions</span>
                        <ArrowRight className="w-4 h-4 text-slate-950 transition-transform group-hover/hof:translate-x-1" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-6">
              <FadeIn direction="right">
                <InteractiveCard
                  className="bg-slate-800/90"
                  innerClassName="bg-[#0B172B]"
                  maxTilt={4}
                  glow="rgba(251,191,36,0.85)"
                  spotlight="rgba(251,191,36,0.08)"
                >
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <span className="text-xs text-cyan-300 font-bold uppercase flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Featured Past Winner
                      </span>
                      <span className="text-xs font-semibold text-amber-300 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-700">
                        Season 1 Winner
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xl font-extrabold text-white">Team AgroSense</h4>
                      <div className="text-xs text-cyan-400 font-medium mt-0.5">
                        Uva Wellassa University of Sri Lanka
                      </div>
                      <p className="text-xs text-slate-300 italic mt-2.5 leading-relaxed">
                        "IoT Telemetry &amp; Edge AI for Commercial Tea Blight Detection"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>LKR 150,000 + Surface Go Bundle</span>
                      </span>
                      <Link
                        to="/hackathons"
                        className="text-cyan-400 hover:text-cyan-300 underline font-bold text-xs"
                      >
                        Read Case Study →
                      </Link>
                    </div>
                  </div>
                </InteractiveCard>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};
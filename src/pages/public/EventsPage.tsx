import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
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
import { EVENTS_DATA, PAST_EVENTS } from '../../data/eventsData';
import { EventRegistrationModal } from '../../components/forms/EventRegistrationModal';
import { EventItem } from '../../types';
import { apiGetEvents } from '../../services/api';
import { TechBanner } from '../../components/common/TechVisual';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
} from '../../components/common/MotionWrapper';

/* ---------- Motion primitives ---------- */

const pressSpring: Transition = { type: 'spring', stiffness: 400, damping: 17 };
const cardSpring: Transition = { type: 'spring', stiffness: 260, damping: 20 };
const tiltSpring = { stiffness: 260, damping: 20, mass: 0.6 };
const archiveTiltSpring = { stiffness: 220, damping: 22, mass: 0.7 };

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
  disableReveal?: boolean;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = 'bg-slate-200/90',
  innerClassName = 'bg-white',
  maxTilt = 6,
  index = 0,
  glow = 'rgba(0,120,212,0.95)',
  spotlight = 'rgba(0,120,212,0.10)',
  disableReveal = false,
}) => {
  const reduceMotion = useReducedMotion();
  const { mx, my, nx, ny, onMove, onLeave } = useCursorGlow();

  const sx = useSpring(nx, tiltSpring);
  const sy = useSpring(ny, tiltSpring);
  const rotateX = useTransform(sy, [0, 1], reduceMotion ? [0, 0] : [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], reduceMotion ? [0, 0] : [-maxTilt, maxTilt]);

  const borderBg = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;
  const innerBg = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, ${spotlight}, transparent 65%)`;

  const cardInner = (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative h-full rounded-2xl p-px will-change-transform transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-950/10 ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: borderBg }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className={`relative h-full overflow-hidden rounded-[15px] ${innerClassName}`}>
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
    return <div className="h-full">{cardInner}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...cardSpring, delay: (index % 3) * 0.06 }}
      className="h-full"
    >
      {cardInner}
    </motion.div>
  );
};

/* ---------- 3D Spatial Depth Archive Card (Past Events) ---------- */

interface PastEventItem {
  title: string;
  date: string;
  attendees: string;
  description: string;
  linkType: string;
  slideLink: string;
}

interface Archive3DCardProps {
  item: PastEventItem;
  index: number;
}

const Archive3DCard: React.FC<Archive3DCardProps> = ({ item, index }) => {
  const reduceMotion = useReducedMotion();
  const { mx, my, nx, ny, onMove, onLeave } = useCursorGlow();

  const sx = useSpring(nx, archiveTiltSpring);
  const sy = useSpring(ny, archiveTiltSpring);

  // Deep 3D tilt angles
  const rotateX = useTransform(sy, [0, 1], reduceMotion ? [0, 0] : [11, -11]);
  const rotateY = useTransform(sx, [0, 1], reduceMotion ? [0, 0] : [-11, 11]);

  // Moving specular foil & rim light
  const glareBg = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, rgba(255,255,255,0.85), rgba(80,230,255,0.18) 38%, transparent 72%)`;
  const rimGlow = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(0,120,212,0.9), rgba(127,186,0,0.65) 45%, transparent 75%)`;

  // Subtle fan-out angle before locking cleanly into flat readable position
  const initialFanY = index === 0 ? -14 : index === 2 ? 14 : 0;

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : {
            opacity: 0,
            y: 55,
            rotateX: 30,
            rotateY: initialFanY,
            scale: 0.92,
          }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 175,
        damping: 20,
        mass: 0.85,
        delay: index * 0.12,
      }}
      style={{ perspective: 1200 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={reduceMotion ? undefined : { y: -10, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-slate-200 via-slate-200/80 to-blue-200/70 shadow-[0_14px_34px_-12px_rgba(11,20,38,0.10)] hover:shadow-[0_28px_55px_-14px_rgba(0,120,212,0.25)] transition-shadow duration-300 will-change-transform"
      >
        {/* Dynamic 3D Edge Rim Light */}
        <motion.div
          aria-hidden
          style={{ background: rimGlow }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Card Base Surface */}
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full rounded-[14.5px] bg-white p-6 flex flex-col justify-between gap-5"
        >
          {/* Clipped Background Grid & Specular Foil Glare */}
          <div className="pointer-events-none absolute inset-0 rounded-[14.5px] overflow-hidden">
            {/* Subtle top accent bar */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#7FBA00] via-[#0078D4] to-cyan-400 opacity-75 group-hover:opacity-100 transition-opacity" />

            {/* Subtle architectural dot matrix */}
            <div
              className="absolute inset-0 opacity-[0.22] group-hover:opacity-[0.38] transition-opacity duration-300"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)',
                backgroundSize: '18px 18px',
                maskImage: 'radial-gradient(circle at 85% 15%, black 10%, transparent 68%)',
                WebkitMaskImage: 'radial-gradient(circle at 85% 15%, black 10%, transparent 68%)',
              }}
            />

            {/* Specular Holographic Light Reflection */}
            <motion.div
              style={{ background: glareBg }}
              className="absolute inset-0 opacity-0 group-hover:opacity-70 mix-blend-soft-light transition-opacity duration-300"
            />
          </div>

          {/* 3D Layer 1: Floating Top Badges (Highest Z-Elevation) */}
          <div style={{ transformStyle: 'preserve-3d' }}>
            <div
              style={{ transform: reduceMotion ? undefined : 'translateZ(36px)' }}
              className="flex items-center justify-between gap-2 mb-3.5 transition-transform duration-300"
            >
              <span className="text-[10px] font-bold text-slate-600 bg-slate-100/95 border border-slate-200/90 px-2.5 py-1 rounded-full shadow-xs">
                {item.date}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full text-[10px] shadow-xs">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                {item.attendees}
              </span>
            </div>

            {/* 3D Layer 2: Crisp Title & Description (Mid Z-Elevation) */}
            <div
              style={{ transform: reduceMotion ? undefined : 'translateZ(20px)' }}
              className="transition-transform duration-300"
            >
              <h3 className="font-extrabold text-base text-[#0B1426] group-hover:text-[#0078D4] transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>

          {/* 3D Layer 3: Floating Bottom Action Bar */}
          <div
            style={{ transform: reduceMotion ? undefined : 'translateZ(28px)' }}
            className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold transition-transform duration-300"
          >
            <motion.span
              whileHover={{ x: 2 }}
              className="inline-flex items-center gap-1.5 text-[#0078D4] hover:text-[#106EBE] cursor-pointer"
            >
              <span className="p-1 rounded-md bg-blue-50 text-[#0078D4] group-hover:bg-[#0078D4] group-hover:text-white transition-colors">
                <LinkIcon label={item.linkType} />
              </span>
              <span className="group-hover:underline">{item.linkType}</span>
            </motion.span>

            <motion.span
              whileHover={{ x: -2 }}
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-[#0B1426] cursor-pointer transition-colors"
            >
              <LinkIcon label={item.slideLink} />
              <span>{item.slideLink}</span>
            </motion.span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- Display helpers ---------- */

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

const shortDate = (d?: string) => {
  if (!d) return 'TBA';
  return d.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/, (m) => WEEKDAYS[m] || m);
};

const getTimeLabel = (evt?: EventItem) => {
  if (!evt) return 'TBA';
  if (evt.category === 'Bootcamp Series' && evt.badgeText) return evt.badgeText;
  if (!evt.time) return 'TBA';
  const m = evt.time.match(/\d{1,2}:\d{2}\s?(AM|PM)/i);
  return m ? m[0] : evt.time.replace('Non-stop ', '');
};

const shortVenue = (v?: string) => {
  if (!v) return 'UWU Badulla';
  if (/discord/i.test(v)) return 'Virtual via Discord';
  return v.split(/\s+&\s+|\s*[,+•]\s*/)[0].replace(/^Software\s+/, '').trim();
};

const shortRole = (r?: string) => {
  if (!r) return 'Tech Lead';
  return r
    .replace('Microsoft Most Valuable Professional', 'Microsoft MVP')
    .replace(/\s*\(.*?\)/g, '')
    .split(/\s+[&@]\s+/)[0]
    .trim();
};

const isPreRegister = (evt: EventItem) => !!evt?.badgeText?.startsWith('Opens Soon');

const getVenueIcon = (venue?: string): React.ElementType => {
  const v = (venue || '').toLowerCase();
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

const getStatusBadgeStyle = (status: string) => {
  switch (status) {
    case 'Filling Fast':
      return 'bg-amber-500 text-white shadow-amber-500/30';
    case 'Upcoming':
      return 'bg-slate-800 text-slate-100 border border-slate-600/60';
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

/* ---------- Alternating Center-Spine Moving Timeline ---------- */

interface UpcomingAlternatingTimelineProps {
  events: EventItem[];
  onSelectReg: (evt: EventItem) => void;
}

const UpcomingAlternatingTimeline: React.FC<UpcomingAlternatingTimelineProps> = ({
  events,
  onSelectReg,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={timelineRef} className="relative">
      {/* Desktop Center Vertical Track Line */}
      <div
        aria-hidden
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] rounded-full bg-slate-200/90"
      />

      {/* Desktop Center Scroll-Linked Glowing Moving Line */}
      <motion.div
        aria-hidden
        style={{ scaleY: smoothLineProgress }}
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-[#0078D4] via-cyan-400 to-[#7FBA00] origin-top shadow-[0_0_14px_rgba(0,120,212,0.55)]"
      />

      {/* Mobile Left Vertical Track Line */}
      <div
        aria-hidden
        className="lg:hidden absolute left-[15px] top-4 bottom-4 w-[3px] rounded-full bg-slate-200/90"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: smoothLineProgress }}
        className="lg:hidden absolute left-[15px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-[#0078D4] via-cyan-400 to-[#7FBA00] origin-top"
      />

      <div className="space-y-10 lg:space-y-14">
        {events.map((evt, index) => {
          const isEven = index % 2 === 0;
          const badge = getMetaBadge(evt);
          const VenueIcon = getVenueIcon(evt.venue);
          const pill = isPreRegister(evt) ? 'Opens Soon' : evt.status;
          const leadInstructor = evt.instructors?.[0];

          return (
            <div
              key={evt.id}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-center pl-10 lg:pl-0"
            >
              {/* Mobile Timeline Dot */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="lg:hidden absolute left-[6px] top-7 z-20 w-5 h-5 rounded-full bg-white border-[3px] border-[#0078D4] shadow-sm flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0078D4]" />
              </motion.div>

              {/* EVENT CARD SLOT (Alternates Left on Even, Right on Odd) */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={cardSpring}
                className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-3'}`}
              >
                <InteractiveCard index={index} maxTilt={4} disableReveal>
                  {/* Figma Multi-Color Top Accent */}
                  <div className="absolute top-0 inset-x-0 h-[3px] z-40 bg-gradient-to-r from-[#0078D4] via-[#50E6FF] to-[#7FBA00]" />

                  <div className="flex flex-col h-full bg-white">
                    {/* Crisp Banner Image */}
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
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white text-slate-800 shadow-sm">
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

                    {/* Crisp Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                      <div>
                        <div className="text-[11px] text-[#0078D4] font-semibold flex items-center gap-1.5 mb-2">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {shortDate(evt.date)} · {getTimeLabel(evt)}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-base text-[#0B1426] group-hover:text-[#0078D4] transition-colors leading-snug">
                          {evt.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                          {evt.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-3.5 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-600 font-medium flex items-center gap-1 truncate max-w-[52%]">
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
                            whileTap={{ scale: 0.97 }}
                            transition={pressSpring}
                            onClick={() => onSelectReg(evt)}
                            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors shadow-sm hover:shadow-lg ${isPreRegister(evt)
                              ? 'bg-[#0B1426] hover:bg-slate-800 text-white hover:shadow-slate-900/25'
                              : 'bg-[#0078D4] hover:bg-[#106EBE] text-white hover:shadow-blue-500/30'
                              }`}
                          >
                            {isPreRegister(evt) ? 'Pre-Register Interest' : 'Register Now'}
                          </motion.button>

                          <motion.div
                            whileHover={{ rotate: 8, scale: 1.1 }}
                            whileTap={{ scale: 0.92 }}
                            transition={pressSpring}
                          >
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
                </InteractiveCard>
              </motion.div>

              {/* CENTER SPINE NODE + CONNECTOR ARMS (Desktop Only) */}
              <div className="hidden lg:flex lg:col-span-2 lg:order-2 items-center justify-center relative">
                {/* Horizontal Connector Arm pointing toward the card */}
                <div
                  aria-hidden
                  className={`absolute top-1/2 -translate-y-1/2 h-[2px] w-1/2 bg-gradient-to-r ${isEven
                    ? 'left-0 from-[#0078D4]/40 to-[#0078D4]'
                    : 'right-0 from-[#0078D4] to-[#0078D4]/40'
                    }`}
                />

                {/* Numbered Node Badge on the Center Moving Line */}
                <motion.div
                  initial={{ scale: 0.75, opacity: 0.6 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="relative z-20 w-11 h-11 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center border-4 border-white shadow-lg ring-2 ring-[#0078D4]/40"
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>
              </div>

              {/* OPPOSITE SIDE SESSION CONTEXT & TOPIC CALLOUT (Balances Left/Right Space) */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...cardSpring, delay: 0.08 }}
                className={`hidden lg:flex lg:col-span-5 flex-col justify-center ${isEven
                  ? 'lg:order-3 pl-8 text-left items-start'
                  : 'lg:order-1 pr-8 text-right items-end'
                  }`}
              >
                <div className="relative max-w-sm space-y-2.5 p-5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-sm">
                  <div
                    className={`flex items-center gap-2 ${isEven ? 'justify-start' : 'justify-end'
                      }`}
                  >
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#0078D4] border border-blue-100">
                      Session {String(index + 1).padStart(2, '0')} · {evt.category}
                    </span>
                  </div>

                  <div className="text-lg font-extrabold text-[#0B1426] leading-snug">
                    {evt.date}
                  </div>

                  <div className="text-xs font-semibold text-slate-500">
                    {evt.time} · {shortVenue(evt.venue)}
                  </div>

                  {leadInstructor && (
                    <div
                      className={`pt-2 border-t border-slate-100 text-xs text-slate-600 flex items-center gap-2 ${isEven ? 'justify-start' : 'justify-end'
                        }`}
                    >
                      <Users className="w-3.5 h-3.5 text-[#0078D4] shrink-0" />
                      <span>
                        Led by <strong className="text-slate-800">{leadInstructor.name}</strong> (
                        {shortRole(leadInstructor.role)})
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Page ---------- */

export const EventsPage: React.FC = () => {
  const [eventsList, setEventsList] = useState<EventItem[]>(EVENTS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openOnly, setOpenOnly] = useState(false);
  const [selectedEventForReg, setSelectedEventForReg] = useState<EventItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    apiGetEvents()
      .then((data) => {
        if (data && data.length > 0) {
          setEventsList(data);
        } else {
          setEventsList(EVENTS_DATA);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch events from backend:', err);
        setEventsList(EVENTS_DATA);
      });
  }, []);

  const reduceMotion = useReducedMotion();

  /* Lenis smooth inertia scroll */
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

  /* Page scroll progress */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  /* Hero cursor spotlight */
  const heroGlow = useCursorGlow();
  const heroX = useSpring(heroGlow.mx, { stiffness: 120, damping: 20 });
  const heroY = useSpring(heroGlow.my, { stiffness: 120, damping: 20 });
  const heroSpot = useMotionTemplate`radial-gradient(520px circle at ${heroX}px ${heroY}px, rgba(0,120,212,0.14), transparent 65%)`;

  /* Scroll-linked flagship card */
  const flagRef = useRef<HTMLElement>(null);
  const { scrollYProgress: flagProgress } = useScroll({
    target: flagRef,
    offset: ['start end', 'start 0.35'],
  });
  const flagSmooth = useSpring(flagProgress, { stiffness: 140, damping: 26, mass: 0.6 });
  const flagScale = useTransform(flagSmooth, [0, 1], [0.95, 1]);
  const flagY = useTransform(flagSmooth, [0, 1], [40, 0]);
  const flagRotateX = useTransform(flagSmooth, [0, 1], [8, 0]);
  const flagOpacity = useTransform(flagSmooth, [0, 0.6], [0.2, 1]);

  const flagGlow = useCursorGlow();
  const flagSpot = useMotionTemplate`radial-gradient(420px circle at ${flagGlow.mx}px ${flagGlow.my}px, rgba(80,230,255,0.08), transparent 65%)`;

  const categories = [
    { label: 'All Events', count: eventsList.length, key: 'All' },
    { label: 'Workshops', count: eventsList.filter((e) => e?.category === 'Workshop').length, key: 'Workshop' },
    { label: 'Tech Talks & Panels', count: eventsList.filter((e) => e?.category === 'Tech Talk & Panel').length, key: 'Tech Talk & Panel' },
    { label: 'Bootcamps', count: eventsList.filter((e) => e?.category === 'Bootcamp Series').length, key: 'Bootcamp Series' },
    { label: 'Certification Jams', count: eventsList.filter((e) => e?.category === 'Certification Jam').length, key: 'Certification Jam' },
    { label: 'Competitions', count: eventsList.filter((e) => e?.category === 'Competitions').length, key: 'Competitions' },
  ];

  const filteredEvents = eventsList.filter((evt) => {
    if (!evt) return false;
    const q = searchTerm.toLowerCase();
    const title = (evt.title || '').toLowerCase();
    const desc = (evt.shortDescription || '').toLowerCase();
    const cat = (evt.category || '').toLowerCase();
    const matchesSearch = title.includes(q) || desc.includes(q) || cat.includes(q);
    const matchesCat = selectedCategory === 'All' || evt.category === selectedCategory;
    const matchesOpen = !openOnly || evt.status === 'Open' || evt.status === 'Filling Fast';
    return matchesSearch && matchesCat && matchesOpen;
  });

  const flagshipEvent = eventsList.find((e) => e?.isFlagship) || eventsList[0] || null;
  const flagshipPct =
    flagshipEvent && (flagshipEvent.capacity || 0) > 0
      ? Math.floor(((flagshipEvent.bookedSeats || 0) / flagshipEvent.capacity) * 100)
      : 0;

  // Exclude flagship from grid on "All" so it doesn't duplicate the flagship card
  const gridEvents = filteredEvents.filter(
    (evt) => !(selectedCategory === 'All' && flagshipEvent && evt.id === flagshipEvent.id)
  );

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

  const heroWordsA = ['Level', 'Up', 'Your', 'Skills', 'With'];
  const heroWordsB = ['Tech', 'Experiences'];

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-clip">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00] origin-left z-50"
      />

      {/* 1. HERO */}
      <section
        onMouseMove={heroGlow.onMove}
        onMouseLeave={heroGlow.onLeave}
        className="relative pt-12 sm:pt-16 pb-12 bg-gradient-to-b from-blue-50/60 via-white to-[#FAFAFC] overflow-hidden"
      >
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)] sm:[mask-image:radial-gradient(650px_circle_at_center,white,transparent)]"
          )}
        />
        {/* Mouse-tracking spotlight */}
        <motion.div
          aria-hidden
          style={{ background: heroSpot }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Floating ambient orbs */}
        <motion.div
          animate={{ x: [0, 50, -10, 0], y: [0, 22, 36, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[320px] rounded-full bg-blue-400/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -44, 12, 0], y: [0, 26, -8, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-16 right-1/4 w-[380px] h-[300px] rounded-full bg-amber-200/30 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, -30, 0], y: [0, -20, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-32 left-1/2 w-[300px] h-[240px] rounded-full bg-cyan-300/15 blur-3xl"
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

          {/* Staggered spring word reveal */}
          <motion.h1
            variants={wordContainer}
            initial="hidden"
            animate="show"
            style={{ perspective: 800 }}
            className="max-w-4xl mx-auto text-3xl sm:text-5xl font-extrabold text-[#0B1426] tracking-tight leading-[1.15]"
          >
            {heroWordsA.map((w) => (
              <motion.span key={w} variants={wordItem} className="inline-block origin-bottom mr-[0.25em]">
                {w}
              </motion.span>
            ))}
            <motion.span variants={wordItem} className="inline-block origin-bottom mr-[0.25em]">
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% auto' }}
                className="inline-block bg-gradient-to-r from-[#0078D4] via-cyan-500 to-[#0078D4] bg-clip-text text-transparent"
              >
                Hands-On
              </motion.span>
            </motion.span>
            {heroWordsB.map((w) => (
              <motion.span key={w} variants={wordItem} className="inline-block origin-bottom mr-[0.25em]">
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <FadeIn direction="up" delay={0.35}>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Join free workshops, tech talks, bootcamps, and certification study jams hosted by industry experts and Microsoft Student Ambassadors. Open to all students — no login or account required.
            </p>
          </FadeIn>

          {/* Search */}
          <FadeIn direction="up" delay={0.45}>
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
                  <AnimatePresence>
                    {searchTerm && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        whileTap={{ scale: 0.92 }}
                        transition={pressSpring}
                        onClick={() => setSearchTerm('')}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                      >
                        Clear
                      </motion.button>
                    )}
                  </AnimatePresence>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    transition={pressSpring}
                    onClick={() => setOpenOnly((v) => !v)}
                    aria-pressed={openOnly}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${openOnly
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

          {/* Category tabs with spring layoutId pill */}
          <FadeIn direction="up" delay={0.55}>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <motion.button
                    key={cat.key}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={pressSpring}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`relative text-xs font-semibold px-4 py-2 rounded-full transition-colors ${isActive
                      ? 'text-white'
                      : 'text-slate-600 bg-white/80 backdrop-blur-sm border border-slate-200 hover:border-[#0078D4]/40 hover:text-[#0078D4]'
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="events-active-pill"
                        className="absolute inset-0 bg-[#0B1426] rounded-full shadow-lg shadow-slate-900/20"
                        transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.8 }}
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

      {/* 2. FLAGSHIP OR EVENTS ADDED SOON (scroll-linked scale / perspective + shimmer border) */}
      <section ref={flagRef} className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          onMouseMove={flagGlow.onMove}
          onMouseLeave={flagGlow.onLeave}
          style={{
            scale: flagScale,
            y: flagY,
            rotateX: flagRotateX,
            opacity: flagOpacity,
            transformPerspective: 1200,
          }}
          className="relative rounded-3xl p-px overflow-hidden bg-slate-800/80 shadow-2xl will-change-transform"
        >
          {/* Animated shimmer border */}
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{
              x: '-50%',
              y: '-50%',
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(80,230,255,0.95) 40deg, rgba(0,120,212,0.95) 90deg, transparent 150deg)',
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 w-[200%] aspect-square"
          />

          <div className="relative rounded-[23px] bg-[#0B1426] text-white overflow-hidden">
            {flagshipEvent ? (
              <div className="relative p-6 sm:p-10">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.32, 0.2] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0078D4] blur-3xl"
                />
                <motion.div
                  animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl"
                />

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1 rounded-full bg-blue-500/20 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                        <Sparkles className="w-3.5 h-3.5" />
                        Featured Workshop
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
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
                            {flagshipEvent.isHybrid ? 'Hybrid (In-Person & Online)' : 'In-Person Session'}
                          </div>
                        </div>
                      </div>
                      <div className="sm:col-span-2 flex items-start gap-2.5">
                        <Users className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-slate-100">Keynote Speakers &amp; Instructors</div>
                          <div className="text-xs text-slate-400">
                            {(flagshipEvent.instructors || [])
                              .map((i) => `${i.name} (${shortRole(i.role)})`)
                              .join(' & ') || 'Microsoft Student Ambassadors & Tech Leads'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Glass seat panel */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-2.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Live Seat Availability</span>
                        <span className="font-bold text-cyan-300">
                          <AnimatedCounter target={flagshipEvent.bookedSeats || 0} /> / {flagshipEvent.capacity} Seats Reserved ({flagshipPct}% full)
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
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        transition={pressSpring}
                        onClick={() => setSelectedEventForReg(flagshipEvent)}
                        className="group/btn px-6 py-3 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-glow-blue transition-colors flex items-center gap-2"
                      >
                        <span>Register for Free</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </motion.button>
                      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} transition={pressSpring}>
                        <Link
                          to={`/events/${flagshipEvent.slug || flagshipEvent.id}`}
                          className="inline-block px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-md text-slate-100 font-semibold text-sm border border-white/15 transition-colors"
                        >
                          View Agenda &amp; Details
                        </Link>
                      </motion.div>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 min-h-[280px] shadow-2xl"
                  >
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
                  </motion.div>
                </div>
              </div>
            ) : (
              /* Events Added Soon Card */
              <div className="relative p-8 sm:p-14 text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/20 text-cyan-300 border border-cyan-500/40">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Upcoming Events &amp; Workshops</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  New Hands-On Events <br className="hidden sm:inline" />
                  <span className="text-[#50E6FF]">Coming Soon</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
                  We are actively curating our next cohort of hands-on cloud masterclasses, AI engineer bootcamps, and Microsoft certification jams. Official session registrations will open here shortly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl mx-auto text-left pt-2 text-xs">
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-1">
                    <span className="text-xs uppercase font-bold text-cyan-400 block">HANDS-ON LABS</span>
                    <strong className="text-white text-sm block">100% Free Access</strong>
                    <span className="text-slate-400 text-[11px] block">Complimentary Azure cloud sandboxes provided.</span>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-1">
                    <span className="text-xs uppercase font-bold text-emerald-400 block">COMMUNITY NETWORK</span>
                    <strong className="text-white text-sm block">Industry MVPs</strong>
                    <span className="text-slate-400 text-[11px] block">Direct mentorship from certified engineers.</span>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-1">
                    <span className="text-xs uppercase font-bold text-amber-400 block">DIGITAL BADGES</span>
                    <strong className="text-white text-sm block">Verified Passes</strong>
                    <span className="text-slate-400 text-[11px] block">Certificates of completion for all attendees.</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                  >
                    <span>About MS Club UWU</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* 3. UPCOMING ALTERNATING TIMELINE WITH MOVING CENTER LINE */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <SectionLabel text="Calendar & Sessions" marker="square" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426]">
                Upcoming Scheduled Events
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Showing <AnimatedCounter target={gridEvents.length} className="font-bold text-slate-700" /> curated sessions
            </span>
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          {gridEvents.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={cardSpring}
              className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3"
            >
              <Calendar className="w-12 h-12 text-[#0078D4] mx-auto opacity-75" />
              <h3 className="text-lg sm:text-xl font-bold text-[#0B1426]">
                {eventsList.length === 0 ? 'Event Calendar In Preparation' : 'No matching events found'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {eventsList.length === 0
                  ? 'Our tech team and student ambassadors are currently finalizing the workshop schedule. New events will appear here once published.'
                  : 'Try searching with different keywords or switch your filter category to "All".'}
              </p>
              {eventsList.length > 0 && (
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
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedCategory}-${openOnly}-${searchTerm}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <UpcomingAlternatingTimeline
                events={gridEvents}
                onSelectReg={(evt) => setSelectedEventForReg(evt)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. PAST EVENTS (3D Spatial Depth Cards) */}
      {PAST_EVENTS && PAST_EVENTS.length > 0 && (
        <section className="py-14 bg-slate-100/70 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={pressSpring}
                  href="https://github.com/MSCLUB-UWU"
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0078D4]/50 text-xs font-bold text-[#0078D4] shadow-sm transition-colors self-start sm:self-auto"
                >
                  <span>Explore All Past Sessions</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </motion.a>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {PAST_EVENTS.map((item, index) => (
                <Archive3DCard key={item.title} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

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
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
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
                      transition={{ type: 'spring', stiffness: 300, damping: 34 }}
                      className={`border rounded-2xl bg-white overflow-hidden transition-colors ${isOpen
                        ? 'border-[#0078D4]/40 shadow-card-hover'
                        : 'border-slate-200 shadow-subtle hover:border-slate-300'
                        }`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className={`w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base transition-colors ${isOpen ? 'text-[#0078D4]' : 'text-[#0B1426] hover:text-[#0078D4]'
                          }`}
                      >
                        <span>{faq.q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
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
                            transition={{
                              height: { type: 'spring', stiffness: 300, damping: 34 },
                              opacity: { duration: 0.2 },
                            }}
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
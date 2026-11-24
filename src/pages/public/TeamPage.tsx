import React, { useRef, useState } from 'react';
import {
  Users,
  Award,
  GraduationCap,
  Sparkles,
  Github,
  Linkedin,
  ExternalLink,
  Mail,
  ArrowRight,
  Download,
  CheckCircle2,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TEAM_MEMBERS } from '../../data/teamData';
import { useNotification } from '../../context/NotificationContext';
import { AvatarBadge } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  AnimatedCounter,
  ScaleIn,
} from '../../components/common/MotionWrapper';

const ScrollRevealCard: React.FC<{
  children: React.ReactNode;
  index: number;
  columns: number;
  reduceMotion: boolean;
}> = ({ children, index, columns, reduceMotion }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const column = index % columns;
  const startX = column === 0 ? -24 : column === columns - 1 ? 24 : 0;
  const startRotateY = column === 0 ? -12 : column === columns - 1 ? 12 : 0;
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'start 42%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 24,
    mass: 0.65,
  });

  const y = useTransform(smoothProgress, [0, 1], reduceMotion ? [0, 0] : [54, 0]);
  const x = useTransform(smoothProgress, [0, 1], reduceMotion ? [0, 0] : [startX, 0]);
  const scale = useTransform(smoothProgress, [0, 1], reduceMotion ? [1, 1] : [0.92, 1]);
  const rotateX = useTransform(smoothProgress, [0, 1], reduceMotion ? [0, 0] : [18, 0]);
  const rotateY = useTransform(smoothProgress, [0, 1], reduceMotion ? [0, 0] : [startRotateY, 0]);
  const opacity = useTransform(
    smoothProgress,
    [0, 0.35, 1],
    reduceMotion ? [1, 1, 1] : [0.15, 0.85, 1],
  );
  const borderRadius = useTransform(smoothProgress, [0, 1], reduceMotion ? [24, 24] : [54, 24]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        y,
        x,
        scale,
        rotateX,
        rotateY,
        opacity,
        borderRadius,
        transformPerspective: 1200,
      }}
      className="h-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};

export const TeamPage: React.FC = () => {
  const { showToast } = useNotification();
  const [selectedFilter, setSelectedFilter] = useState('All Members');
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const filters = [
    'All Members',
    'Executive Board',
    'Technical & Cloud Leads',
    'Event Operations',
    'Creative & Media',
    'Advisory Board',
  ];

  const executiveTeam = TEAM_MEMBERS.filter((m) => m.category === 'Executive Leadership');
  const domainSpecialists = TEAM_MEMBERS.filter((m) => m.category === 'Domain Specialists');
  const advisoryCouncil = TEAM_MEMBERS.filter((m) => m.category === 'Faculty & Advisors');

  const filteredDomainSpecialists = domainSpecialists.filter((m) => {
    if (selectedFilter === 'All Members') return true;
    if (selectedFilter === 'Technical & Cloud Leads') {
      return (
        m.role.toLowerCase().includes('tech') ||
        m.role.toLowerCase().includes('cloud') ||
        m.role.toLowerCase().includes('devops') ||
        m.role.toLowerCase().includes('software') ||
        m.skills.some((s) => s.toLowerCase().includes('cloud') || s.toLowerCase().includes('azure'))
      );
    }
    if (selectedFilter === 'Event Operations') {
      return (
        m.role.toLowerCase().includes('operation') ||
        m.role.toLowerCase().includes('event') ||
        m.role.toLowerCase().includes('logistics') ||
        m.role.toLowerCase().includes('community')
      );
    }
    if (selectedFilter === 'Creative & Media') {
      return (
        m.role.toLowerCase().includes('design') ||
        m.role.toLowerCase().includes('media') ||
        m.role.toLowerCase().includes('content') ||
        m.role.toLowerCase().includes('creative')
      );
    }
    return true;
  });

  const showExecutive =
    selectedFilter === 'All Members' || selectedFilter === 'Executive Board';
  const showDomains =
    selectedFilter === 'All Members' ||
    selectedFilter === 'Technical & Cloud Leads' ||
    selectedFilter === 'Event Operations' ||
    selectedFilter === 'Creative & Media';
  const showAdvisory =
    selectedFilter === 'All Members' || selectedFilter === 'Advisory Board';

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO HEADER */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-br from-blue-50/60 via-white to-[#FAFAFC] py-12 sm:py-16">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, -16, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-purple-100/50 blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, -18, 0], y: [0, 14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn direction="up">
            <div className="max-w-4xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0078D4] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#0078D4]" />
                <span>LEADERSHIP DIRECTORY • ACADEMIC TERM 2026/2027</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                The Minds Behind{' '}
                <span className="text-[#0078D4]">MS Club UWU</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Meet the student innovators, technical leads, and executive board driving the Microsoft developer ecosystem forward at Uva Wellassa University.
              </p>
            </div>
          </FadeIn>

          {/* 4 Stat Cards */}
          <FadeIn direction="up" delay={0.15}>
            <StaggerContainer className="grid grid-cols-2 gap-4 pt-4 lg:grid-cols-4" staggerDelay={0.08}>
              {[
                {
                  icon: Users,
                  target: 24,
                  suffix: '+',
                  label: 'Active Officers & Leads',
                  color: 'bg-blue-50 text-[#0078D4]',
                },
                {
                  icon: Award,
                  target: 8,
                  label: 'Gold, Beta & Alpha MLSAs',
                  color: 'bg-emerald-50 text-emerald-600',
                },
                {
                  icon: GraduationCap,
                  target: 3,
                  label: 'Professors & MVPs',
                  color: 'bg-amber-50 text-amber-600',
                },
                {
                  icon: Sparkles,
                  target: 1800,
                  suffix: '+',
                  label: 'Undergrads Upskilled',
                  color: 'bg-purple-50 text-purple-600',
                },
              ].map(({ icon: Icon, target, suffix, label, color }) => (
                <StaggerItem key={label}>
                  <HoverCard lift={5} className="h-full">
                    <div className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-lg sm:p-5">
                      <motion.div
                        whileHover={reduceMotion ? undefined : { rotate: 8, scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${color}`}
                      >
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </motion.div>
                      <div className="min-w-0">
                        <div className="font-mono text-2xl font-extrabold text-slate-900">
                          <AnimatedCounter target={target} suffix={suffix} />
                        </div>
                        <div className="text-xs font-medium text-slate-500">{label}</div>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Filter Pills with Animated Pill */}
          <FadeIn direction="up" delay={0.25}>
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {filters.map((f) => {
                const isActive = selectedFilter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setSelectedFilter(f)}
                    className={`relative text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="team-filter-pill"
                        className="absolute inset-0 bg-slate-900 rounded-full shadow-xs -z-10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. EXECUTIVE LEADERSHIP */}
      {showExecutive && (
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  CORE BUREAU
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                  Executive Leadership
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                Four pillars powering university tech innovation
              </span>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {executiveTeam.map((member, index) => (
              <ScrollRevealCard key={member.id} index={index} columns={4} reduceMotion={!!reduceMotion}>
                <HoverCard lift={8} scale={1.015} className="h-full">
                  <div className="bg-white rounded-3xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between overflow-hidden group h-full">
                    <div className="relative h-56 bg-slate-100 overflow-hidden">
                      {member.avatar ? (
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#061324] to-[#0A2D54]">
                          <AvatarBadge name={member.name} role={member.role} size="xl" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 z-10">
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-300 border border-amber-400/40 backdrop-blur-xs flex items-center gap-1.5 shadow-sm">
                          <Award className="w-3 h-3 text-amber-400" />
                          {member.mlsaBadge}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-[#0078D4] transition-colors">
                          {member.name}
                        </h3>
                        <div className="text-xs font-semibold text-[#0078D4] mt-0.5">
                          {member.role}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {member.department} • {member.academicYear}
                        </div>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                          {member.bio}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {member.skills.slice(0, 2).map((s) => (
                            <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          {member.githubUrl && (
                            <a href={member.githubUrl} target="_blank" rel="noreferrer" className="hover:text-slate-900">
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {member.linkedinUrl && (
                            <a href={member.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-blue-600">
                              <Linkedin className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </ScrollRevealCard>
            ))}
          </div>
        </section>
      )}

     

      {/* 4. ADVISORY COUNCIL */}
      {showAdvisory && (
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                ACADEMIC &amp; INDUSTRY COUNCIL
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Faculty Mentors &amp; Industry Advisors
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Bridging academic research excellence at Uva Wellassa University with enterprise Microsoft engineering standards.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {advisoryCouncil.map((adv, index) => (
              <ScrollRevealCard key={adv.id} index={index} columns={3} reduceMotion={!!reduceMotion}>
                <HoverCard lift={7} scale={1.015} className="h-full">
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:border-blue-300 p-6 flex flex-col justify-between space-y-4 h-full">
                    <div className="space-y-4">
                      <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-[#061324] via-[#0B254A] to-[#061324] p-5 flex flex-col items-center justify-center text-center">
                        {adv.avatar ? (
                          <img
                            src={adv.avatar}
                            alt={adv.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <AvatarBadge name={adv.name} role={adv.role} size="xl" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                        <div className="relative z-10 mt-auto text-xs font-bold text-white">{adv.name}</div>
                        <div className="absolute top-3 left-3 z-10">
                          <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-white backdrop-blur-xs border border-white/10">
                            {adv.academicYear}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-bold text-lg text-slate-900">{adv.name}</h3>
                        <div className="text-xs text-[#0078D4] font-semibold mt-0.5">
                          {adv.role}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{adv.department}</div>
                        <p className="text-xs text-slate-600 mt-3 leading-relaxed">{adv.bio}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                      <span>{adv.skills[0]} • {adv.skills[1]}</span>
                      {adv.email && (
                        <a href={`mailto:${adv.email}`} className="text-[#0078D4] hover:underline">
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </HoverCard>
              </ScrollRevealCard>
            ))}
          </div>
        </section>
      )}

      
    </div>
  );
};

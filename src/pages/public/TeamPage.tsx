import React, { useState } from 'react';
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
import { motion } from 'framer-motion';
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

export const TeamPage: React.FC = () => {
  const { showToast } = useNotification();
  const [selectedFilter, setSelectedFilter] = useState('All Members');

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
      {/* 1. HERO HEADER */}
      <section className="pt-12 sm:pt-16 pb-12 border-b border-slate-200 bg-gradient-to-b from-blue-50/40 via-white to-[#FAFAFC]">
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">
                    <AnimatedCounter target={24} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">Active Officers &amp; Leads</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">
                    <AnimatedCounter target={8} />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">Gold, Beta &amp; Alpha MLSAs</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">
                    <AnimatedCounter target={3} />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">Professors &amp; MVPs</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono">
                    <AnimatedCounter target={1800} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 font-medium">Undergrads Upskilled</div>
                </div>
              </div>
            </div>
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

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {executiveTeam.map((member) => (
              <StaggerItem key={member.id}>
                <HoverCard lift={6} className="h-full">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {/* 3. DOMAIN SPECIALISTS & TRACK LEADS */}
      {showDomains && (
        <section className="py-14 bg-slate-100/70 border-t border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn direction="up">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                    ENGINEERING, LOGISTICS &amp; MEDIA
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                    Domain Leads &amp; Specialists
                  </h2>
                </div>
                <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                  Showing {filteredDomainSpecialists.length} active leads
                </span>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDomainSpecialists.map((member) => (
                <StaggerItem key={member.id}>
                  <HoverCard lift={5} className="h-full">
                    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between space-y-4 h-full">
                      <div className="flex items-start gap-4">
                        <AvatarBadge
                          name={member.name}
                          role={member.role}
                          avatarUrl={member.avatar}
                          size="lg"
                          className="shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-base text-slate-900 truncate">
                            {member.name}
                          </h4>
                          <span className="text-xs font-semibold text-[#0078D4] block truncate">
                            {member.role}
                          </span>
                          <span className="text-[11px] text-slate-400 block truncate mt-0.5">
                            {member.department}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {member.bio}
                      </p>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div className="flex flex-wrap gap-1">
                          {member.skills.slice(0, 2).map((s) => (
                            <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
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
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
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

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advisoryCouncil.map((adv) => (
              <StaggerItem key={adv.id}>
                <HoverCard lift={5} className="h-full">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {/* 5. INTAKE RECRUITMENT CALLOUT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <div className="bg-[#061324] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                EXECUTIVE RECRUITMENT • INTAKE 2026/2027
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Passionate about leading tech initiatives?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Applications for Junior Executive Leads, Technical Evangelists, and Community Managers open every semester. Build real-world leadership credentials backed by Microsoft ecosystems.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Azure Cloud Credits
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  MLSA Fast-Track Mentorship
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Leadership Certification
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Applications Open',
                    message: 'Junior executive lead application form dispatched.',
                  })
                }
                className="px-6 py-3.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Apply for Junior Lead</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <button
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Handbook Downloaded',
                    message: 'MS-Club-UWU-Leadership-Handbook.pdf',
                  })
                }
                className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Roles Handbook</span>
              </button>
            </div>
          </div>
        </ScaleIn>
      </section>
    </div>
  );
};

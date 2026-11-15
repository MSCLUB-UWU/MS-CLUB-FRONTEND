import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Sparkles,
  Trophy,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Cloud,
  Code2,
  HeartHandshake,
  ShieldCheck,
  Building,
  Target,
  Clock,
  Compass,
  Lightbulb,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  Float,
  AnimatedCounter,
} from '../../components/common/MotionWrapper';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="pt-10 sm:pt-16 pb-16 sm:pb-20 border-b border-slate-200 bg-gradient-to-b from-blue-50/40 via-white to-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn direction="down" delay={0.05}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>EST. 2019 • UVA WELLASSA UNIVERSITY</span>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                  Nurturing Builders, Thinkers, and{' '}
                  <span className="text-[#0078D4]">Future Tech Leaders</span>
                </h1>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Founded at the scenic campus of Uva Wellassa University in Badulla, MS Club UWU unites passionate student innovators to master enterprise Microsoft technologies, modern AI, and cloud architectures.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all"
                    >
                      <span>Explore Upcoming Events</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/team"
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-xs transition-all"
                    >
                      <Users className="w-4 h-4 text-slate-500" />
                      <span>Meet Executive Board</span>
                    </Link>
                  </motion.div>
                </div>
              </FadeIn>

              {/* 4 Stats with Animated Counters */}
              <FadeIn direction="up" delay={0.4}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-200">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#0078D4] font-mono">
                      <AnimatedCounter target={1200} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Students Upskilled
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-mono">
                      <AnimatedCounter target={45} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Tech Bootcamps
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 font-mono">
                      <AnimatedCounter target={12} suffix="x" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Hackathon Podiums
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 font-mono">
                      <AnimatedCounter target={28} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Industry Mentors
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Visual Composite */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#0078D4]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

              <Float duration={6} distance={7}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:shadow-3xl group">
                  <img
                    src="/about-hero-card.png"
                    alt="MS Club UWU - Official MLSA Chapter at UWU Computer Science Lab"
                    className="w-full h-auto object-cover rounded-3xl transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </Float>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GENESIS & HERITAGE */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story */}
            <div className="lg:col-span-6 space-y-5">
              <FadeIn direction="left">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  GENESIS &amp; HERITAGE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mt-1">
                  From a Small Study Group to a Nationally Recognized Tech Force
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  In late 2019, amidst the mist-covered hills of Badulla, five undergraduate students gathered in an empty lecture hall with a single whiteboard and a shared hunger for hands-on cloud computing. What began as weekly, self-guided Azure exploration rapidly gathered momentum across disciplines.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Recognizing the sheer drive of UWU students, Microsoft Learn Student Ambassadors (MLSAs) stepped in to formalize the group. Today, MS Club UWU is recognized across Sri Lanka as an incubator of resilient builders who fuse theory with enterprise-grade architectures.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We celebrate a holistic ethos: our members don't just write scripts—they build fault-tolerant production microservices, compete in national arenas, and mentor junior batches with uncompromising enthusiasm.
                </p>

                {/* Badges */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-[#0078D4] text-xs font-bold font-mono">CS</span>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold font-mono">IT</span>
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-bold font-mono">SE</span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold font-mono">+4</span>
                  <span className="text-xs text-slate-500 font-medium ml-2">
                    Undergraduates from 6+ STEM and Business disciplines
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* 3 Value Cards */}
            <div className="lg:col-span-6">
              <StaggerContainer className="space-y-4">
                <StaggerItem>
                  <HoverCard lift={4}>
                    <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 flex items-start gap-4 hover:bg-white hover:shadow-card transition-all">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0078D4] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          Interdisciplinary Synthesis
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          UWU’s unique cross-faculty synergy blends the analytical rigor of Applied Sciences, the practical focus of Technological Studies, and the strategic agility of Management Sciences into complete product teams.
                        </p>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>

                <StaggerItem>
                  <HoverCard lift={4}>
                    <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 flex items-start gap-4 hover:bg-white hover:shadow-card transition-all">
                      <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                        <Cloud className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          Enterprise Ecosystem Access
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Direct alignment with Microsoft Learn, Azure cloud credits, and Developer Tools gives UWU students access to the exact tools utilized by Fortune 500 engineering departments.
                        </p>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>

                <StaggerItem>
                  <HoverCard lift={4}>
                    <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 flex items-start gap-4 hover:bg-white hover:shadow-card transition-all">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <HeartHandshake className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          Community-Driven Pay-It-Forward
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Every senior team lead serves as a committed mentor to at least four junior cohorts, guaranteeing continuity, peer review, and continuous knowledge transfer.
                        </p>
                      </div>
                    </div>
                  </HoverCard>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISION, MISSION & VALUES */}
      <section className="py-16 sm:py-24 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                OUR GUIDING PRINCIPLES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                Vision, Mission &amp; Values
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Structured around accountability, innovation, and long-term societal relevance across Sri Lanka.
              </p>
            </div>
          </FadeIn>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Vision Card (Dark) */}
            <FadeIn direction="right">
              <HoverCard lift={6} className="h-full">
                <div className="bg-[#0B1426] text-white rounded-3xl p-8 border border-slate-700/80 shadow-xl flex flex-col justify-between relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#0078D4]" />
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 flex items-center justify-center">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                      OUR VISION
                    </div>
                    <h3 className="text-2xl font-extrabold text-white leading-snug">
                      Inspire and empower students into world-class innovators.
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      To be Sri Lanka's benchmark academic tech collective, producing engineers, founders, and scholars who design transformative computational systems that solve global dilemmas.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-800 text-xs font-semibold text-cyan-300 flex items-center gap-2">
                    <span>Global Outlook</span>
                    <span>→</span>
                    <span>Local Impact</span>
                  </div>
                </div>
              </HoverCard>
            </FadeIn>

            {/* Mission Card (Light) */}
            <FadeIn direction="left" delay={0.1}>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md flex flex-col justify-between relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#7FBA00]" />
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Target className="w-5 h-5" />
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-600">
                      OUR MISSION
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 leading-snug">
                      Build an inclusive ecosystem connecting students with enterprise technologies.
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      To bridge theoretical lecture hall curricula with high-demand cloud and AI capabilities through collaborative learning, real deployments, open-source creation, and industry masterclasses.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-2">
                    <span>Continuous Learning</span>
                    <span>→</span>
                    <span>Real Deployment</span>
                  </div>
                </div>
              </HoverCard>
            </FadeIn>
          </div>

          {/* 4 Value Pillars with Stagger */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2 h-full">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078D4] flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Inclusivity Across Disciplines</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Tech belongs to everyone. We welcome students from biosystems, logistics, physical sciences, and software fields with open arms.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2 h-full">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Hands-On Practical Rigor</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We prioritize building deployable artifacts over passive lectures. Every participant leaves our labs with verified code and architecture.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2 h-full">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Ethical &amp; Open Innovation</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We adhere strictly to responsible AI principles, privacy safeguarding, accessible software, and open community contributions.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={4} className="h-full">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2 h-full">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Community-First Mentorship</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Knowledge is magnified when shared. Peer code reviews and empathetic coaching form the foundational bedrock of all club operations.
                  </p>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. EVOLUTION / TIMELINE */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                EVOLUTION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                Our Journey Through Time
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Trace our trajectory from grassroots beginnings to becoming one of the most prolific student developer bodies in the island.
              </p>
            </div>
          </FadeIn>

          {/* Timeline steps */}
          <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-32 space-y-12">
            {[
              {
                year: '2019',
                badge: 'FOUNDATION',
                title: 'Azure Fundamentals Bootcamp',
                desc: 'Official formation of the Microsoft Student Chapter at Uva Wellassa University with 40 charter members.',
              },
              {
                year: '2021',
                badge: 'RESILIENCE',
                title: 'Virtual Cloud Series & Outreach',
                desc: 'Expanded island-wide despite lockdowns, conducting 18 remote webinars reaching 3,000+ university attendees across Sri Lanka.',
              },
              {
                year: '2023',
                badge: 'FLAGSHIP MILESTONE',
                title: 'INVENTRIX Hackathon Launch',
                desc: 'Inaugurated INVENTRIX, bringing 60+ university squads to Badulla alongside the launch of the UWU Student Innovation Cloud Hub.',
              },
              {
                year: '2024',
                badge: 'NATIONAL HONORS',
                title: 'Imagine Cup Finalists & AI Dev Days',
                desc: 'Two UWU project teams reached the Sri Lanka Imagine Cup finals, while our Azure OpenAI workshops trained 350+ engineers.',
              },
              {
                year: '2025/2026',
                badge: 'THE FRONTIER',
                title: 'Generative AI & Cloud-Native Systems',
                desc: 'Expanding into LLM orchestration, microservice architectures, and multi-university research competitions.',
              },
            ].map((item, idx) => (
              <FadeIn key={item.year} direction="up" delay={idx * 0.1}>
                <div className="relative pl-8 sm:pl-10">
                  {/* Year Marker on Left */}
                  <div className="hidden sm:block absolute -left-28 top-0 text-xl font-extrabold text-[#0078D4] font-mono">
                    {item.year}
                  </div>

                  {/* Dot */}
                  <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#0078D4]" />

                  <HoverCard lift={4}>
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 hover:bg-white hover:shadow-card transition-all">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="sm:hidden font-mono font-bold text-xs text-[#0078D4]">
                          {item.year} •
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-[#0078D4]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-slate-900 mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </HoverCard>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUR PILLARS OF CLUB EXCELLENCE */}
      <section className="py-16 sm:py-24 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                OPERATIONAL CORE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                Four Pillars of Club Excellence
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Structured tracks engineered to transform ambitious students into deployable industry engineers.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center mb-3">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Technical Mastery</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      In-depth labs on Azure, .NET 9, TypeScript, Copilot tooling, and distributed SQL/NoSQL architectures.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-[#0078D4]">
                    Certifications &amp; Labs →
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Hackathons &amp; Arenas</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Rapid product ideation and pressure-cooker engineering sprints including INVENTRIX and Imagine Cup prep.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-amber-600">
                    Competitive Edge →
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-3">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Open Source Culture</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Contributing code to public repositories, fostering GitHub best practices, CI/CD pipelines, and shared utilities.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-cyan-600">
                    Public Repositories →
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>

            <StaggerItem>
              <HoverCard lift={6} className="h-full">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                      <Building className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Corporate Readiness</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Resume critiques, technical mock interviews, behavioral coaching, and real-time networking with tech CTOs.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-emerald-600">
                    Industry Transition →
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-20 bg-[#061324] text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 space-y-6 relative z-10">
          <FadeIn direction="up">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
              BE A PART OF THE MOVEMENT
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Ready to Make an Impact with MS Club UWU?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mt-2">
              Whether you want to learn your very first line of code, architect resilient enterprise cloud software, or compete in global hackathons, your journey starts here in Badulla.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <span>Explore Upcoming Events</span>
                  <Calendar className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm border border-slate-700 transition-colors"
                >
                  <span>Meet Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

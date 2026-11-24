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
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  Float,
  AnimatedCounter,
} from '../../components/common/MotionWrapper';

export const AboutPage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-[#FAFAFC] py-12 sm:py-16 lg:py-20">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-200/45 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
          animate={{ x: [0, 16, 0], y: [0, -12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn direction="down" delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>A student community at Uva Wellassa University · Since 2019</span>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Curious about tech?
                  <br />
                  <span className="bg-gradient-to-r from-[#0078D4] via-sky-600 to-emerald-600 bg-clip-text text-transparent">
                    You belong here.
                  </span>
                </h1>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  We’re students at Uva Wellassa University learning by making things together. Join a workshop, bring an idea, ask your first question, or find a teammate—there’s room to start wherever you are.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0078D4] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:bg-[#106EBE] active:bg-[#005A9E]"
                    >
                      <span>Find your next event</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/team"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
                    >
                      <Users className="w-4 h-4 text-slate-500" />
                      <span>Meet the people</span>
                    </Link>
                  </motion.div>
                </div>
              </FadeIn>

              {/* 4 Stats with Animated Counters */}
              <FadeIn direction="up" delay={0.4}>
                <div className="grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-4 sm:gap-6">
                  <div className="rounded-2xl bg-white/65 p-3 sm:bg-transparent sm:p-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#0078D4] font-mono">
                      <AnimatedCounter target={1200} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Students reached
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/65 p-3 sm:bg-transparent sm:p-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-mono">
                      <AnimatedCounter target={45} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Tech sessions
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/65 p-3 sm:bg-transparent sm:p-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 font-mono">
                      <AnimatedCounter target={12} suffix="x" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Hackathon podium finishes
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/65 p-3 sm:bg-transparent sm:p-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 font-mono">
                      <AnimatedCounter target={28} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Industry mentors
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Visual Composite */}
            <div className="relative lg:col-span-5">
              <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-sky-200/70 via-white/50 to-emerald-100/80 blur-xl" />

              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative"
              >
                <Float duration={7} distance={5}>
                  <div className="group relative overflow-hidden rounded-[2rem] border border-white bg-slate-200 shadow-[0_28px_70px_rgba(15,23,42,0.18)]">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=90"
                      alt="University students learning and sharing ideas around a laptop"
                      fetchPriority="high"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-white/10" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                      <div className="rounded-2xl border border-white/30 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md">
                        <p className="text-xs font-bold text-slate-900 sm:text-sm">Learn it together.</p>
                        <p className="mt-0.5 text-[10px] text-slate-600 sm:text-xs">Build something that matters.</p>
                      </div>
                      <motion.div
                        aria-hidden="true"
                        animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/90 text-[#0078D4] shadow-lg backdrop-blur-md sm:flex"
                      >
                        <HeartHandshake className="h-6 w-6" />
                      </motion.div>
                    </div>
                  </div>
                </Float>
              </motion.div>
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
                  HOW IT STARTED
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mt-1">
                  A few curious students. A community that keeps growing.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  MS Club UWU began in 2019 with students who wanted to learn cloud computing by doing, not just reading about it. They met, experimented, shared what worked, and invited others to join.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Since then, the club has grown into a place where students from different faculties can learn side by side, get help from peers, and explore Microsoft technologies, AI, and cloud computing together.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  You don’t need to arrive with all the answers. Bring your curiosity, learn at your own pace, and when you’re ready, pass what you’ve learned on to someone else.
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
                          Different paths, shared projects
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Students from different faculties bring different strengths. Working together helps turn early ideas into more thoughtful projects.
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
                          Tools to learn by doing
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Explore Microsoft Learn, Azure, and developer tools through guided sessions and hands-on practice.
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
                          Help is part of the culture
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Members share notes, review each other’s work, and help newcomers find their footing as they learn.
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
                WHAT MATTERS TO US
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                What we believe in
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                The things we try to live out in our workshops, projects, and everyday conversations.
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
                      Help students grow into confident, thoughtful makers.
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      We want students to feel confident exploring new ideas, building useful technology, and sharing what they learn with others.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-800 text-xs font-semibold text-cyan-300 flex items-center gap-2">
                    <span>Think big</span>
                    <span>→</span>
                    <span>Start here</span>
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
                      Make it easier for every student to explore technology.
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      We create welcoming ways to learn together—from practical workshops and team projects to peer support and conversations with people in the industry.
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-slate-100 text-xs font-semibold text-emerald-700 flex items-center gap-2">
                    <span>Learn together</span>
                    <span>→</span>
                    <span>Make it real</span>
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
                  <h4 className="font-bold text-sm text-slate-900">There’s room for every discipline</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    You don’t have to study computing to join in. Curiosity and a willingness to learn are a great place to start.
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
                  <h4 className="font-bold text-sm text-slate-900">Learn by making</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Try the tools, build small projects, and learn from the little things that don’t work the first time.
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
                  <h4 className="font-bold text-sm text-slate-900">Build thoughtfully</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We talk about the impact of what we build and make space for responsible, accessible, and open ideas.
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
                  <h4 className="font-bold text-sm text-slate-900">We grow by helping each other</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Ask for help, share what you’ve learned, and cheer on the people working alongside you.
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
                OUR STORY
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                A few milestones along the way
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Every year brings new people, new ideas, and another reason to keep building together.
              </p>
            </div>
          </FadeIn>

          {/* Timeline steps */}
          <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-32 space-y-12">
            {[
              {
                year: '2019',
                badge: 'FIRST STEPS',
                title: 'Azure Fundamentals Bootcamp',
                desc: 'MS Club UWU officially formed at Uva Wellassa University, starting out with 40 charter members.',
              },
              {
                year: '2021',
                badge: 'STAYING CONNECTED',
                title: 'Virtual Cloud Series & Outreach',
                desc: 'When campus life moved online, we kept learning together with 18 remote webinars for 3,000+ university attendees across Sri Lanka.',
              },
              {
                year: '2023',
                badge: 'A BIGGER GATHERING',
                title: 'INVENTRIX Hackathon Launch',
                desc: 'INVENTRIX brought 60+ university teams to Badulla, alongside the launch of the UWU Student Innovation Cloud Hub.',
              },
              {
                year: '2024',
                badge: 'NATIONAL RECOGNITION',
                title: 'Imagine Cup Finalists & AI Dev Days',
                desc: 'Two UWU teams reached the Sri Lanka Imagine Cup finals, and our Azure OpenAI workshops welcomed 350+ engineers.',
              },
              {
                year: '2025/2026',
                badge: 'WHAT WE’RE EXPLORING',
                title: 'Generative AI & Cloud-Native Systems',
                desc: 'We’re exploring generative AI, cloud-native projects, and research challenges with students across universities.',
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
                WHAT WE DO TOGETHER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Explore, build, and grow together
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Try new things, meet people, and discover what you enjoy.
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
                    <h3 className="font-bold text-base text-slate-900">Learn the tools</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Explore cloud, software, and AI through guided workshops and small projects. Ask questions, try things out, and learn as a team.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-[#0078D4]">
                    Learn by building →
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
                    <h3 className="font-bold text-base text-slate-900">Take on a challenge</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Team up, share ideas, and see what you can make during events like INVENTRIX and Imagine Cup.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-amber-600">
                    Build something together →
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
                    <h3 className="font-bold text-base text-slate-900">Share what you make</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Explore open-source projects, practice using GitHub, and make your work easier for others to build on.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-cyan-600">
                    Make it open →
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
                    <h3 className="font-bold text-base text-slate-900">Feel ready for what’s next</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Get feedback on your resume, practice for interviews, and hear from people working in tech.
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-bold text-emerald-600">
                    Take your next step →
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
              COME AS YOU ARE
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Want to learn something new with us?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mt-2">
              Join a workshop, meet a teammate, or simply come see what we’re working on. We’d love to have you at the next MS Club UWU event.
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

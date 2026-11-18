import React, { useState } from 'react';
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
  Camera,
  Check,
  Laptop,
  Terminal,
  BrainCircuit,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { EVENTS_DATA } from '../../data/eventsData';
import { ARTICLES_DATA } from '../../data/articlesData';
import { GALLERY_DATA } from '../../data/galleryData';
import { FEATURED_HACKATHON } from '../../data/hackathonsData';
import { EventRegistrationModal } from '../../components/forms/EventRegistrationModal';
import { LightboxModal } from '../../components/gallery/LightboxModal';
import { TechBanner, AvatarBadge } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  Float,
  AnimatedCounter,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const HomePage: React.FC = () => {
  const [selectedEventForReg, setSelectedEventForReg] = useState<any | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<any | null>(null);

  const featuredEvent = EVENTS_DATA[0];
  const upcomingEvents = EVENTS_DATA.slice(1, 4);
  const featuredArticles = ARTICLES_DATA.slice(0, 3);
  const galleryPreview = GALLERY_DATA.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 sm:pt-16 pb-16 sm:pb-24 border-b border-slate-200/80 bg-gradient-to-b from-blue-50/40 via-white to-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badges */}
              <FadeIn direction="down" delay={0.05}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0078D4] text-xs font-semibold shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-[#0078D4] animate-pulse" />
                    <span className="font-bold">OFFICIAL MICROSOFT STUDENT CLUB UWU </span>
                  </div>
                </div>
              </FadeIn>

              {/* Main Headline */}
              <FadeIn direction="up" delay={0.1}>
                <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                  Empowering Students to <br className="hidden sm:inline" />
                  <span className="text-[#0078D4]">
                    Build What's Next.
                  </span>
                </h1>
              </FadeIn>

              {/* Subtitle */}
              <FadeIn direction="up" delay={0.2}>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Discover, learn, innovate, and grow with the Microsoft Student Club of Uva Wellassa University. Explore technology, connect with passionate minds, and turn your ideas into reality.
                </p>
              </FadeIn>

              {/* Action Buttons */}
              <FadeIn direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                      <span>Explore Events</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-6 py-3.5 rounded-xl border border-slate-300 shadow-xs hover:border-slate-400 transition-all"
                    >
                      <Users className="w-4 h-4 text-slate-500" />
                      <span>Discover Our Community</span>
                    </Link>
                  </motion.div>
                </div>
              </FadeIn>

              {/* Metrics Strip with Animated Counters */}
              <FadeIn direction="up" delay={0.4}>
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter target={1200} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Workshop Attendees
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter target={15} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Hackathon Awards
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
                      <AnimatedCounter target={40} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-0.5">
                      Certified Champions
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Visual Composite with Subtle Floating Animation */}
            <div className="lg:col-span-5 relative">
              {/* Subtle ambient lighting */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#0078D4]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

              <Float duration={6} distance={8}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:shadow-3xl group">
                  
<div className="relative group overflow-hidden rounded-3xl shadow-xl">

  <img
    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=85"
    alt="Technology students working together"
    className="w-full h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
  />

  {/* Bottom Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t
    from-black/85 via-black/20 to-transparent" />

  {/* Bottom Text */}
  <div className="absolute bottom-0 left-0 p-8 md:p-10">

    <span className="text-blue-300 text-sm font-bold uppercase tracking-[3px]">
      MS CLUB UWU
    </span>

    <h2 className="text-white text-3xl md:text-4xl font-extrabold mt-3">
      Building Tomorrow,
      <br />
      Together.
    </h2>

    <p className="text-white/80 text-sm md:text-base mt-3 max-w-md">
      Connecting curious minds, empowering innovation,
      and transforming ideas into technology.
    </p>

  </div>
</div>

                </div>
              </Float>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED HACKATHON SECTION (Dark Contrast) */}
      {/*
      <section className="relative bg-[#061324] text-white py-16 sm:py-24 overflow-hidden border-y border-slate-800">
        
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
          {/*<FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-wider uppercase">
                    <Trophy className="w-3.5 h-3.5" />
                    FLAGSHIP NATIONAL COMPETITION
                  </span>
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    Season 2026/2027
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Think Big. Build Bold. <br className="hidden sm:inline" />
                  <span className="text-[#50E6FF]">Hack Together.</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
                  Bring your ideas to life, collaborate with brilliant minds, and create innovative solutions through our hackathon experience.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold self-start md:self-auto">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Registration Open — 12 Days Left</span>
              </div>
            </div>
          </FadeIn> 

          
          
          <ScaleIn delay={0.1}>
            
            <div className="bg-[#0B172B] rounded-3xl border border-slate-700/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
                
                <div className="lg:col-span-7 space-y-6">
                  <div>
                  {/*
                    <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-950/60 border border-amber-600/40 px-3 py-1 rounded-lg mb-2">
                      {FEATURED_HACKATHON.name}
                    </span>
                  
                    
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Cloud &amp; AI National Hackathon
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      <strong className="text-cyan-300">Theme:</strong> Intelligent Solutions for Sustainable Impact &amp; Smart Agro-Tech. Develop high-impact prototypes utilizing Azure Cognitive Services, IoT Hubs, and Power Platform.
                    </p> 
                  </div>

                  
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        Timeline
                      </div>
                      <div className="font-bold text-white mt-1">Nov 28–30, 2026</div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        Venue
                      </div>
                      <div className="font-bold text-white mt-1">UWU Auditorium</div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                        <Users className="w-3.5 h-3.5 text-cyan-400" />
                        Team Size
                      </div>
                      <div className="font-bold text-white mt-1">3 - 5 Members</div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase font-semibold">
                        <Trophy className="w-3.5 h-3.5 text-amber-400" />
                        Grand Prize
                      </div>
                      <div className="font-bold text-amber-300 mt-1">LKR 350,000</div>
                    </div>
                  </div> 

                  
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      {/*
                      <Link
                        to={`/hackathons/${FEATURED_HACKATHON.id}`}
                        className="inline-flex items-center gap-2 bg-[#50E6FF] hover:bg-[#32d4f0] text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-transform"
                      >
                        {/*
                        <span>View Hackathon Details</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to={`/hackathons/register?hackathon=${FEATURED_HACKATHON.id}`}
                        className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-colors"
                      >
                        <Rocket className="w-4 h-4" />
                        <span>Register Squad</span>
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to="/hackathons"
                        className="inline-flex items-center gap-2 bg-transparent hover:bg-slate-800 text-slate-200 font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-700 transition-colors"
                      >
                        <span>All Competitions</span>
                      </Link>
                    </motion.div>
                  </div>
                </div> 

                
                
                <div className="lg:col-span-5 space-y-4">
                  {/*
                  <div className="bg-[#07101E] border border-cyan-500/40 rounded-2xl p-5 shadow-inner">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider">
                      <span>REGISTRATION CLOSES IN</span>
                      <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                    </div>
                    <CountdownTimer />
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                      <span>Includes Azure Cloud Credits</span>
                      <span className="font-mono text-cyan-300 font-bold">$5,000 USD Value</span>
                    </div>
                  </div>

                  
                  {/*
                  <div className="rounded-2xl overflow-hidden relative border border-slate-700/80 shadow-md">
                    
                    <img
                      src="/hackathon-preview.png"
                      alt="Organized by MS Club UWU with Industry Sponsors"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                </div>
              
              </div>
            </div>
          </ScaleIn>
        </div>
        
      </section>
      */}

      {/* 3. CLUB INTRODUCTION ("A Community Built for Curious Minds") */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Ecosystem Showcase */}
            <div className="lg:col-span-6 relative">
              <FadeIn direction="right">
                <Float duration={7} distance={6}>
                  <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-white group">
                    <img
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=85"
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
                  WHO WE ARE ?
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
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-0.2">
                What's Happening Next?
              </h2>
            </div>
          </FadeIn>

          {/* Master Workshop Box */}
          <FadeIn direction="up" delay={0.15}>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:shadow-xl transition-shadow duration-300">
              {/* Left Content */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {featuredEvent.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {featuredEvent.shortDescription}
                  </p>

                  {/* Details grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                        Date &amp; Time
                      </span>
                      <strong className="text-slate-800 mt-0.5 block">{featuredEvent.date}</strong>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                        Venue
                      </span>
                      <strong className="text-slate-800 mt-0.5 block">Lab 02 + MS Teams</strong>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                        Seat Capacity
                      </span>
                      <strong className="text-slate-800 mt-0.5 block">
                        {featuredEvent.bookedSeats} / {featuredEvent.capacity} Booked
                      </strong>
                    </div>
                  </div>

                  {/* Seat progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 font-medium mb-1.5">
                      <span>Seat availability</span>
                      
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '71%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="bg-[#0078D4] h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedEventForReg(featuredEvent)}
                    className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-xs transition-all"
                  >
                    <span>Register Now (Free)</span>
                    <Rocket className="w-4 h-4 text-white" />
                  </motion.button>
                  <Link
                    to={`/events/${featuredEvent.slug}`}
                    className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
                  >
                    <span>View Event Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Tech Visual Banner */}
              <div className="lg:col-span-5 relative bg-slate-900 min-h-[300px]">
                <TechBanner
                  title={featuredEvent.title}
                  category={featuredEvent.category}
                  imageUrl={featuredEvent.bannerImage || '/workshop-preview.png'}
                  size="lg"
                />
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 z-20">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span>Live Stream Available</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. UPCOMING EVENTS ("Experiences Worth Showing Up For") */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  UPCOMING SCHEDULE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Experiences Worth Showing Up For.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  From technical bootcamps to career panels, discover upcoming gatherings designed to expand your network and craft.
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

          {/* 3 Event Cards with Stagger and Hover Lift */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <StaggerItem key={evt.id}>
                <HoverCard lift={6} className="h-full">
                  <div className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden group h-full">
                    {/* Tech Banner Visual */}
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

                    {/* Body */}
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

      {/* 6. WHAT WE DO / CLUB SERVICES ("More Than a Tech Club") */}
      <section className="py-16 sm:py-24 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                Thousands of excellence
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
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  EDITORIAL DISPATCH
                </span>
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
                <span>View All Articles</span>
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
                      className="bg-white rounded-2xl border border-slate-200 hover:border-[#0078D4] shadow-xs hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden group h-full cursor-pointer"
                    >
                      <div className="h-44 overflow-hidden relative bg-slate-900">
                        <TechBanner
                          title={art.title}
                          category={art.category}
                          imageUrl={art.coverImage}
                          size="md"
                        />
                        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs">
                            {art.category}
                          </span>
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-800 backdrop-blur-xs flex items-center gap-1">
                            <span>Medium</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="text-[11px] text-slate-400 font-medium mb-1.5">
                            {art.readTime} • {art.publishedAt}
                          </div>
                          <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug flex items-start justify-between gap-2">
                            <span>{art.title}</span>
                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#0078D4] shrink-0 mt-0.5 transition-colors" />
                          </h3>
                          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <AvatarBadge
                              name={art.author.name}
                              avatarUrl={art.author.avatar}
                              size="xs"
                            />
                            <span className="text-xs font-semibold text-slate-800 truncate max-w-[120px]">
                              {art.author.name}
                            </span>
                          </div>
                          <div onClick={(e) => e.stopPropagation()}>
                            <a
                              href={articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold text-[#0078D4] hover:text-[#106EBE] inline-flex items-center gap-1"
                            >
                              <span>Read on Medium</span>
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
      <section className="py-16 sm:py-24 bg-[#FAFAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  CAMPUS LIFE IN ACTION
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Moments That Make Us.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  A glimpse into the energy, late-night debugging sessions, trophy stages, and camaraderie across our events.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0078D4] hover:text-[#106EBE] self-start sm:self-auto"
              >
                <span>View Our Gallery</span>
                <Camera className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          {/* Gallery Grid with Hover zoom */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryPreview.map((item) => (
              <StaggerItem key={item.id}>
                <motion.div
                  whileHover={{ scale: 1.025, y: -4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedGalleryItem(item)}
                  className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-xs h-56 bg-slate-900 border border-slate-800"
                >
                  <TechBanner
                    title={item.title}
                    category={item.category}
                    imageUrl={item.imageUrl}
                    size="md"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-between p-4 z-20 pointer-events-none group-hover:from-slate-950 transition-all duration-300">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-xs border border-white/10">
                        {item.badge || item.category}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[11px] text-slate-300 mt-0.5 block">
                        {item.location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. VALUE PROPOSITION ("Find Your People. Build Your Future") */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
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
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Explore Our Events</span>
                </Link>
              </motion.div>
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
              Open for all undergratuates in Uva Wellassa Uniersity.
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
          items={GALLERY_DATA}
          onClose={() => setSelectedGalleryItem(null)}
          onSelectIndex={(idx) => setSelectedGalleryItem(GALLERY_DATA[idx])}
        />
      )}
    </div>
  );
};

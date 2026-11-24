import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Shield,
  CheckCircle2,
  Laptop,
  GraduationCap,
  Award,
  Code2,
  Cloud,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Share2,
} from 'lucide-react';
import { EVENTS_DATA } from '../../data/eventsData';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner, AvatarBadge } from '../../components/common/TechVisual';
import { MicrosoftBanner } from '../../components/common/MicrosoftBanner';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const EventDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { showToast } = useNotification();

  const event = EVENTS_DATA.find((e) => e.slug === slug) || EVENTS_DATA[0];
  const relatedEvents = EVENTS_DATA.filter((e) => e.id !== event.id).slice(0, 3);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    regNo: '',
    faculty: 'Faculty of Applied Sciences (FAS)',
    year: '3rd Year',
    experience: 'Intermediate (Used OpenAI APIs / Python prompts)',
    github: '',
    agreed: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.regNo) {
      showToast({
        type: 'error',
        title: 'Missing Required Fields',
        message: 'Please fill in all student credential fields.',
      });
      return;
    }

    if (!formData.agreed) {
      showToast({
        type: 'warning',
        title: 'Accept Code of Conduct',
        message: 'Please agree to the MS Club UWU Code of Conduct.',
      });
      return;
    }

    setFormSubmitted(true);
    showToast({
      type: 'success',
      title: 'Registration Complete!',
      message: 'Your gate pass and hybrid stream link are confirmed.',
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC]">
      {/* 1. BREADCRUMBS & TOP BAR */}
      <FadeIn direction="down" distance={10} className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link to="/events" className="hover:text-slate-900">Events</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-slate-900 font-semibold truncate max-w-xs">{event.title}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Registration Live
            </span>
            <span>•</span>
            <span className="text-slate-500">Public Access (No Login)</span>
          </div>
        </div>
      </FadeIn>

      {/* 2. HERO BANNER (Dark Navy matching Figma) */}
      <section className="bg-[#0B1426] text-white pt-0 pb-12 sm:pb-16 border-b border-slate-800">
        <MicrosoftBanner />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <FadeIn direction="up" className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 border border-cyan-500/30">
                  {event.category}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Open To All Faculties..
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {event.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {event.shortDescription}
              </p>

              {/* Meta bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Date & Time</span>
                  <strong className="text-white mt-1 block">{event.date}</strong>
                  <span className="text-slate-400 text-[10px]">{event.time}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Venue & Mode</span>
                  <strong className="text-white mt-1 block">{event.venue}</strong>
                  <span className="text-cyan-400 text-[10px]">Hybrid via MS Teams</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Registration Cutoff</span>
                  <strong className="text-amber-300 mt-1 block">Thu, Nov 13, 2026</strong>
                  <span className="text-slate-400 text-[10px]">Strict closing at 11:59 PM</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Cost & Access</span>
                  <strong className="text-emerald-400 mt-1 block">100% Free Access</strong>
                  <span className="text-slate-400 text-[10px]">No student login needed</span>
                </div>
              </div>
            </FadeIn>

            {/* Right Seat gauge matching Figma */}
            <ScaleIn delay={0.15} className="lg:col-span-4 self-center">
              <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-300">SEATS FILLING FAST</span>
                  <span className="font-bold text-cyan-300">70% Filled</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '70%' }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="bg-[#0078D4] h-full rounded-full"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/80">
                  <span>{event.bookedSeats || 85} Registered</span>
                  <span className="text-amber-400 font-semibold">{event.capacity ? event.capacity - (event.bookedSeats || 85) : 35} Seats Left</span>
                </div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT: 2 COLUMNS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Details Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Overview */}
            <FadeIn direction="up">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Laptop className="w-5 h-5 text-[#0078D4]" />
                  <span>Overview & What You'll Build</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {event.fullDescription}
                </p>

                {/* Hardware & Entry Requirements */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Laptop className="w-4 h-4 text-[#0078D4]" />
                      <span>Hardware Requirements</span>
                    </h4>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>• Personal Laptop (Windows/macOS/Linux)</li>
                      <li>• Chromium browser (Edge / Chrome)</li>
                      <li>• Free GitHub Personal Account</li>
                    </ul>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      <span>Entry Requirements</span>
                    </h4>
                    <ul className="text-xs text-slate-600 space-y-1">
                      <li>• Valid UWU Student ID card at door</li>
                      <li>• Basic programming familiarity (JS/Py/C#)</li>
                      <li>• No Microsoft Azure account required</li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Curated Technical Schedule */}
            {event.agenda && event.agenda.length > 0 && (
              <FadeIn direction="up" delay={0.1}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#0078D4]" />
                      <span>Curated Technical Schedule</span>
                    </h2>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-50 text-[#0078D4] font-bold">
                      4 Intense Lab Hours
                    </span>
                  </div>

                  <StaggerContainer staggerDelay={0.08} className="space-y-4">
                    {event.agenda.map((item, idx) => (
                      <StaggerItem key={item.title}>
                        <div
                          className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-blue-50/40 transition-colors"
                        >
                          <div className="w-16 shrink-0 text-center">
                            <span className="text-xs font-bold font-mono text-[#0078D4] block">
                              {item.time.split(' ')[0]}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono block">
                              {item.duration}
                            </span>
                          </div>
                          <div className="flex-1 space-y-1">
                            <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
                            {item.tags && (
                              <div className="flex flex-wrap gap-1.5 pt-2">
                                {item.tags.map((t) => (
                                  <span
                                    key={t}
                                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeIn>
            )}

            {/* Keynote Instructors & Mentors */}
            {event.instructors && event.instructors.length > 0 && (
              <FadeIn direction="up" delay={0.15}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                  <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0078D4]" />
                    <span>Keynote Instructors & Mentors</span>
                  </h2>

                  <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {event.instructors.map((inst) => (
                      <StaggerItem key={inst.name}>
                        <HoverCard lift={4} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-3 h-full">
                          <div className="flex items-center gap-3">
                            <AvatarBadge
                              name={inst.name}
                              role={inst.role}
                              avatarUrl={inst.avatar}
                              size="lg"
                            />
                            <div>
                              <h4 className="font-bold text-sm text-slate-900">{inst.name}</h4>
                              <span className="text-[11px] text-[#0078D4] font-medium block leading-tight">
                                {inst.role}
                              </span>
                            </div>
                          </div>
                          {inst.bio && (
                            <p className="text-xs text-slate-600 leading-relaxed">{inst.bio}</p>
                          )}
                          {inst.handle && (
                            <span className="text-[11px] font-mono text-slate-500 font-semibold">
                              {inst.handle}
                            </span>
                          )}
                        </HoverCard>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeIn>
            )}

            {/* Workshop Perks & Deliverables */}
            <FadeIn direction="up" delay={0.2}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>Workshop Perks & Deliverables</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <HoverCard lift={4} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078D4] flex items-center justify-center">
                      <Cloud className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">$100 Azure Sandbox Pass</h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Complimentary 30-day student sandbox tenant access with active OpenAI quotas.
                    </p>
                  </HoverCard>

                  <HoverCard lift={4} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">MS Learn Certificate</h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Digital verified certificate signed by MS Club UWU to boost your LinkedIn.
                    </p>
                  </HoverCard>

                  <HoverCard lift={4} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">Lab Code Starter Repos</h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Production boilerplate with DevContainers, Semantic Kernel configurations, and scripts.
                    </p>
                  </HoverCard>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Sticky Registration Form */}
          <div className="lg:col-span-5 sticky top-24">
            <ScaleIn delay={0.2} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl space-y-5">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.div
                    key="registration-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0078D4] font-mono">
                          FAST-TRACK FORM
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                          Secure Your Workshop Seat
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        No Login Required
                      </span>
                    </div>

                    <div className="text-xs text-slate-500">
                      Takes less than 30 seconds. Your instant QR admittance ticket will be generated upon completion.
                    </div>

                    <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-slate-500 font-medium">Remaining Seats:</span>
                      <span className="font-mono font-bold text-emerald-600">
                        {event.capacity - event.bookedSeats} / {event.capacity}
                      </span>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Student Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Kasun Mihiranga"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                          <span>UWU University Email *</span>
                          <span className="text-[10px] text-emerald-600 font-medium">@std.uwu.ac.lk preferred</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="student@std.uwu.ac.lk"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Student Enrolment No. *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.regNo}
                          onChange={(e) => setFormData({ ...formData, regNo: e.target.value })}
                          placeholder="e.g. UWU/CST/21/045"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Faculty / Department *
                        </label>
                        <select
                          value={formData.faculty}
                          onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        >
                          <option>Faculty of Applied Sciences (FAS)</option>
                          <option>Faculty of Technological Studies (FTS)</option>
                          <option>Faculty of Management Studies (FMS)</option>
                          <option>Faculty of Agriculture & Animal Science</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Academic Year *
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((yr) => (
                            <motion.button
                              key={yr}
                              type="button"
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setFormData({ ...formData, year: yr })}
                              className={`text-[11px] py-1.5 rounded-lg font-medium border text-center transition-all ${
                                formData.year === yr
                                  ? 'bg-[#0078D4] text-white border-[#0078D4]'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {yr.split(' ')[0]}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Prior AI / Cloud Experience Level *
                        </label>
                        <select
                          value={formData.experience}
                          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        >
                          <option>Beginner (Curious to explore)</option>
                          <option>Intermediate (Used OpenAI APIs / Python prompts)</option>
                          <option>Advanced (Deployed models to cloud)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                          <span>GitHub Profile / LinkedIn</span>
                          <span className="text-[10px] text-slate-400">Optional</span>
                        </label>
                        <input
                          type="text"
                          value={formData.github}
                          onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                          placeholder="https://github.com/username"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                        />
                      </div>

                      <div className="pt-1">
                        <label className="flex items-start gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={formData.agreed}
                            onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                            className="mt-0.5 rounded text-[#0078D4]"
                          />
                          <span className="text-[11px] text-slate-600 leading-tight">
                            I agree to the <strong className="text-slate-800">MS Club UWU Code of Conduct</strong> and promise to attend or cancel my seat at least 24 hours prior.
                          </span>
                        </label>
                      </div>

                      <div className="pt-2">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full py-3 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Complete Free Registration</span>
                        </motion.button>

                        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
                          <Shield className="w-3 h-3 text-emerald-600" />
                          <span>Zero Login: Digital QR gate pass & MS Teams link dispatched immediately.</span>
                        </div>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="registration-confirmed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">Registration Confirmed!</h4>
                    <p className="text-xs text-slate-600">
                      We've saved a seat for <strong>{formData.name}</strong>. Your admittance pass has been logged into the system.
                    </p>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-mono text-slate-700 text-left space-y-1">
                      <div>Pass: UWU-REG-2026-948</div>
                      <div>Student ID: {formData.regNo}</div>
                      <div>Status: Verified (No Login Required)</div>
                    </div>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs text-[#0078D4] font-semibold hover:underline"
                    >
                      Register another student
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </ScaleIn>
          </div>
        </div>
      </div>

      {/* 4. EXPLORE MORE EVENTS */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  NEVER STOP LEARNING
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                  Explore More MS Club UWU Events
                </h2>
              </div>
              <Link
                to="/events"
                className="text-xs sm:text-sm font-bold text-[#0078D4] hover:underline flex items-center gap-1"
              >
                <span>View Master Calendar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEvents.map((evt) => (
              <StaggerItem key={evt.id}>
                <HoverCard
                  lift={6}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-card-hover transition-all flex flex-col justify-between overflow-hidden group h-full"
                >
                  <div className="h-40 overflow-hidden relative bg-slate-900">
                    <TechBanner
                      title={evt.title}
                      category={evt.category}
                      imageUrl={evt.bannerImage}
                      size="sm"
                    />
                    <div className="absolute top-3 left-3 z-20">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/95 text-slate-800">
                        {evt.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block mb-1">
                        {evt.date}
                      </span>
                      <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug">
                        {evt.title}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-emerald-600 font-semibold text-[11px]">
                        {evt.badgeText || 'Registration Open'}
                      </span>
                      <Link
                        to={`/events/${evt.slug}`}
                        className="font-bold text-[#0078D4] hover:underline"
                      >
                        Details &gt;
                      </Link>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};

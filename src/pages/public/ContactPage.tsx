import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Building,
  Upload,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Volume2,
  Play,
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const ContactPage: React.FC = () => {
  const { showToast } = useNotification();
  const [selectedCategory, setSelectedCategory] = useState('General Inquiry');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });

  const categories = [
    'General Inquiry',
    'Event Sponsorship',
    'Hackathons',
    'Speaker Proposal',
    'Tech Support',
    'MLSA Program',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      showToast({
        type: 'error',
        title: 'Missing Fields',
        message: 'Please complete all required fields.',
      });
      return;
    }

    showToast({
      type: 'success',
      title: 'Dispatch Delivered!',
      message: 'Your inquiry has been logged into the executive triage system.',
    });

    setContactForm({
      name: '',
      email: '',
      organization: '',
      subject: '',
      message: '',
    });
  };

  const faqs = [
    {
      q: 'How can I become an active executive lead or junior coordinator?',
      a: 'We conduct open recruitment calls at the beginning of each academic term (Spring and Autumn). Undergraduates from any UWU department can apply by submitting a portfolio, GitHub handle, or interview pitch.',
    },
    {
      q: 'Are non-computing faculty students allowed to join MS Club UWU?',
      a: 'Absolutely! Our club operates on an interdisciplinary model. Students from Agriculture, Animal Science, Food Science, and Management contribute to project management, UI design, agro-tech IoT, and commercial viability pitches.',
    },
    {
      q: 'Do I need prior coding experience with Microsoft Azure or .NET?',
      a: 'No prior enterprise experience is required. We structure our curriculum progressively, starting with visual zero-code Copilot agents and introductory Python/C# labs before progressing to advanced cloud microservices.',
    },
    {
      q: 'How do external organizations sponsor our flagship hackathons?',
      a: 'Corporate entities can choose from our Platinum, Gold, and Silver tier packages, which include workshop naming rights, keynote slots, recruiting interview queues, and co-branded swag distributions.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC]">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden bg-[#061324] text-white py-16 sm:py-20">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#0078D4]/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/10 text-cyan-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>CONNECT • COLLABORATE • EMPOWER</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Get in Touch with  <br className="hidden sm:inline" />
              <span className="text-[#50E6FF]">MS Club UWU</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Have questions, collaboration ideas, or need guidance on Microsoft student initiatives? Reach out directly to our student leadership core, faculty patrons, and technical ambassadors.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.25}>
            <div className="text-xs text-slate-400 font-mono flex items-center gap-2 pt-1">
              <div className="flex gap-1">
                <span className="w-5 h-1 rounded-full bg-[#F25022]" />
                <span className="w-5 h-1 rounded-full bg-[#7FBA00]" />
                <span className="w-5 h-1 rounded-full bg-[#00A4EF]" />
                <span className="w-5 h-1 rounded-full bg-[#FFB900]" />
              </div>
              <span>UWU Badulla Campus Node • EST. 2019</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. MAIN 2-COLUMN SECTION: FORM & CONTACT CARDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form: Send an Official Dispatch */}
          <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0078D4]">
                  DIRECT DESK
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  Send an Official Dispatch
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill out the details below. Our executive board typically replies within 24 working hours.
                </p>
              </div>

              {/* Category Pills */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Inquiry Category *
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <motion.button
                      key={cat}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs font-medium px-3.5 py-1.5 rounded-xl border transition-all ${
                        selectedCategory === cat
                          ? 'bg-[#0078D4] text-white border-[#0078D4] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </motion.button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Kasun Fernando"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="kasun@std.uwu.ac.lk or corp@tech.lk"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Institution / Organization
                    </label>
                    <input
                      type="text"
                      value={contactForm.organization}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, organization: e.target.value })
                      }
                      placeholder="e.g. Faculty of Applied Sciences"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subject Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="Regarding HackTrack 2026 Sponsorship"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Detailed Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Share your message, proposal scope, or technical query in detail..."
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                {/* Attach Proposal Deck */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0078D4] flex items-center justify-center shrink-0">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-slate-800">Attach Proposal Deck / Resume</strong>
                      <span className="text-[10px] text-slate-400">PDF, PPTX, or ZIP (Max 15MB)</span>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      showToast({
                        type: 'info',
                        title: 'File Attachment Ready',
                        message: 'Select attachment from your local drive.',
                      })
                    }
                    className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs"
                  >
                    Choose File
                  </motion.button>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-[10px] text-slate-400 max-w-xs leading-tight">
                    We handle student and commercial inquiries with strict institutional data protocols. Never shared with third parties.
                  </span>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Dispatch Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </form>
            </div>
          </FadeIn>

          {/* Right Column Cards */}
          <div className="lg:col-span-5">
            <StaggerContainer staggerDelay={0.12} className="space-y-6">
              {/* Campus Headquarters */}
              <StaggerItem>
                <HoverCard lift={4} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Campus Headquarters</h3>
                      <span className="text-xs text-slate-500">Uva Wellassa University of Sri Lanka</span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>
                        Department of Computer Science & Informatics / Department of Science & Technology, Passara Road, Badulla, 90000, Sri Lanka.
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <a href="mailto:contact@msclubuwu.org" className="text-[#0078D4] font-semibold hover:underline">
                          contact@msclubuwu.org
                        </a>
                        <span className="text-slate-400 block text-[10px]">Academic Liaison</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-800">+94 (0) 55 222 6622</span>
                        <span className="text-slate-400 block text-[10px]">Ext: 1402 (Faculty Tech Desk)</span>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* MLSA Physical Helpdesk */}
              <StaggerItem>
                <HoverCard lift={4} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span>MLSA Physical Helpdesk</span>
                    </h4>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active Session
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Need hands-on help claiming your Microsoft Azure for Students $100 credit, GitHub Student Developer Pack, or Visual Studio Enterprise tokens? Visit the Student Ambassador desk:
                  </p>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Location:</span>
                      <span className="font-semibold text-slate-800">Computer Lab 02, 2nd Floor</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Hours:</span>
                      <span className="text-slate-700">Tue • Thu | 03:30 PM – 05:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">On-Duty Mentors:</span>
                      <span className="font-semibold text-[#0078D4]">Beta MLSAs & Leads</span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Developer Nodes */}
              <StaggerItem>
                <HoverCard lift={4} className="bg-[#0B1426] text-white rounded-3xl p-6 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                    DEVELOPER NODES
                  </h4>
                  <p className="text-xs text-slate-300">
                    Engage with collaborative repositories, live workshops, and club codebases across official platforms.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 font-semibold text-slate-200 transition-colors flex items-center gap-2"
                    >
                      <span>&lt;/&gt; GitHub UWU</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 font-semibold text-slate-200 transition-colors flex items-center gap-2"
                    >
                      <span>in LinkedIn Club</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://discord.com"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 font-semibold text-slate-200 transition-colors flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-indigo-400" />
                      <span>Discord Guild</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://youtube.com"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 font-semibold text-slate-200 transition-colors flex items-center gap-2"
                    >
                      <Play className="w-4 h-4 text-rose-500 fill-rose-500" />
                      <span>Tech Streams</span>
                    </motion.a>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>

      {/* 3. CAMPUS FOOTPRINT & TRANSIT GUIDE */}
      <section className="py-14 bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeIn direction="up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  CAMPUS FOOTPRINT
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                  Finding Us at Uva Wellassa University
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Located amidst the scenic hills of Badulla, UWU hosts MS Club hackathons and bootcamps inside dedicated university technological spaces.
                </p>
              </div>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://maps.google.com/?q=Uva+Wellassa+University"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-blue-50 text-[#0078D4] hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps Directions</span>
              </motion.a>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Map Graphic Preview */}
            <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
              <HoverCard lift={4} className="bg-slate-100 rounded-3xl p-6 border border-slate-200 relative overflow-hidden">
                <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 relative h-72 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900">
                      Badulla Hill Country Node
                    </span>
                    <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded shadow-xs">
                      Passara Rd Sector
                    </span>
                  </div>

                  <div className="space-y-2 text-center my-auto">
                    <div className="inline-flex p-3 rounded-2xl bg-[#0078D4] text-white shadow-lg mx-auto">
                      <MapPin className="w-8 h-8 animate-bounce" />
                    </div>
                    <h4 className="font-extrabold text-base text-slate-900">
                      Badulla Main Campus
                    </h4>
                    <p className="text-xs text-slate-600 max-w-xs mx-auto">
                      Passara Road, 4.5km east of Badulla town center. Direct UWU Shuttle available from Badulla Central Bus Stand.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-semibold text-slate-700">
                    <div className="bg-white/90 p-2 rounded-lg shadow-xs">FTS Building</div>
                    <div className="bg-white/90 p-2 rounded-lg shadow-xs">Computer Lab 02</div>
                    <div className="bg-white/90 p-2 rounded-lg shadow-xs">Main Auditorium</div>
                  </div>
                </div>
              </HoverCard>
            </FadeIn>

            {/* Visitor & Transit Guide */}
            <FadeIn direction="up" delay={0.2} className="lg:col-span-5">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/90 space-y-4 text-xs">
                <h3 className="text-base font-bold text-slate-900">
                  Visitor & Transit Guide
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Visiting from Colombo, Kandy, or another university? Here is the most direct arrival breakdown:
                </p>

                <div className="space-y-3 pt-1 text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#0078D4] text-xs font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <strong className="block text-slate-900">From Badulla Railway Terminus</strong>
                      <span className="text-slate-600">Take a Passara bus or three-wheeler (approx. 10 mins, 4.5km) directly to the University Gate 01.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#0078D4] text-xs font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <strong className="block text-slate-900">Security & Visitor Passes</strong>
                      <span className="text-slate-600">External participants attending MS Club hackathons should show registration QR tickets at Gate 01 security checkpoint.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#0078D4] text-xs font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <strong className="block text-slate-900">Parking & Labs Access</strong>
                      <span className="text-slate-600">Designated university visitor parking is available adjacent to the Faculty of Applied Sciences complex.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>COORDINATES:</span>
                  <span>6.9822° N, 81.0772° E</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
              COMMON INQUIRIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Everything you need to know about joining MS Club UWU, participating in hackathons, and corporate partnerships.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <FadeIn key={faq.q} direction="up" delay={index * 0.08}>
                <div
                  className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-[#0078D4] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0"
                    >
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* 5. VIRTUAL HUB / DISCORD (Dark Navy) */}
      <section className="py-16 bg-[#061324] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScaleIn>
            <div className="bg-[#0B172B] rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-lg">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    1,420+ Members Active • Official Discord Guild
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Join the MS Club UWU Virtual Hub
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Need real-time debug support, want to team up for international hackathons like Microsoft Imagine Cup, or participate in weekend voice channel study rooms? The community is waiting for you.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href="https://discord.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Launch Discord Invite</span>
                  </motion.a>
                </div>
              </div>

              {/* Voice Rooms Preview */}
              <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-xs w-full sm:w-64 space-y-2.5 font-mono">
                <div className="flex justify-between text-slate-400 text-[10px] pb-1 border-b border-slate-800">
                  <span>CURRENT VOICE ROOMS</span>
                  <span>UWU-NODE-01</span>
                </div>
                <div className="flex items-center justify-between text-cyan-300">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" />
                    #azure-open-ai-lab
                  </span>
                  <span className="text-slate-400">18 devs</span>
                </div>
                <div className="flex items-center justify-between text-amber-300">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" />
                    #hackathon-team-formation
                  </span>
                  <span className="text-slate-400">34 devs</span>
                </div>
                <div className="flex items-center justify-between text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" />
                    #dotnet-code-review
                  </span>
                  <span className="text-slate-400">12 devs</span>
                </div>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>
    </div>
  );
};

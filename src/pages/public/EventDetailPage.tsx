import React, { useState, useEffect } from 'react';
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
  ShieldCheck,
  Sparkles,
  Download,
  QrCode,
  Printer,
} from 'lucide-react';
import { EVENTS_DATA } from '../../data/eventsData';
import { EventItem } from '../../types';
import { apiGetEvents, apiGetEventBySlug, apiRegisterForEvent } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner, AvatarBadge } from '../../components/common/TechVisual';
import { MicrosoftBanner } from '../../components/common/MicrosoftBanner';
import {
  EventPassData,
  downloadPassFile,
  printPass,
  extractStudentCredentials,
  formatUwuEnrolmentId,
  isValidUwuEnrolmentId,
} from '../../utils/passGenerator';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

const getPerkIcon = (iconName?: string, idx: number = 0) => {
  const norm = (iconName || '').toLowerCase();
  if (norm.includes('cloud')) return <Cloud className="w-4 h-4 text-[#0078D4]" />;
  if (norm.includes('cert') || norm.includes('award') || norm.includes('trophy'))
    return <Award className="w-4 h-4 text-amber-500" />;
  if (norm.includes('code') || norm.includes('repo') || norm.includes('git'))
    return <Code2 className="w-4 h-4 text-cyan-600" />;
  if (norm.includes('user') || norm.includes('mentor') || norm.includes('lead'))
    return <Users className="w-4 h-4 text-purple-600" />;
  if (norm.includes('laptop') || norm.includes('pc') || norm.includes('device'))
    return <Laptop className="w-4 h-4 text-emerald-600" />;
  const fallbacks = [
    <Cloud className="w-4 h-4 text-[#0078D4]" />,
    <Award className="w-4 h-4 text-amber-500" />,
    <Code2 className="w-4 h-4 text-cyan-600" />,
    <Sparkles className="w-4 h-4 text-purple-600" />,
  ];
  return fallbacks[idx % fallbacks.length];
};

export const EventDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { showToast } = useNotification();
  const [isLoading, setIsLoading] = useState(true);

  const [currentEvent, setCurrentEvent] = useState<EventItem | null>(
    () => EVENTS_DATA.find((e) => e.slug === slug) || null
  );
  const [relatedEvents, setRelatedEvents] = useState<EventItem[]>([]);
  const [confirmedTicket, setConfirmedTicket] = useState('UWU-REG-2026-948');

  useEffect(() => {
    if (slug) {
      setIsLoading(true);
      apiGetEventBySlug(slug)
        .then((data) => {
          if (data) {
            setCurrentEvent(data);
          } else {
            const fallback = EVENTS_DATA.find((e) => e.slug === slug || e.id === slug) || null;
            setCurrentEvent(fallback);
          }
        })
        .catch(() => {
          apiGetEvents()
            .then((list) => {
              const pool = list && list.length > 0 ? list : EVENTS_DATA;
              const found = pool.find((e) => e.slug === slug || e.id === slug);
              setCurrentEvent(found || EVENTS_DATA.find((e) => e.slug === slug || e.id === slug) || null);
              setRelatedEvents(pool.filter((e) => e.slug !== slug && e.id !== slug).slice(0, 3));
            })
            .catch((err) => {
              console.warn('Could not load event from backend:', err);
              const fallback = EVENTS_DATA.find((e) => e.slug === slug || e.id === slug) || null;
              setCurrentEvent(fallback);
              setRelatedEvents(EVENTS_DATA.filter((e) => e.slug !== slug && e.id !== slug).slice(0, 3));
            });
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [slug]);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [customResponses, setCustomResponses] = useState<Record<string, any>>({});
  const [registeredAttendee, setRegisteredAttendee] = useState<EventPassData | null>(null);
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#0078D4] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-slate-500 font-medium">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!currentEvent) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] flex items-center justify-center px-4">
        <div className="text-center max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
          <h2 className="text-2xl font-extrabold text-[#0B1426]">Event Not Found</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            The event you are looking for does not exist or may have been removed.
          </p>
          <div className="pt-2">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0078D4] text-white font-bold text-xs shadow-sm hover:bg-[#106EBE] transition-colors"
            >
              <span>Browse All Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const event = currentEvent;
  const hasCustomForm = Boolean(event.customFormFields && event.customFormFields.length > 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Extract student credentials intelligently from custom fields or fallback inputs
    const creds = extractStudentCredentials(
      customResponses,
      hasCustomForm ? event.customFormFields : undefined,
      formData
    );

    const studentName = creds.studentName;
    const email = creds.email;
    const enrolmentId = creds.enrolmentId;
    const faculty = creds.faculty;
    const year = creds.year;
    const experience = formData.experience;
    const github = formData.github;
    const codeOfConductAgreed = creds.agreed;

    // Validate required fields
    if (hasCustomForm && event.customFormFields) {
      for (const field of event.customFormFields) {
        if (field.required) {
          const val = customResponses[field.id];
          if (field.type === 'checkbox') {
            if (!val) {
              showToast({
                type: 'warning',
                title: 'Agreement Required',
                message: `Please confirm/check: "${field.label}"`,
              });
              return;
            }
          } else {
            if (val === undefined || val === null || String(val).trim() === '') {
              showToast({
                type: 'error',
                title: 'Missing Required Field',
                message: `Please provide: "${field.label}"`,
              });
              return;
            }
          }
        }
      }
    } else {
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
    }

    const cleanEnrolment = formatUwuEnrolmentId(enrolmentId);
    if (!enrolmentId || !isValidUwuEnrolmentId(cleanEnrolment)) {
      showToast({
        type: 'error',
        title: 'Invalid Enrolment ID Format',
        message:
          'Student enrolment number must follow the format UWU/FAC/YY/XXX (e.g. UWU/CST/22/045).',
      });
      return;
    }

    try {
      const reg = await apiRegisterForEvent(event.slug || event.id, {
        eventId: event.id,
        eventSlug: event.slug,
        eventTitle: event.title,
        name: studentName,
        regNo: cleanEnrolment,
        studentName: studentName,
        fullName: studentName,
        email: email,
        enrolmentId: cleanEnrolment,
        registrationNumber: cleanEnrolment,
        enrolmentNo: cleanEnrolment,
        faculty: faculty,
        academicYear: year,
        year: year,
        experienceLevel: experience,
        experience: experience,
        githubUrl: github,
        github: github,
        codeOfConductAgreed: codeOfConductAgreed,
        customResponses,
      });

      const passNumber =
        reg?.ticketNumber || reg?.id || `UWU-PASS-${Math.floor(100000 + Math.random() * 900000)}`;
      const passData: EventPassData = {
        ticketNumber: passNumber,
        studentName,
        enrolmentId: cleanEnrolment,
        email,
        faculty,
        academicYear: year,
        eventTitle: event.title,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        isHybrid: event.isHybrid,
        customResponses: Object.keys(customResponses).length > 0 ? customResponses : undefined,
      };

      setRegisteredAttendee(passData);
      setConfirmedTicket(passNumber);
      setFormSubmitted(true);
      showToast({
        type: 'success',
        title: 'Registration Confirmed!',
        message: `Seat secured for ${studentName}. Official pass ${passNumber} is ready to download.`,
      });
    } catch (err: any) {
      // Check if duplicate registration (409)
      const duplicateData = err.data || err.response?.data?.data;
      if (err.status === 409 || err.message?.toLowerCase().includes('already registered')) {
        const passNumber = duplicateData?.id || duplicateData?.ticketNumber || confirmedTicket;
        const passData: EventPassData = {
          ticketNumber: passNumber,
          studentName: duplicateData?.studentName || studentName,
          enrolmentId: duplicateData?.enrolmentId || cleanEnrolment,
          email: duplicateData?.email || email,
          faculty: duplicateData?.faculty || faculty,
          academicYear: duplicateData?.year || year,
          eventTitle: event.title,
          eventDate: event.date,
          eventTime: event.time,
          eventVenue: event.venue,
          isHybrid: event.isHybrid,
          customResponses: Object.keys(customResponses).length > 0 ? customResponses : undefined,
        };
        setRegisteredAttendee(passData);
        setConfirmedTicket(passNumber);
        setFormSubmitted(true);
        showToast({
          type: 'info',
          title: 'Already Registered',
          message: `Student (${enrolmentId}) is already registered! Your digital pass has been retrieved.`,
        });
        return;
      }

      showToast({
        type: 'error',
        title: 'Registration Failed',
        message: err.message || 'Could not complete registration. Please try again.',
      });
    }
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
                  Open to all faculties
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
                  <span className="text-cyan-300 text-xs font-semibold">{event.time}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Venue & Mode</span>
                  <strong className="text-white mt-1 block truncate">{event.venue}</strong>
                  <span className="text-emerald-400 text-xs">
                    {event.isHybrid ? 'Hybrid (Physical + Online)' : 'Physical In-Person'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Registration Cutoff</span>
                  <strong className="text-amber-300 mt-1 block truncate">
                    {event.registrationCutoff || 'Open until session starts'}
                  </strong>
                  <span className="text-slate-400 text-[10px]">UWU Student Priority</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Cost & Access</span>
                  <strong className="text-emerald-400 mt-1 block">100% Free Access</strong>
                  <span className="text-slate-400 text-[10px]">No login required</span>
                </div>
              </div>
            </FadeIn>

            {/* Right Seat gauge */}
            <ScaleIn delay={0.15} className="lg:col-span-4 self-center">
              <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-300">Seats for this session</span>
                  <span className="font-bold text-cyan-300">
                    {Math.min(100, Math.round(((event.bookedSeats || 0) / (event.capacity || 100)) * 100))}% Filled
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, Math.round(((event.bookedSeats || 0) / (event.capacity || 100)) * 100))}%`,
                    }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="bg-[#0078D4] h-full rounded-full"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/80">
                  <span>{event.bookedSeats || 0} people joining</span>
                  <span className="text-amber-400 font-semibold">
                    {Math.max(0, (event.capacity || 100) - (event.bookedSeats || 0))} Seats Remaining
                  </span>
                </div>

                {event.allowRegistration !== false && (
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="#registration-card"
                    className="lg:hidden w-full py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 mt-2"
                  >
                    <span>Register for This Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.a>
                )}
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
                  <span>Workshop Overview &amp; What You'll Learn</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {event.fullDescription}
                </p>

                {/* Hardware & Entry Requirements */}
                {event.showRequirements !== false && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Laptop className="w-4 h-4 text-[#0078D4]" />
                        <span>Prerequisites &amp; What to Bring</span>
                      </h4>
                      <ul className="text-xs text-slate-600 space-y-1.5">
                        {(event.hardwareRequirements && event.hardwareRequirements.length > 0
                          ? event.hardwareRequirements
                          : [
                            'Personal laptop with charger (Windows/macOS/Linux)',
                            'Modern web browser (Edge, Chrome, or Firefox)',
                            'Free GitHub account for lab code templates',
                          ]
                        ).map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-emerald-600" />
                        <span>Who Can Attend</span>
                      </h4>
                      <ul className="text-xs text-slate-600 space-y-1.5">
                        {(event.entryRequirements && event.entryRequirements.length > 0
                          ? event.entryRequirements
                          : [
                            'Open to all undergraduates of Uva Wellassa University',
                            'Beginners warmly encouraged — no expert skills required',
                            'No paid subscriptions needed — sandboxes provided',
                          ]
                        ).map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Workshop Agenda & Schedule */}
            {event.showSchedule !== false && event.agenda && event.agenda.length > 0 && (
              <FadeIn direction="up" delay={0.1}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#0078D4]" />
                      <span>Workshop Agenda &amp; Hands-On Schedule</span>
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200/80 whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{event.agenda.length} Sessions</span>
                    </span>
                  </div>

                  <StaggerContainer staggerDelay={0.08} className="space-y-4">
                    {event.agenda.map((item) => (
                      <StaggerItem key={item.title}>
                        <div
                          className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-blue-50/40 transition-colors"
                        >
                          <div className="w-16 shrink-0 text-center">
                            <span className="text-xs font-bold text-[#0078D4] block">
                              {item.time.split(' ')[0]}
                            </span>
                            <span className="text-xs text-slate-400 block">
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
                                    className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600"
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

            {/* Featured Instructors & Speakers (Supports Multiple, No Photo Needed) */}
            {event.showSpeakers !== false && event.instructors && event.instructors.length > 0 && (
              <FadeIn direction="up" delay={0.15}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#0078D4]" />
                      <span>Meet Your Mentors &amp; Instructors ({event.instructors.length})</span>
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 whitespace-nowrap">
                      <Users className="w-3.5 h-3.5 text-cyan-600" />
                      <span>Workshop Mentors</span>
                    </span>
                  </div>

                  <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {event.instructors.map((inst) => (
                      <StaggerItem key={inst.name}>
                        <HoverCard lift={4} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-3 h-full">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0078D4] to-[#50E6FF] text-slate-950 font-black text-sm flex items-center justify-center shadow-xs shrink-0">
                              {inst.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'SP'}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-slate-900">{inst.name}</h4>
                              <span className="text-[11px] text-[#0078D4] font-semibold block leading-tight">
                                {inst.role}
                              </span>
                            </div>
                          </div>
                          {inst.bio && (
                            <p className="text-xs text-slate-600 leading-relaxed">{inst.bio}</p>
                          )}
                          {inst.handle && (
                            <span className="text-xs text-slate-400 font-medium">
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

            {/* What's Included & Workshop Perks */}
            {event.showPerks !== false && (
              <FadeIn direction="up" delay={0.2}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-500" />
                      <span>What's Included &amp; Workshop Perks</span>
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Free For All Students</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {(event.perks && event.perks.length > 0
                      ? event.perks
                      : [
                        {
                          title: 'Azure Cloud Sandbox Pass',
                          desc: 'Free cloud environment with student credits to build and deploy practical projects.',
                          icon: 'Cloud',
                        },
                        {
                          title: 'Verified MS Club Certificate',
                          desc: 'Official digital certificate signed by Microsoft Club UWU for your LinkedIn and developer portfolio.',
                          icon: 'Award',
                        },
                        {
                          title: 'Starter Repos & Practice Guides',
                          desc: 'Clean GitHub starter repositories, DevContainer configs, and lab walk-through documentation.',
                          icon: 'Code2',
                        },
                      ]
                    ).map((perk, pIdx) => (
                      <HoverCard key={pIdx} lift={4} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078D4] flex items-center justify-center">
                          {getPerkIcon(perk.icon, pIdx)}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900">{perk.title}</h4>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          {perk.desc}
                        </p>
                      </HoverCard>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}
          </div>

          {/* Right Sticky Registration Form */}
          <div id="registration-card" className="lg:col-span-5 sticky top-24 scroll-mt-24">
            {event.allowRegistration === false ? (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    REGISTRATION STATUS
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                    Online Registrations Closed
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Online seat reservation is currently closed or walk-in only for this session. Physical gate check-in or stream access details will be published by the MS Club UWU team.
                  </p>
                </div>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <span>Browse Open Workshops</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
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
                            RESERVE YOUR SEAT
                          </span>
                          <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                            Register for This Workshop
                          </h3>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Open to All Undergrads
                        </span>
                      </div>

                      <div className="text-xs text-slate-500">
                        Takes under 30 seconds. No password or login required — your verified student pass with QR code will be generated immediately.
                      </div>

                      <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-slate-500 font-medium">Remaining Seats:</span>
                        <span className="font-mono font-bold text-emerald-600">
                          {event.capacity - event.bookedSeats} / {event.capacity}
                        </span>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-3.5">
                        {hasCustomForm && event.customFormFields ? (
                          /* DYNAMIC FORM BUILDER FIELDS ONLY */
                          <div className="space-y-3.5">
                            {event.customFormFields.map((f: any) => (
                              <div key={f.id}>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                  {f.label} {f.required && <span className="text-rose-500">*</span>}
                                </label>
                                {f.type === 'select' ? (
                                  <select
                                    value={customResponses[f.id] || ''}
                                    onChange={(e) =>
                                      setCustomResponses({ ...customResponses, [f.id]: e.target.value })
                                    }
                                    required={f.required}
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                                  >
                                    <option value="">{f.placeholder || 'Select an option'}</option>
                                    {(f.options || []).map((opt: string) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                ) : f.type === 'textarea' ? (
                                  <textarea
                                    rows={3}
                                    value={customResponses[f.id] || ''}
                                    onChange={(e) =>
                                      setCustomResponses({ ...customResponses, [f.id]: e.target.value })
                                    }
                                    placeholder={f.placeholder || ''}
                                    required={f.required}
                                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                                  />
                                ) : f.type === 'checkbox' ? (
                                  <label className="flex items-start gap-2 cursor-pointer select-none pt-1">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(customResponses[f.id])}
                                      onChange={(e) =>
                                        setCustomResponses({
                                          ...customResponses,
                                          [f.id]: e.target.checked,
                                        })
                                      }
                                      required={f.required}
                                      className="mt-0.5 rounded text-[#0078D4]"
                                    />
                                    <span className="text-xs text-slate-700 leading-snug">
                                      {f.label} {f.required && <span className="text-rose-500">*</span>}
                                    </span>
                                  </label>
                                ) : (
                                  <>
                                    <input
                                      type={
                                        f.type === 'email'
                                          ? 'email'
                                          : f.type === 'number'
                                            ? 'number'
                                            : f.type === 'tel'
                                              ? 'tel'
                                              : 'text'
                                      }
                                      value={customResponses[f.id] || ''}
                                      onChange={(e) => {
                                        const isEnrol =
                                          (f.id || '').toLowerCase().includes('reg') ||
                                          (f.id || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('reg') ||
                                          (f.label || '').toLowerCase().includes('student id');
                                        setCustomResponses({
                                          ...customResponses,
                                          [f.id]: isEnrol ? e.target.value.toUpperCase() : e.target.value,
                                        });
                                      }}
                                      onBlur={(e) => {
                                        const isEnrol =
                                          (f.id || '').toLowerCase().includes('reg') ||
                                          (f.id || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('reg') ||
                                          (f.label || '').toLowerCase().includes('student id');
                                        if (isEnrol && e.target.value) {
                                          setCustomResponses({
                                            ...customResponses,
                                            [f.id]: formatUwuEnrolmentId(e.target.value),
                                          });
                                        }
                                      }}
                                      placeholder={
                                        f.placeholder ||
                                        ((f.id || '').toLowerCase().includes('reg') ||
                                          (f.id || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('enrol') ||
                                          (f.label || '').toLowerCase().includes('reg') ||
                                          (f.label || '').toLowerCase().includes('student id')
                                          ? 'e.g. UWU/CST/22/045'
                                          : '')
                                      }
                                      required={f.required}
                                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                                    />
                                    {((f.id || '').toLowerCase().includes('reg') ||
                                      (f.id || '').toLowerCase().includes('enrol') ||
                                      (f.label || '').toLowerCase().includes('enrol') ||
                                      (f.label || '').toLowerCase().includes('reg') ||
                                      (f.label || '').toLowerCase().includes('student id')) && (
                                        <p className="text-[10px] text-slate-400 mt-0.5">
                                          Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)
                                        </p>
                                      )}
                                  </>
                                )}
                                {f.helperText && (
                                  <p className="text-[10px] text-slate-400 mt-0.5">{f.helperText}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          /* DEFAULT FALLBACK FIELDS */
                          <>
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
                              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                                <span>Student Enrolment No. *</span>
                                <span className="text-[10px] text-slate-400 font-normal">Format: UWU/FAC/YY/XXX</span>
                              </label>
                              <input
                                type="text"
                                required
                                value={formData.regNo}
                                onChange={(e) => setFormData({ ...formData, regNo: e.target.value.toUpperCase() })}
                                onBlur={(e) => setFormData({ ...formData, regNo: formatUwuEnrolmentId(e.target.value) })}
                                placeholder="e.g. UWU/CST/22/045"
                                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                              />
                              <p className="text-[10px] text-slate-400 mt-0.5">Format: UWU/FAC/YY/XXX (e.g. UWU/CST/22/045)</p>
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
                                    className={`text-[11px] py-1.5 rounded-lg font-medium border text-center transition-all ${formData.year === yr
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
                          </>
                        )}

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

                          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                            <Shield className="w-3 h-3 text-emerald-600" />
                            <span>Instant Confirmation: Digital pass and session link are generated immediately.</span>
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
                      className="text-center py-4 space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-200">
                          Registration Confirmed
                        </span>
                        <h4 className="text-lg font-extrabold text-slate-900 mt-1">
                          You're Registered!
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Seat confirmed for <strong>{registeredAttendee?.studentName || formData.name || 'Student'}</strong>.
                        </p>
                      </div>

                      {/* Official Ticket Card Preview */}
                      <div className="bg-[#0B1426] text-white rounded-2xl p-4 text-left shadow-lg border border-slate-700/60 relative overflow-hidden space-y-3">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F25022] via-[#7FBA00] via-[#00A4EF] to-[#FFB900]" />
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                              MS Club UWU Pass
                            </span>
                            <h5 className="text-xs font-bold text-white mt-0.5 line-clamp-1">
                              {event.title}
                            </h5>
                          </div>
                          <div className="w-9 h-9 bg-white p-1 rounded-lg shrink-0 flex items-center justify-center">
                            <QrCode className="w-7 h-7 text-slate-900" />
                          </div>
                        </div>

                        <div className="border-t border-slate-700/70 pt-2.5 space-y-1.5 text-[11px] text-slate-300">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Attendee:</span>
                            <span className="font-semibold text-white">
                              {registeredAttendee?.studentName || formData.name || 'Student Attendee'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400">Student ID:</span>
                            <span className="font-mono font-bold text-[#0078D4] bg-[#E0F2FE] px-2 py-0.5 rounded text-[11px]">
                              {registeredAttendee?.enrolmentId || formData.regNo || 'UWU/STD'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Pass Code:</span>
                            <span className="font-mono font-bold text-amber-300">
                              {registeredAttendee?.ticketNumber || confirmedTicket}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Venue:</span>
                            <span className="text-slate-300 truncate max-w-[170px]">{event.venue}</span>
                          </div>
                        </div>
                      </div>

                      {/* Download & Print Buttons */}
                      <div className="space-y-2 pt-1">
                        {registeredAttendee && (
                          <button
                            type="button"
                            onClick={() => downloadPassFile(registeredAttendee)}
                            className="w-full py-2.5 px-4 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download Digital Pass</span>
                          </button>
                        )}

                        {registeredAttendee && (
                          <button
                            type="button"
                            onClick={() => printPass(registeredAttendee)}
                            className="w-full py-2 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Printer className="w-3.5 h-3.5 text-slate-500" />
                            <span>Print / Save as PDF</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            setFormSubmitted(false);
                            setRegisteredAttendee(null);
                          }}
                          className="text-xs text-slate-500 hover:text-slate-800 underline mt-2 block mx-auto"
                        >
                          Register another student
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScaleIn>
            )}
          </div>
        </div>
      </div>

      {/* 4. EXPLORE MORE EVENTS */}
      <section className="relative overflow-hidden py-16 bg-white border-t border-slate-200">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(550px_circle_at_center,white,transparent)]"
          )}
        />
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

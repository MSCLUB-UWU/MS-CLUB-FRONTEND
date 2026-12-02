import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Trophy,
  BookOpen,
  Image as ImageIcon,
  ExternalLink,
  Plus,
  RefreshCw,
  CheckCircle2,
  Clock,
  Download,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowUpRight,
  Shield,
  Eye,
} from 'lucide-react';
import {
  apiGetEvents,
  apiGetHackathons,
  apiGetAllRegistrations,
  apiGetAdminOverview,
  apiDownloadRegistrationsCsv,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { EventItem, HackathonItem, RegistrationRecord } from '../../types';
import { motion } from 'framer-motion';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
} from '../../components/common/MotionWrapper';

export const AdminOverviewPage: React.FC = () => {
  const { showToast } = useNotification();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [hackathons, setHackathons] = useState<HackathonItem[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [hackathonSquadsCount, setHackathonSquadsCount] = useState(0);
  const [overviewKpis, setOverviewKpis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [eventsData, hackathonsData, regsData, overviewData] = await Promise.allSettled([
        apiGetEvents(),
        apiGetHackathons(),
        apiGetAllRegistrations(),
        apiGetAdminOverview(),
      ]);

      if (eventsData.status === 'fulfilled' && eventsData.value) {
        setEvents(eventsData.value);
      } else {
        setEvents([]);
      }

      if (hackathonsData.status === 'fulfilled' && hackathonsData.value) {
        setHackathons(hackathonsData.value);
      } else {
        setHackathons([]);
      }

      if (regsData.status === 'fulfilled' && regsData.value) {
        setRegistrations(regsData.value.eventRegistrations || []);
        setHackathonSquadsCount((regsData.value.hackathonRegistrations || []).length);
      } else {
        setRegistrations([]);
        setHackathonSquadsCount(0);
      }

      if (overviewData.status === 'fulfilled' && overviewData.value?.kpis) {
        setOverviewKpis(overviewData.value.kpis);
      }
    } catch (err: any) {
      console.warn('Could not load dashboard overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const totalRegistrations = registrations.length + hackathonSquadsCount;
  const articlesCount = overviewKpis?.totalArticles || 0;
  const galleryCount = overviewKpis?.totalGallery || 0;

  const handleExportCsv = async () => {
    try {
      await apiDownloadRegistrationsCsv();
      showToast({
        type: 'info',
        title: 'Exporting Registrations',
        message: 'Downloading student registrations CSV from database.',
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Export Failed',
        message: err?.message || 'Could not download registrations CSV.',
      });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. TOP HEADER & QUICK PUBLIC SITE ACTIONS */}
      <FadeIn direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1.5">
              <span className="text-[#0078D4] font-bold">MS CLUB UWU</span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Website data is up to date
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome to the admin dashboard
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Manage website content, plan events and hackathons, and keep track of student registrations in one place.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={loadDashboardData}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
              title="Refresh dashboard data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#0078D4]' : ''}`} />
              <span>Refresh</span>
            </motion.button>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/"
                target="_blank"
                className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Public Site</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </FadeIn>

      {/* 2. REAL METRIC KPI CARDS */}
      <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Published Events */}
        <StaggerItem>
          <HoverCard lift={4} className="h-full">
            <Link
              to="/admin/events"
              className="group flex flex-col justify-between h-full bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Published Events
                </span>
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0078D4] group-hover:bg-[#0078D4] group-hover:text-white transition-colors flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">
                  {events.length}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {events.length === 1 ? 'event live' : 'events live'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  {events.filter((e) => e.status === 'Open').length} Open for registration
                </span>
                <span className="text-[#0078D4] font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Manage →
                </span>
              </div>
            </Link>
          </HoverCard>
        </StaggerItem>

        {/* Card 2: National Hackathons */}
        <StaggerItem>
          <HoverCard lift={4} className="h-full">
            <Link
              to="/admin/hackathons"
              className="group flex flex-col justify-between h-full bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:border-amber-300 hover:shadow-md transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Hackathons &amp; Competitions
                </span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors flex items-center justify-center">
                  <Trophy className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">
                  {hackathons.length}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {hackathons.length === 1 ? 'competition' : 'competitions'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  {hackathons.filter((h) => h.status === 'Registration Open' || h.isComingSoon).length} Active/Announced
                </span>
                <span className="text-amber-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Manage →
                </span>
              </div>
            </Link>
          </HoverCard>
        </StaggerItem>

        {/* Card 3: Student Registrations */}
        <StaggerItem>
          <HoverCard lift={4} className="h-full">
            <Link
              to="/admin/registrations"
              className="group flex flex-col justify-between h-full bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Total Registrations
                </span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">
                  {totalRegistrations}
                </span>
                <span className="text-xs font-semibold text-slate-500">submissions</span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  {registrations.length} events • {hackathonSquadsCount} squads
                </span>
                <span className="text-emerald-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Review →
                </span>
              </div>
            </Link>
          </HoverCard>
        </StaggerItem>

        {/* Card 4: Articles & Media */}
        <StaggerItem>
          <HoverCard lift={4} className="h-full">
            <Link
              to="/admin/articles"
              className="group flex flex-col justify-between h-full bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:border-cyan-300 hover:shadow-md transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Articles & Gallery
                </span>
                <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">
                  {articlesCount + galleryCount}
                </span>
                <span className="text-xs font-semibold text-slate-500">assets live</span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  {articlesCount} articles • {galleryCount} photos
                </span>
                <span className="text-cyan-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Manage →
                </span>
              </div>
            </Link>
          </HoverCard>
        </StaggerItem>
      </StaggerContainer>

      {/* 3. PUBLIC WEBSITE VISIBILITY HUB & QUICK ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Public Website Dynamic Sections Monitor */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#0078D4]" />
                <span>Public Site Dynamic Sections</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Live visibility status of sections rendered on the public website.
              </p>
            </div>
            <Link
              to="/"
              target="_blank"
              className="text-xs font-semibold text-[#0078D4] hover:underline inline-flex items-center gap-1"
            >
              <span>Preview Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {/* 1. Homepage Hackathon Section Status */}
            <div className="p-4 rounded-2xl border border-slate-150 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-slate-800">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>Homepage Hackathon Section</span>
                </div>
                {hackathons.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Visible on Homepage
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-600">
                    Hidden (Awaiting First Hackathon)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {hackathons.length > 0
                  ? `Featuring "${hackathons[0].name}" with live countdown and registration cutoff.`
                  : 'Section 2 on the homepage remains hidden until you publish your first hackathon.'}
              </p>
              <div className="pt-1">
                <Link
                  to="/admin/hackathons"
                  className="text-xs font-bold text-[#0078D4] hover:underline"
                >
                  {hackathons.length > 0 ? 'Edit Featured Hackathon →' : 'Publish First Hackathon →'}
                </Link>
              </div>
            </div>

            {/* 2. Homepage Event Section Status */}
            <div className="p-4 rounded-2xl border border-slate-150 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-slate-800">
                  <Calendar className="w-4 h-4 text-[#0078D4]" />
                  <span>Homepage Upcoming Events Section</span>
                </div>
                {events.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Visible on Homepage
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-600">
                    Hidden (Awaiting First Event)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {events.length > 0
                  ? `Featuring "${events[0].title}" (${events[0].date}) with reservation progress bar.`
                  : 'Section 4 on the homepage remains hidden until you publish your first workshop or event.'}
              </p>
              <div className="pt-1">
                <Link
                  to="/admin/events"
                  className="text-xs font-bold text-[#0078D4] hover:underline"
                >
                  {events.length > 0 ? 'Edit Featured Event →' : 'Publish First Event →'}
                </Link>
              </div>
            </div>

            {/* 3. Public Pages Status Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">
                  Events Catalog (/events)
                </span>
                <span className="font-bold text-slate-800 mt-0.5 block">
                  {events.length > 0 ? `${events.length} Live Sessions` : 'Preview Announcement'}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">
                  Competitions Hub (/hackathons)
                </span>
                <span className="font-bold text-slate-800 mt-0.5 block">
                  {hackathons.length > 0 ? `${hackathons.length} Competitions` : 'Preview Announcement'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Content Operations */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-base text-slate-900">
              Quick Content Management
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct access to create and manage public assets.
            </p>
          </div>

          <div className="space-y-2.5">
            <Link
              to="/admin/events"
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-50 hover:bg-blue-50/70 hover:border-blue-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0078D4] flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-slate-900 block group-hover:text-[#0078D4]">
                    Add New Event
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    Workshop, bootcamp, or tech talk
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0078D4] transition-colors" />
            </Link>

            <Link
              to="/admin/hackathons"
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-50 hover:bg-amber-50/70 hover:border-amber-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-slate-900 block group-hover:text-amber-600">
                    Publish Hackathon
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    Tracks, prize pool, squad registration
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
            </Link>

            <Link
              to="/admin/articles"
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-50 hover:bg-cyan-50/70 hover:border-cyan-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-slate-900 block group-hover:text-cyan-600">
                    Publish Article
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    Medium blogs and student articles
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
            </Link>

            <Link
              to="/admin/gallery"
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-50 hover:bg-emerald-50/70 hover:border-emerald-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-slate-900 block group-hover:text-emerald-600">
                    Upload to Media Gallery
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    Photos from club workshops and summits
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </Link>

            <Link
              to="/admin/settings"
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-150 bg-slate-50 hover:bg-slate-100 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-xs text-slate-900 block">
                    Website Settings
                  </strong>
                  <span className="text-[11px] text-slate-500">
                    Club branding, official emails & socials
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 transition-colors" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. RECENT STUDENT REGISTRATIONS TABLE */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-slate-900">
                Recent Student Registrations
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                Live Data
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Submissions received from public workshop bookings and hackathon squad forms.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {registrations.length > 0 && (
              <button
                onClick={handleExportCsv}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            )}
            <Link
              to="/admin/registrations"
              className="px-3.5 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <span>View All ({totalRegistrations})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Registrations List */}
        {registrations.length === 0 ? (
          <div className="py-12 px-4 text-center max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0078D4] flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">No Registrations Yet</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              When students register for events or hackathons on the public site, their names, student IDs, faculties, and ticket status will appear here in real time.
            </p>
            <div className="pt-2">
              <Link
                to="/admin/events"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Publish an Event to Receive Signups</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Student &amp; ID</th>
                  <th className="py-3 px-4">Target Event / Track</th>
                  <th className="py-3 px-4">Faculty</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {registrations.slice(0, 5).map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{row.studentName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{row.enrolmentId}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-800">
                      <span className="font-semibold text-[#0078D4]">{row.eventTitle}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.faculty}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 ${
                          row.status === 'Checked-In' || row.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : row.status === 'Pending Review'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">
                      {row.timestamp}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to="/admin/registrations"
                        className="text-xs text-[#0078D4] hover:underline font-semibold"
                      >
                        Inspect →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

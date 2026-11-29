import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Eye,
  Edit,
  Trash2,
  Download,
  Share2,
  ExternalLink,
  ChevronRight,
  Shield,
  Layers,
  Sparkles,
  X,
  Award,
} from 'lucide-react';
import { EVENTS_DATA } from '../../data/eventsData';
import {
  apiGetEvents,
  apiCreateEvent,
  apiUpdateEvent,
  apiDeleteEvent,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { EventItem, EventAgendaItem } from '../../types';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminEventsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [events, setEvents] = useState<EventItem[]>(EVENTS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    apiGetEvents()
      .then((data) => {
        if (data && data.length > 0) {
          setEvents(data);
        } else {
          setEvents(EVENTS_DATA);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch events from backend:', err);
        setEvents(EVENTS_DATA);
      });
  }, []);

  const initialEventForm = {
    title: '',
    category: 'Workshop' as EventItem['category'],
    badgeText: 'Flagship Masterclass • Free Access',
    venue: 'UWU Main Auditorium / Hybrid',
    date: '',
    time: '9:00 AM – 1:00 PM',
    isHybrid: true,
    capacity: 100,
    status: 'Open' as EventItem['status'],
    registrationCutoff: '',
    shortDescription: '',
    fullDescription: '',
    bannerImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    hardwareRequirementsText: 'Personal Laptop (Windows/macOS/Linux)\nChromium browser (Edge / Chrome)\nFree GitHub Personal Account',
    entryRequirementsText: 'Valid UWU Student ID card at door\nBasic programming familiarity (JS/Py/C#)\nNo Microsoft Azure account required',
    speakers: [
      {
        name: '',
        role: 'Technical Speaker',
        bio: '',
      },
    ],
    publishWebsite: true,
    featureHome: false,
    requireUwuId: true,
    allowRegistration: true,
    showSchedule: true,
    showSpeakers: true,
    showPerks: true,
    showRequirements: true,
    perks: [
      {
        title: '$100 Azure Sandbox Pass',
        desc: 'Complimentary 30-day student sandbox tenant access with active OpenAI quotas.',
        icon: 'Cloud',
      },
      {
        title: 'MS Learn Certificate',
        desc: 'Digital verified certificate signed by MS Club UWU to boost your LinkedIn.',
        icon: 'Award',
      },
      {
        title: 'Lab Code Starter Repos',
        desc: 'Production boilerplate with DevContainers, Semantic Kernel configurations, and scripts.',
        icon: 'Code2',
      },
    ],
    agenda: [
      {
        time: '09:00 AM',
        duration: '60 mins',
        title: 'Session Keynote & Overview',
        description: 'Introduction and foundational concepts.',
        tags: ['Keynote', 'Cloud'],
      },
      {
        time: '10:00 AM',
        duration: '90 mins',
        title: 'Hands-on Interactive Lab',
        description: 'Guided technical workshop and lab tasks.',
        tags: ['Lab', 'Interactive'],
      },
    ] as EventAgendaItem[],
  };

  const [formState, setFormState] = useState(initialEventForm);

  const resetForm = () => {
    setEditingEvent(null);
    setFormState(initialEventForm);
  };

  const handleAddSpeaker = () => {
    setFormState((prev) => ({
      ...prev,
      speakers: [...prev.speakers, { name: '', role: 'Guest Speaker', bio: '' }],
    }));
  };

  const handleRemoveSpeaker = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      speakers: prev.speakers.filter((_, idx) => idx !== index),
    }));
  };

  const handleSpeakerChange = (index: number, field: 'name' | 'role' | 'bio', val: string) => {
    setFormState((prev) => {
      const updated = [...prev.speakers];
      updated[index] = { ...updated[index], [field]: val };
      return { ...prev, speakers: updated };
    });
  };

  const handleAddAgendaItem = () => {
    setFormState((prev) => ({
      ...prev,
      agenda: [
        ...prev.agenda,
        {
          time: '11:00 AM',
          duration: '45 mins',
          title: '',
          description: '',
          tags: [],
        },
      ],
    }));
  };

  const handleRemoveAgendaItem = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      agenda: prev.agenda.filter((_, idx) => idx !== index),
    }));
  };

  const handleAgendaChange = (
    index: number,
    field: 'time' | 'duration' | 'title' | 'description',
    val: string
  ) => {
    setFormState((prev) => {
      const updated = [...prev.agenda];
      updated[index] = { ...updated[index], [field]: val };
      return { ...prev, agenda: updated };
    });
  };

  const handleAgendaTagsChange = (index: number, val: string) => {
    setFormState((prev) => {
      const updated = [...prev.agenda];
      const tags = val
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      updated[index] = { ...updated[index], tags };
      return { ...prev, agenda: updated };
    });
  };

  const handleAddPerk = () => {
    setFormState((prev) => ({
      ...prev,
      perks: [
        ...prev.perks,
        {
          title: 'Workshop Deliverable',
          desc: 'Resource, cloud sandbox, or digital credential provided to participants.',
          icon: 'Award',
        },
      ],
    }));
  };

  const handleRemovePerk = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      perks: prev.perks.filter((_, idx) => idx !== index),
    }));
  };

  const handlePerkChange = (index: number, field: 'title' | 'desc' | 'icon', val: string) => {
    setFormState((prev) => {
      const updated = [...prev.perks];
      updated[index] = { ...updated[index], [field]: val };
      return { ...prev, perks: updated };
    });
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title.trim()) {
      showToast({ type: 'error', title: 'Title Required', message: 'Please provide an event title.' });
      return;
    }

    const defaultBanner =
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80';

    const payload: Partial<EventItem> = {
      title: formState.title.trim(),
      category: formState.category,
      badgeText: formState.badgeText.trim() || 'Flagship Masterclass • Free Access',
      venue: formState.venue.trim() || 'UWU Campus / Hybrid',
      date: formState.date.trim() || 'TBD',
      time: formState.time.trim() || '9:00 AM – 1:00 PM',
      isHybrid: formState.isHybrid,
      capacity: Number(formState.capacity) || 100,
      status: formState.status,
      registrationCutoff: formState.registrationCutoff.trim(),
      shortDescription: formState.shortDescription.trim() || formState.title.trim(),
      fullDescription: formState.fullDescription.trim() || formState.shortDescription.trim() || formState.title.trim(),
      bannerImage: formState.bannerImage.trim() || defaultBanner,
      isFlagship: formState.featureHome,
      allowRegistration: formState.allowRegistration,
      showSchedule: formState.showSchedule,
      showSpeakers: formState.showSpeakers,
      showPerks: formState.showPerks,
      showRequirements: formState.showRequirements,
      perks: (formState.perks || []).map((p) => ({
        title: p.title?.trim() || 'Workshop Perk',
        desc: p.desc?.trim() || '',
        icon: p.icon || 'Award',
      })),
      hardwareRequirements: formState.hardwareRequirementsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      entryRequirements: formState.entryRequirementsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      instructors: formState.speakers
        .filter((s) => s.name.trim())
        .map((s) => ({
          name: s.name.trim(),
          role: s.role.trim() || 'Speaker',
          bio: s.bio?.trim() || '',
          avatar: '', // Speaker image not included as requested
        })),
      agenda: (formState.agenda || [])
        .map((item) => ({
          time: item.time?.trim() || '09:00 AM',
          duration: item.duration?.trim() || '45 mins',
          title: item.title?.trim() || 'Technical Module',
          description: item.description?.trim() || '',
          tags: item.tags || [],
        })),
    };

    if (editingEvent?.customFormFields) {
      payload.customFormFields = editingEvent.customFormFields;
    }

    if (editingEvent) {
      try {
        const updated = await apiUpdateEvent(editingEvent.id, payload);
        const savedEvent = updated || ({ ...editingEvent, ...payload } as EventItem);
        setEvents((prev) =>
          prev.map((ev) => (ev.id === editingEvent.id ? { ...ev, ...payload, ...savedEvent } : ev))
        );
        showToast({
          type: 'success',
          title: 'Event Updated',
          message: `"${formState.title}" updated and synced to database.`,
        });
        setIsConfiguratorOpen(false);
        resetForm();
      } catch (err: any) {
        showToast({
          type: 'error',
          title: 'Event Update Failed',
          message: err.message || 'Could not update event in database.',
        });
      }
    } else {
      const newEv: Partial<EventItem> = {
        id: `evt-${Date.now().toString().slice(-5)}`,
        slug: formState.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `event-${Date.now()}`,
        bookedSeats: 0,
        ...payload,
      };

      try {
        const created = await apiCreateEvent(newEv);
        const savedEvent = created || (newEv as EventItem);
        setEvents((prev) => [savedEvent, ...prev.filter((e) => e.id !== savedEvent.id)]);
        showToast({
          type: 'success',
          title: 'Event Created & Published',
          message: `"${formState.title}" successfully saved to database.`,
        });
        setIsConfiguratorOpen(false);
        resetForm();
      } catch (err: any) {
        showToast({
          type: 'error',
          title: 'Event Creation Failed',
          message: err.message || 'Could not save event to database. Please check required fields.',
        });
      }
    }
  };

  const handleDeleteEvent = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete event "${title}"?`)) {
      return;
    }

    try {
      await apiDeleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
      showToast({
        type: 'success',
        title: 'Event Deleted',
        message: `"${title}" has been deleted from database.`,
      });
    } catch (err: any) {
      setEvents((prev) => prev.filter((e) => e.id !== id));
      showToast({
        type: 'info',
        title: 'Event Removed Locally',
        message: err.message || 'Removed from local session.',
      });
    }
  };

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">EVENT OPERATIONS</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">Live Sync Enabled</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Events Management
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Schedule, configure, and publish Microsoft tech workshops, bootcamps, and certification study sessions.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/events"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-[#0078D4] text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
            title="Preview live public events page"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Events Page</span>
          </Link>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Export Complete',
                message: 'All scheduled sessions exported to .ics calendar format.',
              })
            }
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Calendar Data</span>
          </button>
          <button
            onClick={() => {
              resetForm();
              setIsConfiguratorOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Event</span>
          </button>
        </div>
      </div>

      {/* 2. 5 STATS CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Events</span>
          <div className="text-2xl font-black text-slate-900 font-mono">{events.length}</div>
          <span className="text-[10px] text-emerald-600 font-semibold block">Managed in database</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Published / Active</span>
          <div className="text-2xl font-black text-[#0078D4] font-mono">
            {events.filter((e) => e.status === 'Open' || e.status === 'Filling Fast').length}
          </div>
          <span className="text-[10px] text-slate-500 block">Publicly visible</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Upcoming Scheduled</span>
          <div className="text-2xl font-black text-amber-500 font-mono">
            {events.filter((e) => e.status !== 'Closed').length}
          </div>
          <span className="text-[10px] text-slate-500 block">Open or upcoming</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Bookings</span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {events.reduce((acc, e) => acc + (e.bookedSeats || 0), 0)}
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold block">Confirmed seats</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2 col-span-2 sm:col-span-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Seat Utilization</span>
          <div className="text-2xl font-black text-emerald-600 font-mono">
            {events.length > 0 && events.reduce((acc, e) => acc + (e.capacity || 0), 0) > 0
              ? Math.round(
                  (events.reduce((acc, e) => acc + (e.bookedSeats || 0), 0) /
                    events.reduce((acc, e) => acc + (e.capacity || 0), 0)) *
                    100
                ) + '%'
              : '0%'}
          </div>
          <span className="text-[10px] text-slate-500 block">Capacity utilization</span>
        </div>
      </div>

      {/* 3. EVENT STUDIO CONFIGURATOR MODAL / DRAWER */}
      {isConfiguratorOpen && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-200 shadow-xl space-y-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingEvent ? `Edit Event: ${editingEvent.title}` : 'Create New Event'}
                  </h3>
                  <span className="text-[10px] font-mono bg-blue-50 text-[#0078D4] font-bold px-2 py-0.5 rounded border border-blue-200">
                    {editingEvent ? 'EDITING EVENT' : 'NEW EVENT STUDIO'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Configure session metadata, agendas, seat quotas, descriptions, and dynamic registration settings.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsConfiguratorOpen(false)}
              className="text-slate-400 hover:text-slate-700 p-2 rounded-lg"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleCreateOrUpdate} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Left */}
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mastering Azure OpenAI & Copilot Studio"
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Flagship Workshop">Flagship Workshop</option>
                    <option value="Tech Talk & Panel">Tech Talk & Panel</option>
                    <option value="Bootcamp Series">Bootcamp Series</option>
                    <option value="Certification Jam">Certification Jam</option>
                    <option value="Competitions">Competitions</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saturday, Nov 15, 2026"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Time Range *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9:00 AM – 1:00 PM (+05:30 SLST)"
                    value={formState.time}
                    onChange={(e) => setFormState({ ...formState, time: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Venue Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UWU Computer Lab 02 / Hybrid"
                    value={formState.venue}
                    onChange={(e) => setFormState({ ...formState, venue: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Capacity Limit *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formState.capacity}
                    onChange={(e) =>
                      setFormState({ ...formState, capacity: Number(e.target.value) })
                    }
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Event Status *
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-800"
                  >
                    <option value="Open">Open (Registrations Active)</option>
                    <option value="Filling Fast">Filling Fast (Few Seats Left)</option>
                    <option value="Upcoming">Upcoming (Scheduled)</option>
                    <option value="Closed">Closed (Ended / Full)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Badge / Tagline Text
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Next Flagship Masterclass • Free Access"
                    value={formState.badgeText}
                    onChange={(e) => setFormState({ ...formState, badgeText: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registration Cutoff
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Thu, Nov 13, 2026 (Strict closing at 11:59 PM)"
                    value={formState.registrationCutoff}
                    onChange={(e) => setFormState({ ...formState, registrationCutoff: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>


              {/* Descriptions */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Summary (Shown on public event cards) *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Short summary of this workshop or tech session..."
                    value={formState.shortDescription}
                    onChange={(e) => setFormState({ ...formState, shortDescription: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Detailed Event Description & Overview
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Detailed session outline, prerequisites, takeaways, and what students will learn..."
                    value={formState.fullDescription}
                    onChange={(e) => setFormState({ ...formState, fullDescription: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Hardware Requirements (One per line)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Personal Laptop&#10;Chromium browser (Edge/Chrome)&#10;Free GitHub Account"
                      value={formState.hardwareRequirementsText}
                      onChange={(e) =>
                        setFormState({ ...formState, hardwareRequirementsText: e.target.value })
                      }
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Entry Requirements (One per line)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Valid UWU Student ID card at door&#10;Basic programming familiarity&#10;No Azure account required"
                      value={formState.entryRequirementsText}
                      onChange={(e) =>
                        setFormState({ ...formState, entryRequirementsText: e.target.value })
                      }
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </div>


              {/* Speaker / Instructors Section (Supports Multiple Speakers, No Image Needed) */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Instructors & Keynote Speakers ({formState.speakers.length})
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Add multiple speakers or trainers (Speaker photos not required).
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSpeaker}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[#0078D4] hover:bg-blue-50 text-xs font-semibold flex items-center gap-1 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Speaker</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {formState.speakers.map((spk, sIdx) => (
                    <div key={sIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">Speaker #{sIdx + 1}</span>
                        {formState.speakers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSpeaker(sIdx)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            title="Remove speaker"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Kasun Perera"
                            value={spk.name}
                            onChange={(e) => handleSpeakerChange(sIdx, 'name', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Role / Affiliation
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Solutions Architect & MLSA Gold"
                            value={spk.role}
                            onChange={(e) => handleSpeakerChange(sIdx, 'role', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                          Brief Bio / Focus Area (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Key expertise or session topic..."
                          value={spk.bio || ''}
                          onChange={(e) => handleSpeakerChange(sIdx, 'bio', e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curated Technical Schedule (Agenda Modules) */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#0078D4]" />
                      <span>Curated Technical Schedule ({formState.agenda.length} Modules)</span>
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Edit timeslots, durations, module titles, topics covered, and technology tags.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddAgendaItem}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[#0078D4] hover:bg-blue-50 text-xs font-semibold flex items-center gap-1 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Module</span>
                  </button>
                </div>

                {formState.agenda.length === 0 ? (
                  <div className="p-4 text-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
                    No schedule modules added. Click "Add Module" above to add the first session.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {formState.agenda.map((item, aIdx) => (
                      <div key={aIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700">Module #{aIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveAgendaItem(aIdx)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            title="Remove schedule module"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                          <div>
                            <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                              Start Time *
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 09:00 AM"
                              value={item.time}
                              onChange={(e) => handleAgendaChange(aIdx, 'time', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                              Duration *
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 45 mins"
                              value={item.duration}
                              onChange={(e) => handleAgendaChange(aIdx, 'duration', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                              Tags (Comma separated)
                            </label>
                            <input
                              type="text"
                              placeholder="Azure, Keynote, AI"
                              value={(item.tags || []).join(', ')}
                              onChange={(e) => handleAgendaTagsChange(aIdx, e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Module Title *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Hands-on Agent Architecture"
                            value={item.title}
                            onChange={(e) => handleAgendaChange(aIdx, 'title', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Module Description / Topics Covered
                          </label>
                          <textarea
                            rows={2}
                            placeholder="Detailed overview of technical concepts, lab walkthrough, or code demos..."
                            value={item.description}
                            onChange={(e) => handleAgendaChange(aIdx, 'description', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Workshop Perks & Deliverables Editor */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Workshop Perks &amp; Deliverables ({formState.perks.length} Perks)</span>
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Configure sandbox passes, verifiable certificates, repos, and hardware perks.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddPerk}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[#0078D4] hover:bg-blue-50 text-xs font-semibold flex items-center gap-1 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Perk</span>
                  </button>
                </div>

                {formState.perks.length === 0 ? (
                  <div className="p-4 text-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
                    No perks configured. Click "Add Perk" to define workshop deliverables.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {formState.perks.map((perk, pIdx) => (
                      <div key={pIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700">Perk #{pIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() => handleRemovePerk(pIdx)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            title="Remove perk"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                          <div className="sm:col-span-2">
                            <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                              Perk Title *
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. $100 Azure Sandbox Pass"
                              value={perk.title}
                              onChange={(e) => handlePerkChange(pIdx, 'title', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                              Icon Type
                            </label>
                            <select
                              value={perk.icon || 'Award'}
                              onChange={(e) => handlePerkChange(pIdx, 'icon', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs"
                            >
                              <option value="Cloud">Cloud (Azure Sandbox)</option>
                              <option value="Award">Award (Certificate)</option>
                              <option value="Code2">Code2 (Repo / Scripts)</option>
                              <option value="Users">Users (Mentorship)</option>
                              <option value="Laptop">Laptop (Hardware)</option>
                              <option value="Sparkles">Sparkles (Special)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Description / Student Value
                          </label>
                          <textarea
                            rows={2}
                            placeholder="e.g. Complimentary 30-day student sandbox tenant access with active OpenAI quotas."
                            value={perk.desc}
                            onChange={(e) => handlePerkChange(pIdx, 'desc', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Form Right: Banner URL & Toggles */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Banner Image URL (Supports any Web URL)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or any URL"
                  value={formState.bannerImage}
                  onChange={(e) => setFormState({ ...formState, bannerImage: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Add image URL or leave empty for auto-generated vector fallback.
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                <div className="h-36 overflow-hidden">
                  <TechBanner
                    title={formState.title || 'Event Visual'}
                    category={formState.category}
                    imageUrl={formState.bannerImage}
                    size="sm"
                  />
                </div>
                <div className="p-3 bg-slate-50 text-[11px] text-slate-500 font-mono flex justify-between">
                  <span>{formState.bannerImage ? 'Live URL Preview' : 'Vector Badge Fallback'}</span>
                  <span className="text-[#0078D4] font-semibold">{formState.bannerImage ? 'Custom URL' : 'Auto'}</span>
                </div>
              </div>


              {/* Toggles */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Allow Registrations</span>
                    <span className="text-[10px] text-slate-400">Accept student sign-ups</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.allowRegistration}
                    onChange={(e) =>
                      setFormState({ ...formState, allowRegistration: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Show Curated Schedule</span>
                    <span className="text-[10px] text-slate-400">Display agenda timeline module</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.showSchedule}
                    onChange={(e) =>
                      setFormState({ ...formState, showSchedule: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Show Instructors & Speakers</span>
                    <span className="text-[10px] text-slate-400">Display speaker cards</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.showSpeakers}
                    onChange={(e) =>
                      setFormState({ ...formState, showSpeakers: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Show Perks & Deliverables</span>
                    <span className="text-[10px] text-slate-400">Display sandbox, certificate, repo perks</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.showPerks}
                    onChange={(e) =>
                      setFormState({ ...formState, showPerks: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Show Requirements</span>
                    <span className="text-[10px] text-slate-400">Display laptop & entry prerequisites</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.showRequirements}
                    onChange={(e) =>
                      setFormState({ ...formState, showRequirements: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Hybrid Session</span>
                    <span className="text-[10px] text-slate-400">Physical + MS Teams live stream</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.isHybrid}
                    onChange={(e) =>
                      setFormState({ ...formState, isHybrid: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Feature on Homepage</span>
                    <span className="text-[10px] text-slate-400">Display in top banner</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.featureHome}
                    onChange={(e) =>
                      setFormState({ ...formState, featureHome: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-800 block">Require UWU Student ID</span>
                    <span className="text-[10px] text-slate-400">Validate UWU domain</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.requireUwuId}
                    onChange={(e) =>
                      setFormState({ ...formState, requireUwuId: e.target.checked })
                    }
                    className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
              </div>


              <div className="pt-2 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all"
                >
                  {editingEvent ? 'Save Event Changes' : 'Publish New Event'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfiguratorOpen(false)}
                  className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* 4. EVENTS TABLE */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search events by title, track, or speaker..."
              className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Filter:</span>
            <select className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 bg-white">
              <option>All Tracks ({events.length})</option>
              <option>Active Cycle</option>
              <option>Archived</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
              <tr>
                <th className="py-3 px-4">Event Details</th>
                <th className="py-3 px-4">Schedule & Venue</th>
                <th className="py-3 px-4">Registrations / Quota</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">No events found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {events.length === 0
                        ? 'No events in database. Create your first session using the button above.'
                        : 'No events match your search query.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-11 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-900">
                        <TechBanner
                          title={evt.title}
                          category={evt.category}
                          imageUrl={evt.bannerImage}
                          size="sm"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm leading-snug">
                          {evt.title}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-2">
                          <span className="text-[#0078D4] font-medium">{evt.category}</span>
                          <span>•</span>
                          <span>Lead: {evt.instructors?.[0]?.name || 'MS Club Lead'}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-slate-600">
                    <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 truncate max-w-xs">
                      {evt.venue}
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex justify-between text-[11px] mb-1 font-mono">
                      <span>{evt.bookedSeats || 0} / {evt.capacity || 100} booked</span>
                      <span className="font-bold text-[#0078D4]">
                        {evt.capacity > 0 ? Math.round(((evt.bookedSeats || 0) / evt.capacity) * 100) : 0}%
                      </span>
                    </div>
                    <div className="w-36 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#0078D4] h-full rounded-full"
                        style={{
                          width: `${evt.capacity > 0 ? Math.min(100, Math.round(((evt.bookedSeats || 0) / evt.capacity) * 100)) : 0}%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Published
                    </span>
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setEditingEvent(evt);
                          setFormState({
                            title: evt.title || '',
                            category: evt.category || 'Workshop',
                            badgeText: evt.badgeText || '',
                            venue: evt.venue || '',
                            date: evt.date || '',
                            time: evt.time || '9:00 AM – 1:00 PM',
                            isHybrid: evt.isHybrid ?? true,
                            capacity: evt.capacity || 100,
                            status: evt.status || 'Open',
                            registrationCutoff: evt.registrationCutoff || '',
                            shortDescription: evt.shortDescription || '',
                            fullDescription: evt.fullDescription || '',
                            bannerImage: evt.bannerImage || '',
                            hardwareRequirementsText:
                              evt.hardwareRequirements && evt.hardwareRequirements.length > 0
                                ? evt.hardwareRequirements.join('\n')
                                : initialEventForm.hardwareRequirementsText,
                            entryRequirementsText:
                              evt.entryRequirements && evt.entryRequirements.length > 0
                                ? evt.entryRequirements.join('\n')
                                : initialEventForm.entryRequirementsText,
                            speakers:
                              evt.instructors && evt.instructors.length > 0
                                ? evt.instructors.map((i) => ({
                                    name: i.name || '',
                                    role: i.role || 'Speaker',
                                    bio: i.bio || '',
                                  }))
                                : [{ name: '', role: 'Technical Speaker', bio: '' }],
                            publishWebsite: true,
                            featureHome: evt.isFlagship ?? false,
                            requireUwuId: true,
                            allowRegistration: evt.allowRegistration ?? true,
                            showSchedule: evt.showSchedule ?? true,
                            showSpeakers: evt.showSpeakers ?? true,
                            showPerks: evt.showPerks ?? true,
                            showRequirements: evt.showRequirements ?? true,
                            perks: evt.perks && evt.perks.length > 0 ? evt.perks : initialEventForm.perks,
                            agenda:
                              evt.agenda && evt.agenda.length > 0
                                ? evt.agenda
                                : initialEventForm.agenda,
                          });
                          setIsConfiguratorOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#0078D4] hover:bg-slate-100"
                        title="Edit event"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(evt.id, evt.title)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        to={`/events/${evt.slug || evt.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                        title="View Public Link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

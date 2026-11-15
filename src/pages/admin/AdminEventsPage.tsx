import React, { useState } from 'react';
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
} from 'lucide-react';
import { EVENTS_DATA } from '../../data/eventsData';
import { useNotification } from '../../context/NotificationContext';
import { EventItem } from '../../types';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminEventsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [events, setEvents] = useState<EventItem[]>(EVENTS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  const [formState, setFormState] = useState({
    title: 'Mastering Azure OpenAI & Copilot Studio',
    category: 'Workshop',
    venue: 'UWU Computer Lab 02 & MS Teams',
    date: 'Saturday, Nov 15, 2026',
    time: '9:00 AM – 1:00 PM',
    capacity: 120,
    bannerImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    publishWebsite: true,
    featureHome: true,
    requireUwuId: true,
  });

  const handleCreateOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingEvent.id
            ? {
                ...ev,
                title: formState.title,
                category: formState.category as EventItem['category'],
                venue: formState.venue,
                date: formState.date,
                capacity: formState.capacity,
                bannerImage: formState.bannerImage,
              }
            : ev
        )
      );
    }
    showToast({
      type: 'success',
      title: 'Event Published to Production',
      message: `"${formState.title}" updated with custom banner and synced to Azure CDN.`,
    });
    setIsConfiguratorOpen(false);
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
              setEditingEvent(null);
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
          <div className="text-2xl font-black text-slate-900 font-mono">18</div>
          <span className="text-[10px] text-emerald-600 font-semibold block">+2 this month</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Published / Active</span>
          <div className="text-2xl font-black text-[#0078D4] font-mono">6</div>
          <span className="text-[10px] text-slate-500 block">Publicly visible</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Upcoming Scheduled</span>
          <div className="text-2xl font-black text-amber-500 font-mono">4</div>
          <span className="text-[10px] text-slate-500 block">Next 30 calendar days</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Attendance</span>
          <div className="text-2xl font-black text-slate-900 font-mono">1,840</div>
          <span className="text-[10px] text-emerald-600 font-semibold block">+14.2% velocity</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2 col-span-2 sm:col-span-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Conversion Rate</span>
          <div className="text-2xl font-black text-emerald-600 font-mono">91.4%</div>
          <span className="text-[10px] text-slate-500 block">Seat booking to turn-out</span>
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
                  <h3 className="text-lg font-bold text-slate-900">Event Studio & Configurator</h3>
                  <span className="text-[10px] font-mono bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200">
                    DRAFTING IN-PROGRESS
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Configure session metadata, agendas, seat quotas, and dynamic application links.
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
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
                  >
                    <option>Flagship Workshop</option>
                    <option>Tech Talk & Panel</option>
                    <option>Bootcamp Series</option>
                    <option>Certification Jam</option>
                    <option>Competitions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Date & Time Range *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Physical / Hybrid Venue *
                  </label>
                  <input
                    type="text"
                    required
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
                    value={formState.capacity}
                    onChange={(e) =>
                      setFormState({ ...formState, capacity: Number(e.target.value) })
                    }
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Connected Registration Form
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 flex-1 truncate">
                      Azure OpenAI Masterclass (v3)
                    </span>
                    <Link
                      to="/admin/form-builder"
                      className="text-xs font-semibold text-[#0078D4] hover:underline whitespace-nowrap"
                    >
                      Configure
                    </Link>
                  </div>
                </div>
              </div>

              {/* Agenda Modules */}
              <div className="pt-2 space-y-2">
                <span className="text-xs font-bold text-slate-800 block">
                  Structured Session Timeline / Agenda (4 modules)
                </span>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span>01: Azure OpenAI Architecture & LLM Foundations</span>
                    <span className="text-slate-400 font-mono">60 mins</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span>02: Hands-on: Retrieval-Augmented Generation (RAG) Pipelines</span>
                    <span className="text-slate-400 font-mono">75 mins</span>
                  </div>
                </div>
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
                  <span className="font-semibold text-slate-800">Publish to Website</span>
                  <input
                    type="checkbox"
                    checked={formState.publishWebsite}
                    onChange={(e) =>
                      setFormState({ ...formState, publishWebsite: e.target.checked })
                    }
                    className="rounded text-[#0078D4]"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">Feature on Homepage</span>
                  <input
                    type="checkbox"
                    checked={formState.featureHome}
                    onChange={(e) =>
                      setFormState({ ...formState, featureHome: e.target.checked })
                    }
                    className="rounded text-[#0078D4]"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">Require UWU Student ID</span>
                  <input
                    type="checkbox"
                    checked={formState.requireUwuId}
                    onChange={(e) =>
                      setFormState({ ...formState, requireUwuId: e.target.checked })
                    }
                    className="rounded text-[#0078D4]"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all"
                >
                  Save & Publish Event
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
              <option>All Tracks (18)</option>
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
              {filteredEvents.map((evt) => (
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
                          <span>Lead: {evt.instructors[0]?.name || 'MS Club Lead'}</span>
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
                      <span>{evt.bookedSeats} / {evt.capacity} booked</span>
                      <span className="font-bold text-[#0078D4]">
                        {Math.round((evt.bookedSeats / evt.capacity) * 100)}%
                      </span>
                    </div>
                    <div className="w-36 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#0078D4] h-full rounded-full"
                        style={{
                          width: `${Math.min(100, Math.round((evt.bookedSeats / evt.capacity) * 100))}%`,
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
                            title: evt.title,
                            category: evt.category,
                            venue: evt.venue,
                            date: evt.date,
                            time: '9:00 AM – 1:00 PM',
                            capacity: evt.capacity,
                            bannerImage: evt.bannerImage || '',
                            publishWebsite: true,
                            featureHome: true,
                            requireUwuId: true,
                          });
                          setIsConfiguratorOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#0078D4] hover:bg-slate-100"
                        title="Edit event"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        to={`/events/${evt.slug}`}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                        title="View Public Link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

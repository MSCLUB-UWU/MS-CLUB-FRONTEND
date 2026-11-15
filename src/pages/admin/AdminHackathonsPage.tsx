import React, { useState } from 'react';
import {
  Trophy,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Users,
  Calendar,
  Sparkles,
  Award,
  Edit,
  ExternalLink,
  ChevronRight,
  Shield,
  Layers,
  X,
  Trash2,
  Check,
  Eye,
  MapPin,
} from 'lucide-react';
import { INITIAL_HACKATHON_TEAMS } from '../../data/registrationsData';
import { HACKATHONS_DATA } from '../../data/hackathonsData';
import { HackathonItem, HackathonTrack } from '../../types';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminHackathonsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [hackathonsList, setHackathonsList] = useState<HackathonItem[]>(HACKATHONS_DATA);
  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(HACKATHONS_DATA[0].id);

  const currentHackathon =
    hackathonsList.find((h) => h.id === selectedHackathonId) || hackathonsList[0];

  const [squads, setSquads] = useState(INITIAL_HACKATHON_TEAMS);
  const [searchTerm, setSearchTerm] = useState('');
  const [bannerUrl, setBannerUrl] = useState(
    currentHackathon.bannerImage ||
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
  );

  // Modal State for New Hackathon
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newHackathon, setNewHackathon] = useState({
    name: '',
    edition: 'National Hackathon Edition',
    theme: '',
    tagline: '',
    timelineRange: 'Mar 15 - 17, 2027',
    registrationCutoff: 'Mar 01, 2027 • 23:59 SLST',
    venue: 'UWU Main Auditorium, Badulla',
    teamSizeMin: 3,
    teamSizeMax: 5,
    grandPrize: 'LKR 150,000',
    totalPool: 'LKR 300,000+',
    azureCredits: '$3,000 USD Value',
    status: 'Registration Open' as 'Registration Open' | 'Upcoming' | 'Completed',
    bannerImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    tracksCount: 3,
  });

  // Track Editor Modal
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [tracksState, setTracksState] = useState<HackathonTrack[]>(currentHackathon.tracks);
  const [newTrackTitle, setNewTrackTitle] = useState('');
  const [newTrackDesc, setNewTrackDesc] = useState('');
  const [newTrackTags, setNewTrackTags] = useState('Azure AI, Cloud');

  const handleSelectHackathon = (id: string) => {
    setSelectedHackathonId(id);
    const target = hackathonsList.find((h) => h.id === id);
    if (target) {
      setBannerUrl(target.bannerImage || '');
      setTracksState(target.tracks);
    }
  };

  const handleCreateHackathon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHackathon.name || !newHackathon.theme) {
      showToast({
        type: 'error',
        title: 'Missing Required Fields',
        message: 'Please provide Hackathon Name and Theme.',
      });
      return;
    }

    const newId = `hack-${Date.now().toString().slice(-5)}`;
    const createdItem: HackathonItem = {
      id: newId,
      name: newHackathon.name,
      edition: newHackathon.edition,
      theme: newHackathon.theme,
      tagline: newHackathon.tagline || newHackathon.theme,
      timelineRange: newHackathon.timelineRange,
      registrationCutoff: newHackathon.registrationCutoff,
      venue: newHackathon.venue,
      teamSizeMin: Number(newHackathon.teamSizeMin),
      teamSizeMax: Number(newHackathon.teamSizeMax),
      grandPrize: newHackathon.grandPrize,
      totalPool: newHackathon.totalPool,
      azureCredits: newHackathon.azureCredits,
      status: newHackathon.status,
      bannerImage: newHackathon.bannerImage,
      daysRemaining: 45,
      hoursRemaining: 10,
      minsRemaining: 0,
      secsRemaining: 0,
      tracks: [
        {
          id: `${newId}-t1`,
          number: 'TRACK 01',
          title: 'Intelligent Enterprise Solutions',
          description: 'Leverage Azure AI services to automate core operations.',
          tags: ['Azure AI', 'Cloud', 'Microservices'],
          icon: 'Sparkles',
          registeredSquads: 0,
        },
        {
          id: `${newId}-t2`,
          number: 'TRACK 02',
          title: 'Climate & Agritech Innovation',
          description: 'Precision agriculture and resource monitoring networks.',
          tags: ['IoT Hub', 'Computer Vision'],
          icon: 'Sprout',
          registeredSquads: 0,
        },
      ],
      timeline: [
        { step: '01', date: 'TBD', title: 'Registration Opens', description: 'Online submissions open to squads.' },
        { step: '02', date: 'TBD', title: 'Proposal Deadline', description: 'Cutoff for initial project concepts.' },
        { step: '03', date: 'TBD', title: 'Finale Marathon', description: 'Live coding sprint and jury pitch.' },
      ],
      prizes: [
        {
          place: '1st Place Champions',
          badge: 'GRAND CHAMPION',
          title: 'National Trophy',
          amount: newHackathon.grandPrize,
          perks: ['Microsoft Devices', '$2,000 Azure Credits', 'Fast-Track Incubation'],
          sponsor: 'Sponsored by MS Club Ecosystem',
          isGrand: true,
        },
        {
          place: '1st Runner-Up',
          badge: '2ND PLACE',
          title: 'Silver Accolade',
          amount: 'LKR 80,000',
          perks: ['$1,000 Azure Credits', 'Merit Plaques'],
          sponsor: 'Sponsored by Azure Engineering',
        },
      ],
      faqs: [
        {
          question: 'Who can register for this hackathon?',
          answer: 'All enrolled undergraduate students across UGC-recognized Sri Lankan universities.',
        },
      ],
    };

    setHackathonsList([createdItem, ...hackathonsList]);
    setSelectedHackathonId(newId);
    setBannerUrl(createdItem.bannerImage || '');
    setTracksState(createdItem.tracks);
    setIsCreateModalOpen(false);

    showToast({
      type: 'success',
      title: 'Hackathon Created!',
      message: `"${createdItem.name}" has been published to the competition system.`,
    });
  };

  const handleAddTrack = () => {
    if (!newTrackTitle) {
      showToast({ type: 'warning', title: 'Missing Title', message: 'Enter a track title.' });
      return;
    }
    const trackNum = `TRACK 0${tracksState.length + 1}`;
    const newTrack: HackathonTrack = {
      id: `track-${Date.now()}`,
      number: trackNum,
      title: newTrackTitle,
      description: newTrackDesc || 'Building specialized solutions using Microsoft technologies.',
      tags: newTrackTags.split(',').map((s) => s.trim()),
      icon: 'Sparkles',
      registeredSquads: 0,
    };
    const updated = [...tracksState, newTrack];
    setTracksState(updated);
    setNewTrackTitle('');
    setNewTrackDesc('');

    // Update in list
    setHackathonsList((prev) =>
      prev.map((h) => (h.id === selectedHackathonId ? { ...h, tracks: updated } : h))
    );
    showToast({ type: 'success', title: 'Track Added', message: `Added ${trackNum}: ${newTrackTitle}` });
  };

  const handleRemoveTrack = (trackId: string) => {
    const updated = tracksState.filter((t) => t.id !== trackId);
    setTracksState(updated);
    setHackathonsList((prev) =>
      prev.map((h) => (h.id === selectedHackathonId ? { ...h, tracks: updated } : h))
    );
    showToast({ type: 'info', title: 'Track Removed', message: 'Track deleted from this competition.' });
  };

  const filteredSquads = squads.filter(
    (s) =>
      s.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.leaderName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">COMPETITIONS PLATFORM</span>
            <span>•</span>
            <span className="text-slate-600 font-semibold">{hackathonsList.length} Competitions Managed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Hackathon &amp; Competition Management
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Configure flagship hackathons, manage problem tracks, squad quotas, mentor pools, and evaluation rubrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Export Generated',
                message: `${currentHackathon.name}-Squads-Master.csv exported.`,
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Roster (CSV)</span>
          </button>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Hackathon</span>
          </button>
        </div>
      </div>

      {/* 2. COMPETITION PICKER TABS */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 overflow-x-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider shrink-0 pl-2">
            Active Edition:
          </span>
          <div className="flex items-center gap-1.5">
            {hackathonsList.map((h) => {
              const isActive = h.id === selectedHackathonId;
              return (
                <button
                  key={h.id}
                  onClick={() => handleSelectHackathon(h.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#0078D4] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span>{h.name}</span>
                  {h.status === 'Registration Open' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  )}
                  {h.status === 'Completed' && (
                    <Award className="w-3 h-3 text-amber-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="text-xs font-bold text-[#0078D4] hover:underline flex items-center gap-1 shrink-0 pr-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Edition</span>
        </button>
      </div>

      {/* 3. ACTIVE COMPETITION HERO DARK BOX */}
      <div className="bg-[#0B1426] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                currentHackathon.status === 'Registration Open'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : currentHackathon.status === 'Upcoming'
                  ? 'bg-blue-500/20 text-cyan-300 border-blue-500/30'
                  : 'bg-slate-800 text-amber-300 border-slate-700'
              }`}>
                {(currentHackathon.status || 'Active').toUpperCase()}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {currentHackathon.edition}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {currentHackathon.name}: {currentHackathon.theme}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {currentHackathon.tagline}
            </p>
            <div className="text-xs font-mono text-cyan-400 pt-1 flex items-center gap-3">
              <span>Timeline: <strong>{currentHackathon.timelineRange}</strong></span>
              <span>•</span>
              <span>Cutoff: <strong>{currentHackathon.registrationCutoff}</strong></span>
            </div>
          </div>

          {/* 3 Metric Pills */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Prize Pool</span>
              <div className="text-sm sm:text-base font-bold text-amber-300 font-mono mt-0.5 truncate">
                {currentHackathon.totalPool}
              </div>
              <span className="text-[10px] text-cyan-400 font-mono">Guaranteed</span>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Team Size</span>
              <div className="text-sm sm:text-base font-bold text-emerald-400 font-mono mt-0.5">
                {currentHackathon.teamSizeMin}–{currentHackathon.teamSizeMax}
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Members/sq</span>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Azure Credits</span>
              <div className="text-sm sm:text-base font-bold text-cyan-300 font-mono mt-0.5">
                {currentHackathon.azureCredits.split(' ')[0]}
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Sponsorship</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. 2-COLUMN CONFIG & ROSTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Configuration & Rules Studio */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">
                Configuration &amp; Rules Studio
              </h3>
              <span className="text-[10px] font-mono text-slate-400">CONFIG-{currentHackathon.id.toUpperCase()}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-500 block mb-1">Official Hackathon Campaign Title</label>
                <input
                  type="text"
                  value={currentHackathon.name}
                  onChange={(e) => {
                    const newName = e.target.value;
                    setHackathonsList((prev) =>
                      prev.map((h) => (h.id === selectedHackathonId ? { ...h, name: newName } : h))
                    );
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Campaign Banner Image URL</label>
                <input
                  type="url"
                  placeholder="Paste banner image URL (e.g. https://...)"
                  value={bannerUrl}
                  onChange={(e) => {
                    setBannerUrl(e.target.value);
                    setHackathonsList((prev) =>
                      prev.map((h) =>
                        h.id === selectedHackathonId ? { ...h, bannerImage: e.target.value } : h
                      )
                    );
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>

              {/* Real-time Banner Preview */}
              <div className="h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 relative">
                <TechBanner
                  title={currentHackathon.name}
                  category={currentHackathon.edition}
                  imageUrl={bannerUrl}
                  size="sm"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Theme &amp; Focus Mandate</label>
                <div className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 text-[#0078D4] font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{currentHackathon.theme}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-500 block mb-1">Registration Window</label>
                  <div className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-mono text-[11px]">
                    {currentHackathon.timelineRange}
                  </div>
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">Sprint Finals Campus</label>
                  <div className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-[11px] truncate">
                    {currentHackathon.venue.split(',')[0]}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Team Size Boundaries</label>
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 flex justify-between font-mono text-xs">
                  <span>Permitted members per squad:</span>
                  <span className="font-bold text-slate-900">
                    Min {currentHackathon.teamSizeMin} / Max {currentHackathon.teamSizeMax}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Prize Pool Builder */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Prize Pool Breakdown</span>
              </h3>
              <span className="text-xs font-mono font-bold text-emerald-600">
                {currentHackathon.totalPool}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {currentHackathon.prizes.map((p, idx) => (
                <div
                  key={p.place}
                  className={`p-3 rounded-2xl border flex items-center justify-between ${
                    idx === 0 ? 'bg-amber-50/70 border-amber-200' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-700 block">
                      {p.badge || p.place}
                    </span>
                    <strong className="text-slate-900">{p.title || p.place}</strong>
                  </div>
                  <span className="font-extrabold text-slate-900 font-mono">{p.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Active Tracks & Squad Roster */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Problem Tracks */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">
                Active Problem Tracks ({tracksState.length} Tracks)
              </h3>
              <button
                onClick={() => setIsTrackModalOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0078D4] hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add / Manage Tracks</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {tracksState.map((track) => (
                <div
                  key={track.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 relative group"
                >
                  <div className="flex justify-between font-mono text-[10px] font-bold">
                    <span className="text-[#0078D4]">{track.number}</span>
                    <span className="text-slate-400">
                      {track.registeredSquads !== undefined ? `${track.registeredSquads} Squads` : 'Active'}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900">{track.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-snug">{track.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {track.tags.map((t) => (
                      <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registered Squads Roster Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Registered Squads Roster
                </h3>
                <p className="text-[11px] text-slate-400">
                  Showing squads registered for {currentHackathon.name}
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search squad or leader..."
                  className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                  <tr>
                    <th className="py-2.5 px-3">Squad ID &amp; Name</th>
                    <th className="py-2.5 px-3">Track</th>
                    <th className="py-2.5 px-3">Team Leader</th>
                    <th className="py-2.5 px-3">Size</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filteredSquads.map((squad) => (
                    <tr key={squad.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-3">
                        <span className="font-bold text-slate-900 block">{squad.teamName}</span>
                        <span className="text-[10px] font-mono text-cyan-600">{squad.id}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[11px] text-[#0078D4]">{squad.trackName.split('&')[0]}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        <div className="text-slate-900">{squad.leaderName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{squad.leaderRegNo}</div>
                      </td>
                      <td className="py-3 px-3 font-mono">
                        {squad.membersCount} / {currentHackathon.teamSizeMax || 5}
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {squad.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 5. MODAL: CREATE NEW HACKATHON */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-slate-200 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#0078D4]" />
                <h3 className="text-lg font-bold text-slate-900">
                  Create New Hackathon Edition
                </h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateHackathon} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Hackathon Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UWU AI Sprint 2027"
                    value={newHackathon.name}
                    onChange={(e) => setNewHackathon({ ...newHackathon, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Edition / Subtitle *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 36-Hour National Sprint"
                    value={newHackathon.edition}
                    onChange={(e) => setNewHackathon({ ...newHackathon, edition: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Theme / Primary Focus *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Autonomous Edge AI & Sustainable Agriculture"
                  value={newHackathon.theme}
                  onChange={(e) => setNewHackathon({ ...newHackathon, theme: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Tagline / Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Inspiring summary for student innovators..."
                  value={newHackathon.tagline}
                  onChange={(e) => setNewHackathon({ ...newHackathon, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Timeline Range</label>
                  <input
                    type="text"
                    value={newHackathon.timelineRange}
                    onChange={(e) => setNewHackathon({ ...newHackathon, timelineRange: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Cutoff Date</label>
                  <input
                    type="text"
                    value={newHackathon.registrationCutoff}
                    onChange={(e) => setNewHackathon({ ...newHackathon, registrationCutoff: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status</label>
                  <select
                    value={newHackathon.status}
                    onChange={(e) =>
                      setNewHackathon({
                        ...newHackathon,
                        status: e.target.value as 'Registration Open' | 'Upcoming' | 'Completed',
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium"
                  >
                    <option value="Registration Open">Registration Open</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Total Prize Pool</label>
                  <input
                    type="text"
                    value={newHackathon.totalPool}
                    onChange={(e) => setNewHackathon({ ...newHackathon, totalPool: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Team Size (Min–Max)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={newHackathon.teamSizeMin}
                      onChange={(e) => setNewHackathon({ ...newHackathon, teamSizeMin: Number(e.target.value) })}
                      className="w-full px-2 py-2 rounded-xl border border-slate-200 bg-white text-center"
                    />
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={newHackathon.teamSizeMax}
                      onChange={(e) => setNewHackathon({ ...newHackathon, teamSizeMax: Number(e.target.value) })}
                      className="w-full px-2 py-2 rounded-xl border border-slate-200 bg-white text-center"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Azure Credits Pool</label>
                  <input
                    type="text"
                    value={newHackathon.azureCredits}
                    onChange={(e) => setNewHackathon({ ...newHackathon, azureCredits: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Banner Image URL</label>
                <input
                  type="url"
                  value={newHackathon.bannerImage}
                  onChange={(e) => setNewHackathon({ ...newHackathon, bannerImage: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold shadow-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish Hackathon</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. MODAL: TRACKS STUDIO */}
      {isTrackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Manage Problem Tracks ({currentHackathon.name})
              </h3>
              <button
                onClick={() => setIsTrackModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current tracks list */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {tracksState.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-mono text-[10px] text-[#0078D4] font-bold block">{t.number}</span>
                    <strong className="text-slate-900">{t.title}</strong>
                  </div>
                  <button
                    onClick={() => handleRemoveTrack(t.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                    title="Remove Track"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add new track form */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-slate-800 block">Add New Problem Track</span>
              <input
                type="text"
                placeholder="Track Title (e.g. FinTech & Decentralized Wallets)"
                value={newTrackTitle}
                onChange={(e) => setNewTrackTitle(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
              <input
                type="text"
                placeholder="Short Description..."
                value={newTrackDesc}
                onChange={(e) => setNewTrackDesc(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
              <input
                type="text"
                placeholder="Tags separated by comma (e.g. Azure Functions, Cosmos DB)"
                value={newTrackTags}
                onChange={(e) => setNewTrackTags(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
              />
              <button
                type="button"
                onClick={handleAddTrack}
                className="w-full py-2 rounded-lg bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold"
              >
                + Add Track to Competition
              </button>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsTrackModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

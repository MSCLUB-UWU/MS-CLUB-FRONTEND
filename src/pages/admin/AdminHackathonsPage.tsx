import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  FileText,
  HelpCircle,
  AlertCircle,
  Info,
  DollarSign,
  Tag,
  ListPlus,
  Sliders,
  RefreshCw,
  Printer,
  FileSpreadsheet,
  UserCheck,
  GraduationCap,
  Table,
  CreditCard,
  Upload,
} from 'lucide-react';
import { INITIAL_HACKATHON_TEAMS } from '../../data/registrationsData';
import { HACKATHONS_DATA } from '../../data/hackathonsData';
import {
  HackathonItem,
  HackathonTrack,
  HackathonPrize,
  HackathonTimelineItem,
  HackathonWinner,
  HackathonTeamRecord,
} from '../../types';
import {
  formatEventTimelineRange,
  formatRegistrationCutoffLabel,
  getHackathonCountdown,
  toDateInputValue,
  toDateTimeLocalValue,
} from '../../utils/countdown';
import {
  apiGetHackathons,
  apiCreateHackathon,
  apiUpdateHackathon,
  apiDeleteHackathon,
  apiGetAllRegistrations,
  apiGetFormSchemas,
  apiUpdateRegistrationStatus,
  apiDeleteRegistration,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';
import { downloadPassFile, EventPassData } from '../../utils/passGenerator';
import {
  exportHackathonSquadsToExcel,
  exportSingleSquadToExcel,
  CORE_COLUMN_OPTIONS,
  ColumnDefinition,
} from '../../utils/excelExporter';

export type HackathonEditorTab =
  | 'general'
  | 'sections'
  | 'tracks'
  | 'timeline'
  | 'prizes'
  | 'perks'
  | 'faqs'
  | 'form';

const DEFAULT_HACKATHON_PERKS = [
  {
    title: '$200 Azure Cloud Passports',
    desc: 'Direct Microsoft Azure subscription passes for each accepted team member to build scalable prototypes.',
    icon: 'Cloud',
  },
  {
    title: 'National Innovation Certificate',
    desc: 'Officially verified MS Club & UWU certificate celebrating participation & prototype milestones.',
    icon: 'Award',
  },
  {
    title: 'Industry Mentorship Sessions',
    desc: '1-on-1 virtual design reviews with Microsoft MVPs and senior cloud engineers.',
    icon: 'Users',
  },
];

const DEFAULT_HACKATHON_TRACKS: HackathonTrack[] = [
  {
    id: 'track-1',
    number: 'TRACK 01',
    title: 'Intelligent Enterprise Solutions',
    description: 'Leverage Azure OpenAI and Cognitive Services to build autonomous agents, workflow automation, and enterprise assistants.',
    tags: ['Azure AI', 'Cloud', 'Microservices'],
    icon: 'Sparkles',
    registeredSquads: 0,
  },
  {
    id: 'track-2',
    number: 'TRACK 02',
    title: 'Climate & Agritech Innovation',
    description: 'Precision agriculture, real-time climate monitoring, and smart IoT telemetry networks on Azure IoT Hub.',
    tags: ['IoT Hub', 'Computer Vision', 'Green Tech'],
    icon: 'Sprout',
    registeredSquads: 0,
  },
];

const DEFAULT_HACKATHON_TIMELINE: HackathonTimelineItem[] = [
  {
    step: '01',
    date: 'Mar 01, 2027',
    title: 'Registration Opens',
    description: 'Online submissions open to undergraduate squads nationwide.',
    active: true,
  },
  {
    step: '02',
    date: 'Mar 15, 2027',
    title: 'Proposal Deadline',
    description: 'Cutoff for initial project concepts, architecture diagrams, and squad profiles.',
  },
  {
    step: '03',
    date: 'Mar 22, 2027',
    title: 'Grand Finale Marathon',
    description: '36-hour physical hackathon sprint and live executive pitching at UWU.',
    flagship: true,
  },
];

const DEFAULT_HACKATHON_PRIZES: HackathonPrize[] = [
  {
    place: '1st Place Champions',
    badge: 'GRAND CHAMPION',
    title: 'National Trophy & Direct Incubation',
    amount: 'LKR 150,000',
    perks: ['Microsoft Surface Hardware', '$2,000 Azure Sponsorship', 'Fast-Track Incubation'],
    sponsor: 'Sponsored by MS Club Ecosystem',
    isGrand: true,
  },
  {
    place: '1st Runner-Up',
    badge: '2ND PLACE',
    title: 'Silver Accolade',
    amount: 'LKR 80,000',
    perks: ['$1,000 Azure Sponsorship', 'Merit Plaques'],
    sponsor: 'Sponsored by Azure Engineering',
  },
  {
    place: '2nd Runner-Up',
    badge: '3RD PLACE',
    title: 'Bronze Accolade',
    amount: 'LKR 40,000',
    perks: ['$500 Azure Sponsorship', 'Merit Plaques'],
    sponsor: 'Sponsored by Microsoft Student Ambassadors',
  },
];

const DEFAULT_HACKATHON_FAQS = [
  {
    question: 'Who can register for this hackathon?',
    answer: 'All enrolled undergraduate students across UGC-recognized Sri Lankan universities with a valid student ID or university email.',
  },
  {
    question: 'How many members can be in a team?',
    answer: 'Teams must consist of 3 to 5 members. Cross-faculty and cross-university multidisciplinary collaborations are strongly encouraged.',
  },
  {
    question: 'Do we get free Azure cloud credits?',
    answer: 'Yes! Approved shortlisted squads will receive dedicated Microsoft Azure sponsorship passes with OpenAI and Cognitive Services quotas.',
  },
];

const DEFAULT_HACKATHON_FORM_FIELDS = [
  {
    id: 'github_profile',
    type: 'short_text',
    label: 'Lead Developer GitHub / Portfolio URL',
    placeholder: 'https://github.com/your-username',
    required: true,
  },
  {
    id: 'solution_category',
    type: 'dropdown',
    label: 'Primary Azure Domain',
    placeholder: 'Select main service category',
    required: true,
    options: [
      'Azure OpenAI & Copilot Studio',
      'Azure IoT Hub & Edge',
      'App Services & Microservices',
      'Azure Quantum & Data Analytics',
    ],
  },
  {
    id: 'hardware_requirement',
    type: 'checkboxes',
    label: 'Special Hardware / Lab Equipment Needed on Site',
    required: false,
    options: [
      'Azure Kinect / Depth Camera',
      'Raspberry Pi / Microcontroller',
      'VR/AR Headset',
      'None - Cloud Only',
    ],
  },
];

const HackathonEditorFormBody: React.FC<{
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  activeTab: HackathonEditorTab;
  setActiveTab: (t: HackathonEditorTab) => void;
  availableSchemas: any[];
  selectedSchemaId: string;
  setSelectedSchemaId: (id: string) => void;
  showToast: any;
}> = ({
  formData,
  setFormData,
  activeTab,
  setActiveTab,
  availableSchemas,
  selectedSchemaId,
  setSelectedSchemaId,
  showToast,
}) => {
  // Tabs list
  const tabs: { id: HackathonEditorTab; label: string; icon: any }[] = [
    { id: 'general', label: 'General Info', icon: Trophy },
    { id: 'sections', label: 'Sections & Toggles', icon: Layers },
    { id: 'tracks', label: `Tracks (${formData.tracks?.length || 0})`, icon: Sparkles },
    { id: 'timeline', label: `Schedule (${formData.timeline?.length || 0})`, icon: Calendar },
    { id: 'prizes', label: `Prizes (${formData.prizes?.length || 0})`, icon: Award },
    { id: 'perks', label: 'Perks & Rules', icon: Shield },
    { id: 'faqs', label: 'FAQs & Winners', icon: HelpCircle },
    { id: 'form', label: `Reg Form (${formData.customFormFields?.length || 0})`, icon: FileText },
  ];

  // Section configs for Section Toggles
  const sectionConfigs = [
    {
      key: 'showTracks',
      title: 'Problem Statements & Tracks',
      desc: 'Challenge tracks, topic tags, and team entry counts.',
      icon: Sparkles,
    },
    {
      key: 'showTimeline',
      title: 'Curated Schedule & Timeline',
      desc: 'Chronological sprint milestones, proposal cutoffs, and pitch marathon timings.',
      icon: Calendar,
    },
    {
      key: 'showPrizes',
      title: 'Prizes & Accolades Showcase',
      desc: 'Championship trophy, cash prizes, hardware awards, and partner sponsors.',
      icon: Award,
    },
    {
      key: 'showEligibility',
      title: 'Rules & Eligibility Criteria',
      desc: 'Student eligibility, team size limits, and university ID rules.',
      icon: Shield,
    },
    {
      key: 'showRegistration',
      title: 'Team Registration',
      desc: 'Public team application form, member details, and registration pass.',
      icon: Users,
    },
    {
      key: 'showPerks',
      title: 'Participant Deliverables & Perks',
      desc: 'Azure cloud passes, verified certificates, and Microsoft MVP mentorship.',
      icon: CheckCircle2,
    },
    {
      key: 'showWinners',
      title: 'Hall of Fame & Past Winners Podium',
      desc: 'Podium rankings, winning team profiles, and project accolades.',
      icon: Trophy,
    },
    {
      key: 'showFaqs',
      title: 'Frequently Asked Questions (FAQ)',
      desc: 'Expandable FAQ accordion answering questions on teams, logistics, and cloud quotas.',
      icon: HelpCircle,
    },
    {
      key: 'showSolutionBlueprint',
      title: 'Track & Solution Blueprint (Registration)',
      desc: 'Show Solution Title, Problem Pitch, and Azure Stack section on the public registration form.',
      icon: Layers,
    },
    {
      key: 'showRegistrationEligibility',
      title: 'Eligibility Checklist (Registration)',
      desc: 'Show the editable Eligibility Checklist card on the public hackathon registration page.',
      icon: CheckCircle2,
    },
  ];

  // Tracks Handlers
  const handleAddTrack = () => {
    const newTrack: HackathonTrack = {
      id: `track-${Date.now()}`,
      number: `TRACK 0${(formData.tracks || []).length + 1}`,
      title: '',
      description: '',
      tags: ['Azure AI', 'Cloud'],
      icon: 'Sparkles',
      registeredSquads: 0,
    };
    setFormData((prev: any) => ({ ...prev, tracks: [...(prev.tracks || []), newTrack] }));
  };

  const handleUpdateTrack = (idx: number, field: keyof HackathonTrack, val: any) => {
    setFormData((prev: any) => {
      const updated = [...(prev.tracks || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, tracks: updated };
    });
  };

  const handleDeleteTrack = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      tracks: (prev.tracks || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // Timeline Handlers
  const handleAddTimeline = () => {
    const newStep: HackathonTimelineItem = {
      step: `0${(formData.timeline || []).length + 1}`,
      date: 'TBD',
      title: '',
      description: '',
      active: false,
      flagship: false,
    };
    setFormData((prev: any) => ({ ...prev, timeline: [...(prev.timeline || []), newStep] }));
  };

  const handleUpdateTimeline = (idx: number, field: keyof HackathonTimelineItem, val: any) => {
    setFormData((prev: any) => {
      const updated = [...(prev.timeline || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, timeline: updated };
    });
  };

  const handleDeleteTimeline = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      timeline: (prev.timeline || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // Prizes Handlers
  const handleAddPrize = () => {
    const newPrize: HackathonPrize = {
      place: 'Award Category',
      badge: 'ACCOLADE',
      title: '',
      amount: 'LKR 50,000',
      perks: ['Azure Cloud Credits'],
      sponsor: 'Microsoft',
      isGrand: false,
    };
    setFormData((prev: any) => ({ ...prev, prizes: [...(prev.prizes || []), newPrize] }));
  };

  const handleUpdatePrize = (idx: number, field: keyof HackathonPrize, val: any) => {
    setFormData((prev: any) => {
      const updated = [...(prev.prizes || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, prizes: updated };
    });
  };

  const handleDeletePrize = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      prizes: (prev.prizes || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // Perks Handlers
  const handleAddPerk = () => {
    setFormData((prev: any) => ({
      ...prev,
      perks: [
        ...(prev.perks || []),
        { title: 'Participant Deliverable', desc: 'Azure sponsorship pass or certificate.', icon: 'Award' },
      ],
    }));
  };

  const handleUpdatePerk = (idx: number, field: string, val: string) => {
    setFormData((prev: any) => {
      const updated = [...(prev.perks || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, perks: updated };
    });
  };

  const handleDeletePerk = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      perks: (prev.perks || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // FAQs Handlers
  const handleAddFaq = () => {
    setFormData((prev: any) => ({
      ...prev,
      faqs: [...(prev.faqs || []), { question: '', answer: '' }],
    }));
  };

  const handleUpdateFaq = (idx: number, field: 'question' | 'answer', val: string) => {
    setFormData((prev: any) => {
      const updated = [...(prev.faqs || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, faqs: updated };
    });
  };

  const handleDeleteFaq = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      faqs: (prev.faqs || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // Past Winners Handlers
  const handleAddWinner = () => {
    const newWinner: HackathonWinner = {
      place: '1st Place Champions',
      badge: 'GOLD MEDAL',
      teamName: '',
      projectTitle: '',
      university: 'Uva Wellassa University',
      prize: 'LKR 150,000',
    };
    setFormData((prev: any) => ({
      ...prev,
      winnerTeams: [...(prev.winnerTeams || []), newWinner],
    }));
  };

  const handleUpdateWinner = (idx: number, field: keyof HackathonWinner, val: any) => {
    setFormData((prev: any) => {
      const updated = [...(prev.winnerTeams || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, winnerTeams: updated };
    });
  };

  const handleDeleteWinner = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      winnerTeams: (prev.winnerTeams || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  // Custom Form Questions Handlers
  const handleAddQuestion = () => {
    const qId = `custom_${Date.now().toString().slice(-4)}`;
    const newQ = {
      id: qId,
      label: '',
      type: 'short_text',
      placeholder: '',
      required: false,
      options: [],
    };
    setFormData((prev: any) => ({
      ...prev,
      customFormFields: [...(prev.customFormFields || []), newQ],
    }));
  };

  const handleUpdateQuestion = (idx: number, field: string, val: any) => {
    setFormData((prev: any) => {
      const updated = [...(prev.customFormFields || [])];
      updated[idx] = { ...updated[idx], [field]: val };
      return { ...prev, customFormFields: updated };
    });
  };

  const handleDeleteQuestion = (idx: number) => {
    setFormData((prev: any) => ({
      ...prev,
      customFormFields: (prev.customFormFields || []).filter((_: any, i: number) => i !== idx),
    }));
  };

  const handleApplySelectedSchema = () => {
    if (!selectedSchemaId) return;
    const match = availableSchemas.find((s) => s.id === selectedSchemaId || s._id === selectedSchemaId);
    if (match && match.fields && match.fields.length > 0) {
      setFormData((prev: any) => ({
        ...prev,
        customFormFields: [...match.fields],
      }));
      showToast({
        type: 'success',
        title: 'Form Schema Assigned',
        message: `Imported ${match.fields.length} questions from "${match.title || match.formTitle || 'Selected Schema'}".`,
      });
    } else {
      showToast({
        type: 'warning',
        title: 'Empty Schema',
        message: 'The selected schema does not contain any questions.',
      });
    }
  };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Tab Navigation Bar */}
      <div className="flex items-center gap-1.5 px-6 sm:px-8 py-2.5 border-b border-slate-100 bg-slate-50/70 overflow-x-auto shrink-0 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0078D4] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body Content */}
      <div className="overflow-y-auto px-6 sm:px-8 py-5 space-y-4 text-xs flex-1">
        {/* TAB 1: GENERAL INFO */}
        {activeTab === 'general' && (
          <div className="space-y-4 animate-in fade-in-50 duration-150">
            {/* Coming Soon Toggle Banner */}
            <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200/90 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>"Coming Soon" Pre-Announcement Mode</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Publish an official pre-announcement banner for upcoming competitions.
                </p>
              </div>
              <input
                type="checkbox"
                checked={Boolean(formData.isComingSoon)}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setFormData((prev: any) => ({
                    ...prev,
                    isComingSoon: checked,
                    status: checked ? 'Coming Soon' : 'Registration Open',
                  }));
                }}
                className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer"
              />
            </div>

            {formData.isComingSoon && (
              <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div className="text-[11px] font-bold uppercase text-slate-400 font-mono">
                  Coming Soon Banner Configuration
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Announcement Badge Text
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. COMING SOON • PRE-ANNOUNCEMENT"
                    value={formData.comingSoonBadge || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, comingSoonBadge: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Announcement Teaser / Headline
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Competition tracks, challenge rubrics, and team registrations will be revealed soon."
                    value={formData.comingSoonHeadline || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, comingSoonHeadline: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Hackathon Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UWU AI Sprint 2027"
                  value={formData.name || ''}
                  onChange={(e) => setFormData((prev: any) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Edition / Subtitle</label>
                <input
                  type="text"
                  placeholder="e.g. National Hackathon Edition"
                  value={formData.edition || ''}
                  onChange={(e) => setFormData((prev: any) => ({ ...prev, edition: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Theme / Domain *</label>
                <input
                  type="text"
                  placeholder="e.g. Agentic AI & Sustainable Cloud Solutions"
                  value={formData.theme || ''}
                  onChange={(e) => setFormData((prev: any) => ({ ...prev, theme: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tagline / Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Sri Lanka's Flagship Inter-University Microsoft Hackathon"
                  value={formData.tagline || ''}
                  onChange={(e) => setFormData((prev: any) => ({ ...prev, tagline: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-white space-y-2">
              <div className="flex items-center gap-2 text-slate-900">
                <ListPlus className="w-4 h-4 text-[#0078D4]" />
                <label className="font-bold text-xs">Hackathon Description</label>
              </div>
              <p className="text-[11px] text-slate-600">
                Add one point per line. These appear as a clear bullet list on the public hackathon details page.
              </p>
              <textarea
                rows={4}
                value={formData.descriptionText || ''}
                onChange={(e) =>
                  setFormData((prev: any) => ({ ...prev, descriptionText: e.target.value }))
                }
                placeholder={'Build real-world solutions with your team.\nCollaborate with mentors and industry experts.\nShowcase your innovation at the final event.'}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>

            {/* Event Dates, Registration Close Calendar & Competition Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {/* Event Start & End Dates */}
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0078D4]" />
                    <span>Event Dates (Calendar)</span>
                  </span>
                  {formData.timelineRange && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200 truncate max-w-[160px]">
                      {formData.timelineRange}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                      Event Start Date
                    </label>
                    <input
                      type="date"
                      value={toDateInputValue(formData.eventStartDate)}
                      onChange={(e) => {
                        const startVal = e.target.value;
                        setFormData((prev: any) => {
                          const endVal =
                            prev.eventEndDate && startVal && prev.eventEndDate < startVal
                              ? startVal
                              : prev.eventEndDate;
                          const formatted = formatEventTimelineRange(startVal, endVal);
                          return {
                            ...prev,
                            eventStartDate: startVal,
                            eventEndDate: endVal || '',
                            timelineRange: formatted || prev.timelineRange,
                          };
                        });
                      }}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                      Event End Date
                    </label>
                    <input
                      type="date"
                      min={toDateInputValue(formData.eventStartDate) || undefined}
                      value={toDateInputValue(formData.eventEndDate)}
                      onChange={(e) => {
                        const endVal = e.target.value;
                        setFormData((prev: any) => {
                          const formatted = formatEventTimelineRange(prev.eventStartDate, endVal);
                          return {
                            ...prev,
                            eventEndDate: endVal,
                            timelineRange: formatted || prev.timelineRange,
                          };
                        });
                      }}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Event Date Display Label
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mar 15 - 17, 2027"
                    value={formData.timelineRange || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, timelineRange: e.target.value }))
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              </div>

              {/* Registration Close Date & Time + Countdown Preview */}
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0078D4]" />
                    <span>Registration Close Date</span>
                  </span>
                  {(() => {
                    const previewCountdown = getHackathonCountdown({
                      registrationCloseDate: formData.registrationCloseDate,
                      registrationCutoff: formData.registrationCutoff,
                    });
                    if (!previewCountdown.hasValidTarget) {
                      return (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                          No target date set
                        </span>
                      );
                    }
                    if (previewCountdown.isExpired) {
                      return (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                          Cutoff Passed (00d 00h)
                        </span>
                      );
                    }
                    return (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">
                        Countdown: {previewCountdown.days}d {String(previewCountdown.hours).padStart(2, '0')}h{' '}
                        {String(previewCountdown.mins).padStart(2, '0')}m
                      </span>
                    );
                  })()}
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Select Close Date &amp; Time (Drives Live Countdown)
                  </label>
                  <input
                    type="datetime-local"
                    value={toDateTimeLocalValue(
                      formData.registrationCloseDate || formData.registrationCutoff
                    )}
                    onChange={(e) => {
                      const closeVal = e.target.value;
                      const formattedLabel = formatRegistrationCutoffLabel(closeVal);
                      const cd = getHackathonCountdown({ registrationCloseDate: closeVal });
                      setFormData((prev: any) => ({
                        ...prev,
                        registrationCloseDate: closeVal,
                        registrationCutoff: formattedLabel || (closeVal ? closeVal : prev.registrationCutoff),
                        daysRemaining: cd.hasValidTarget ? cd.days : prev.daysRemaining,
                        hoursRemaining: cd.hasValidTarget ? cd.hours : prev.hoursRemaining,
                        minsRemaining: cd.hasValidTarget ? cd.mins : prev.minsRemaining,
                        secsRemaining: cd.hasValidTarget ? cd.secs : prev.secsRemaining,
                      }));
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Registration Cutoff Display Label
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mar 01, 2027 • 23:59"
                    value={formData.registrationCutoff || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, registrationCutoff: e.target.value }))
                    }
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Competition Status</label>
              <select
                value={formData.status || 'Registration Open'}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, status: e.target.value }))}
                className="w-full sm:w-1/2 px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              >
                <option value="Registration Open">Registration Open</option>
                <option value="Upcoming">Upcoming</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Coming Soon">Coming Soon</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Venue / Physical Location</label>
              <input
                type="text"
                placeholder="e.g. UWU Main Auditorium, Badulla / Hybrid"
                value={formData.venue || ''}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, venue: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Banner Image URL</label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={formData.bannerImage || ''}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, bannerImage: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>

            {formData.bannerImage && (
              <div>
                <span className="font-semibold text-slate-600 block mb-1">Banner Visual Preview:</span>
                <TechBanner
                  title={formData.name || 'Hackathon Preview'}
                  category={formData.tagline || formData.theme || 'Competition Preview'}
                  type="hackathon"
                  imageUrl={formData.bannerImage}
                  size="sm"
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SECTIONS & TOGGLES */}
        {activeTab === 'sections' && (
          <div className="space-y-4 animate-in fade-in-50 duration-150">
            <div className="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200/80 flex items-start gap-3">
              <Sliders className="w-5 h-5 text-[#0078D4] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900 text-xs">Public Section Visibility Controls</h4>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Toggle any public hackathon or registration page section on or off. Disabled sections are automatically hidden.
                </p>
              </div>
            </div>

            {/* 8 Section Toggles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sectionConfigs.map((sec) => {
                const Icon = sec.icon;
                const isEnabled = formData[sec.key] !== false;
                return (
                  <div
                    key={sec.key}
                    onClick={() =>
                      setFormData((prev: any) => ({ ...prev, [sec.key]: !isEnabled }))
                    }
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none flex items-start justify-between gap-3 ${
                      isEnabled
                        ? 'bg-white border-blue-200 hover:border-[#0078D4] shadow-xs'
                        : 'bg-slate-50 border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${isEnabled ? 'text-[#0078D4]' : 'text-slate-400'}`} />
                        <span className="font-bold text-slate-900 text-xs">{sec.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed pr-2">{sec.desc}</p>
                      <div className="pt-1">
                        {isEnabled ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            ENABLED
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-300">
                            DISABLED
                          </span>
                        )}
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isEnabled}
                      onChange={() => {}} // handled by parent div onClick
                      className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer mt-1"
                    />
                  </div>
                );
              })}
            </div>

            {/* Prize Pool & Team Size Configuration Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-slate-900 text-xs">Prize Pool & Squad Bounds</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-600 font-semibold">Hide Prize Pool:</span>
                  <input
                    type="checkbox"
                    checked={Boolean(formData.hidePrizePool)}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, hidePrizePool: e.target.checked }))
                    }
                    className="w-4 h-4 text-[#0078D4] rounded cursor-pointer"
                  />
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      formData.hidePrizePool
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-blue-50 text-[#0078D4] border border-blue-200'
                    }`}
                  >
                    {formData.hidePrizePool ? 'HIDDEN' : 'VISIBLE'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Total Pool Figure</label>
                  <input
                    type="text"
                    placeholder="e.g. LKR 300,000+"
                    value={formData.totalPool || ''}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, totalPool: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Grand Champion Prize</label>
                  <input
                    type="text"
                    placeholder="e.g. LKR 150,000"
                    value={formData.grandPrize || ''}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, grandPrize: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Azure Cloud Value</label>
                  <input
                    type="text"
                    placeholder="e.g. $3,000 USD Value"
                    value={formData.azureCredits || ''}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, azureCredits: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Minimum Squad Size</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.teamSizeMin || 1}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, teamSizeMin: Number(e.target.value) }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-mono"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Maximum Squad Size</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.teamSizeMax || 5}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, teamSizeMax: Number(e.target.value) }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TRACKS EDITOR */}
        {activeTab === 'tracks' && (
          <div className="space-y-4 animate-in fade-in-50 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h4 className="font-bold text-slate-900 text-xs">
                  Problem Statements & Competition Tracks ({(formData.tracks || []).length})
                </h4>
                <p className="text-[11px] text-slate-500">
                  Define challenge specifications and technological focus areas for squads to choose from.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddTrack}
                className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Track</span>
              </button>
            </div>

            {(formData.tracks || []).length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
                <Sparkles className="w-8 h-8 mx-auto text-slate-300" />
                <p>No problem tracks configured yet.</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleAddTrack}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#0078D4] font-semibold text-xs border border-blue-200 hover:bg-blue-100 cursor-pointer"
                  >
                    + Add First Track
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev: any) => ({ ...prev, tracks: [...DEFAULT_HACKATHON_TRACKS] }))
                    }
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 hover:bg-slate-200 cursor-pointer"
                  >
                    Load Sample Tracks
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {formData.tracks.map((track: HackathonTrack, tIdx: number) => (
                  <div key={track.id || tIdx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#0078D4] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {track.number || `TRACK 0${tIdx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteTrack(tIdx)}
                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
                        title="Delete Track"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Track Code</label>
                        <input
                          type="text"
                          value={track.number}
                          onChange={(e) => handleUpdateTrack(tIdx, 'number', e.target.value)}
                          placeholder="e.g. TRACK 01"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Track Title</label>
                        <input
                          type="text"
                          value={track.title}
                          onChange={(e) => handleUpdateTrack(tIdx, 'title', e.target.value)}
                          placeholder="e.g. Intelligent Enterprise Solutions"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Icon Visual</label>
                        <select
                          value={track.icon || 'Sparkles'}
                          onChange={(e) => handleUpdateTrack(tIdx, 'icon', e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                        >
                          <option value="Sparkles">Sparkles (AI/Innovation)</option>
                          <option value="Sprout">Sprout (Agritech/Green)</option>
                          <option value="Cloud">Cloud (Infrastructure)</option>
                          <option value="Shield">Shield (Cybersecurity)</option>
                          <option value="Cpu">Cpu (IoT & Hardware)</option>
                          <option value="Globe">Globe (Web/Platform)</option>
                          <option value="Award">Award (Championship)</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                          Problem Tags (comma separated)
                        </label>
                        <input
                          type="text"
                          value={(track.tags || []).join(', ')}
                          onChange={(e) =>
                            handleUpdateTrack(
                              tIdx,
                              'tags',
                              e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                            )
                          }
                          placeholder="e.g. Azure AI, Cloud, Microservices"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                        Problem Description & Rubric
                      </label>
                      <textarea
                        rows={2}
                        value={track.description}
                        onChange={(e) => handleUpdateTrack(tIdx, 'description', e.target.value)}
                        placeholder="Challenge details and deliverables expected from teams..."
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TIMELINE / SCHEDULE EDITOR */}
        {activeTab === 'timeline' && (
          <div className="space-y-4 animate-in fade-in-50 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h4 className="font-bold text-slate-900 text-xs">
                  Event Schedule & Milestones ({(formData.timeline || []).length})
                </h4>
                <p className="text-[11px] text-slate-500">
                  Define the hackathon sprint dates, submission rounds, and pitch marathon schedule.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddTimeline}
                className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Milestone</span>
              </button>
            </div>

            {(formData.timeline || []).length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
                <Calendar className="w-8 h-8 mx-auto text-slate-300" />
                <p>No timeline milestones configured yet.</p>
                <button
                  type="button"
                  onClick={handleAddTimeline}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#0078D4] font-semibold text-xs border border-blue-200 hover:bg-blue-100"
                >
                  + Add First Milestone
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {formData.timeline.map((step: HackathonTimelineItem, sIdx: number) => (
                  <div key={sIdx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#0078D4] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        STEP {step.step || `0${sIdx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteTimeline(sIdx)}
                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
                        title="Delete Milestone"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Step Number</label>
                        <input
                          type="text"
                          value={step.step}
                          onChange={(e) => handleUpdateTimeline(sIdx, 'step', e.target.value)}
                          placeholder="e.g. 01"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Date / Time</label>
                        <input
                          type="text"
                          value={step.date}
                          onChange={(e) => handleUpdateTimeline(sIdx, 'date', e.target.value)}
                          placeholder="e.g. Mar 01, 2027"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Milestone Title</label>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => handleUpdateTimeline(sIdx, 'title', e.target.value)}
                          placeholder="e.g. Registration Opens"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Description</label>
                      <input
                        type="text"
                        value={step.description}
                        onChange={(e) => handleUpdateTimeline(sIdx, 'description', e.target.value)}
                        placeholder="Details of what happens in this phase..."
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                    </div>

                    <div className="flex items-center gap-4 pt-1 text-[11px]">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(step.active)}
                          onChange={(e) => handleUpdateTimeline(sIdx, 'active', e.target.checked)}
                          className="w-3.5 h-3.5 text-[#0078D4] rounded"
                        />
                        <span className="font-semibold text-slate-700">Currently Active Milestone</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(step.flagship)}
                          onChange={(e) => handleUpdateTimeline(sIdx, 'flagship', e.target.checked)}
                          className="w-3.5 h-3.5 text-[#0078D4] rounded"
                        />
                        <span className="font-semibold text-amber-700">Flagship Sprint Finale</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: PRIZES & AWARDS */}
        {activeTab === 'prizes' && (
          <div className="space-y-4 animate-in fade-in-50 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h4 className="font-bold text-slate-900 text-xs">
                  Prizes, Trophies & Awards ({(formData.prizes || []).length})
                </h4>
                <p className="text-[11px] text-slate-500">
                  Configure championship awards, podium plaques, and partner bonuses.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddPrize}
                className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Prize</span>
              </button>
            </div>

            {(formData.prizes || []).length === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
                <Award className="w-8 h-8 mx-auto text-slate-300" />
                <p>No prizes configured yet.</p>
                <button
                  type="button"
                  onClick={handleAddPrize}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#0078D4] font-semibold text-xs border border-blue-200 hover:bg-blue-100"
                >
                  + Add First Prize
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {formData.prizes.map((prize: HackathonPrize, pIdx: number) => (
                  <div
                    key={pIdx}
                    className={`p-4 rounded-2xl border space-y-3 ${
                      prize.isGrand ? 'bg-amber-50/60 border-amber-300' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                          {prize.badge || `PRIZE #${pIdx + 1}`}
                        </span>
                        {prize.isGrand && (
                          <span className="text-[10px] font-bold text-amber-800 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-600" /> Grand Prize
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePrize(pIdx)}
                        className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
                        title="Delete Prize"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Podium Place</label>
                        <input
                          type="text"
                          value={prize.place}
                          onChange={(e) => handleUpdatePrize(pIdx, 'place', e.target.value)}
                          placeholder="e.g. 1st Place Champions"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Badge Title</label>
                        <input
                          type="text"
                          value={prize.badge || ''}
                          onChange={(e) => handleUpdatePrize(pIdx, 'badge', e.target.value)}
                          placeholder="e.g. GRAND CHAMPION"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono text-xs uppercase"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Trophy / Award Title</label>
                        <input
                          type="text"
                          value={prize.title}
                          onChange={(e) => handleUpdatePrize(pIdx, 'title', e.target.value)}
                          placeholder="e.g. National Championship Trophy"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Cash / Value</label>
                        <input
                          type="text"
                          value={prize.amount}
                          onChange={(e) => handleUpdatePrize(pIdx, 'amount', e.target.value)}
                          placeholder="e.g. LKR 150,000"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-xs text-amber-700"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">Sponsor Name</label>
                        <input
                          type="text"
                          value={prize.sponsor || ''}
                          onChange={(e) => handleUpdatePrize(pIdx, 'sponsor', e.target.value)}
                          placeholder="e.g. MS Club Ecosystem"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                        />
                      </div>
                      <div className="flex items-center pt-4">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(prize.isGrand)}
                            onChange={(e) => handleUpdatePrize(pIdx, 'isGrand', e.target.checked)}
                            className="w-4 h-4 text-amber-600 rounded"
                          />
                          <span>Highlight as Grand Champion</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                        Deliverables & Perks (comma separated)
                      </label>
                      <input
                        type="text"
                        value={(prize.perks || []).join(', ')}
                        onChange={(e) =>
                          handleUpdatePrize(
                            pIdx,
                            'perks',
                            e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                          )
                        }
                        placeholder="e.g. Surface Devices, $2,000 Azure Sponsorship, Fast-Track Incubation"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PERKS & ELIGIBILITY */}
        {activeTab === 'perks' && (
          <div className="space-y-5 animate-in fade-in-50 duration-150">
            {/* Sub-section: Perks */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Participant Deliverables & Perks ({(formData.perks || []).length})
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Benefits guaranteed for each accepted team or attendee (Azure passes, certificates, etc.)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddPerk}
                  className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Perk</span>
                </button>
              </div>

              {(formData.perks || []).map((perk: any, pIdx: number) => (
                <div key={pIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 text-xs">Perk #{pIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleDeletePerk(pIdx)}
                      className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={perk.title || ''}
                        onChange={(e) => handleUpdatePerk(pIdx, 'title', e.target.value)}
                        placeholder="Perk Title (e.g. $200 Azure Cloud Passports)"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <select
                        value={perk.icon || 'Award'}
                        onChange={(e) => handleUpdatePerk(pIdx, 'icon', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                      >
                        <option value="Award">Award (Certificate)</option>
                        <option value="Cloud">Cloud (Azure Passes)</option>
                        <option value="Users">Users (Mentorship)</option>
                        <option value="Sparkles">Sparkles (Special)</option>
                        <option value="Shield">Shield (Security)</option>
                        <option value="CheckCircle2">CheckCircle2 (Badge)</option>
                      </select>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={perk.desc || ''}
                    onChange={(e) => handleUpdatePerk(pIdx, 'desc', e.target.value)}
                    placeholder="Short description of this perk..."
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              ))}
            </div>

            {/* Sub-section: Rules & Eligibility */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div>
                <h4 className="font-bold text-slate-900 text-xs">Rules & Eligibility Requirements</h4>
                <p className="text-[11px] text-slate-500">
                  Enter one requirement per line. Each line will render as an official bullet point on the public hackathon page.
                </p>
              </div>
              <textarea
                rows={5}
                value={formData.eligibilityText || ''}
                onChange={(e) => setFormData((prev: any) => ({ ...prev, eligibilityText: e.target.value }))}
                placeholder="All team members must hold valid student IDs from recognized universities.&#10;Team sizes strictly bound to 3 - 5 members.&#10;Azure cloud sponsorship credits allocated upon approval."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-mono text-xs leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* TAB 7: FAQS & WINNERS */}
        {activeTab === 'faqs' && (
          <div className="space-y-5 animate-in fade-in-50 duration-150">
            {/* Sub-section: FAQs */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Frequently Asked Questions ({(formData.faqs || []).length})
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Accordion Q&As addressing team bounds, logistics, and Azure provisioning.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>

              {(formData.faqs || []).map((faq: any, fIdx: number) => (
                <div key={fIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 text-xs">Question #{fIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteFaq(fIdx)}
                      className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question || ''}
                    onChange={(e) => handleUpdateFaq(fIdx, 'question', e.target.value)}
                    placeholder="e.g. Who is eligible to register for this hackathon?"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer || ''}
                    onChange={(e) => handleUpdateFaq(fIdx, 'answer', e.target.value)}
                    placeholder="Official answer displayed to attendees..."
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              ))}
            </div>

            {/* Sub-section: Past Winners */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Hall of Fame & Past Winners ({(formData.winnerTeams || []).length})
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Podium rankings and winning projects (displayed if hackathon is completed or has winners).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddWinner}
                  className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Winner</span>
                </button>
              </div>

              {(formData.winnerTeams || []).map((winner: HackathonWinner, wIdx: number) => (
                <div key={wIdx} className="p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 text-xs">Podium #{wIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteWinner(wIdx)}
                      className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={winner.place}
                      onChange={(e) => handleUpdateWinner(wIdx, 'place', e.target.value)}
                      placeholder="e.g. 1st Place Champions"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={winner.badge || ''}
                      onChange={(e) => handleUpdateWinner(wIdx, 'badge', e.target.value)}
                      placeholder="e.g. GOLD MEDAL"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-mono"
                    />
                    <input
                      type="text"
                      value={winner.teamName}
                      onChange={(e) => handleUpdateWinner(wIdx, 'teamName', e.target.value)}
                      placeholder="Squad Name (e.g. Team AzureNova)"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={winner.projectTitle}
                      onChange={(e) => handleUpdateWinner(wIdx, 'projectTitle', e.target.value)}
                      placeholder="Project Title (e.g. EcoSense IoT Platform)"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={winner.university}
                      onChange={(e) => handleUpdateWinner(wIdx, 'university', e.target.value)}
                      placeholder="University (e.g. UWU)"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={winner.prize}
                      onChange={(e) => handleUpdateWinner(wIdx, 'prize', e.target.value)}
                      placeholder="Prize Awarded (e.g. LKR 150,000)"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-amber-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: REGISTRATION FORM & CUSTOM QUESTIONS */}
        {activeTab === 'form' && (
          <div className="space-y-5 animate-in fade-in-50 duration-150">
            {/* Registration Mode Selector */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 text-xs block">Registration Mode</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    type: 'team',
                    label: 'Squad Mode (Teams)',
                    desc: 'Team Leader + Squad Members roster intake',
                  },
                  {
                    type: 'individual',
                    label: 'Individual Mode',
                    desc: 'Single student attendee application',
                  },
                  {
                    type: 'none',
                    label: 'Registration Closed',
                    desc: 'No public applications accepted',
                  },
                ].map((mode) => (
                  <div
                    key={mode.type}
                    onClick={() => setFormData((prev: any) => ({ ...prev, registrationType: mode.type }))}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      (formData.registrationType || 'team') === mode.type
                        ? 'bg-blue-50/80 border-[#0078D4] text-[#0078D4] shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold text-xs">{mode.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{mode.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Track & Solution Blueprint Section Visibility */}
            <div
              onClick={() =>
                setFormData((prev: any) => ({
                  ...prev,
                  showSolutionBlueprint: !(prev.showSolutionBlueprint !== false),
                }))
              }
              className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-center justify-between gap-3 ${
                formData.showSolutionBlueprint !== false
                  ? 'bg-white border-blue-200 hover:border-[#0078D4]'
                  : 'bg-amber-50/70 border-amber-300'
              }`}
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#0078D4]" />
                  <span className="font-bold text-slate-900 text-xs">
                    Track &amp; Solution Blueprint Section (Registration Page)
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      formData.showSolutionBlueprint !== false
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    {formData.showSolutionBlueprint !== false ? 'VISIBLE' : 'HIDDEN'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  When hidden, applicants only submit team/leader details without the Solution Title, Pitch, and Azure Stack section.
                </p>
              </div>
              <input
                type="checkbox"
                checked={formData.showSolutionBlueprint !== false}
                onChange={() => {}}
                className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer"
              />
            </div>

            {/* Eligibility Checklist (Registration Page) Toggle + Editor */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div
                onClick={() =>
                  setFormData((prev: any) => ({
                    ...prev,
                    showRegistrationEligibility: !(prev.showRegistrationEligibility !== false),
                  }))
                }
                className="flex items-center justify-between gap-3 cursor-pointer select-none"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-900 text-xs">
                      Eligibility Checklist Card (Registration Page)
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        formData.showRegistrationEligibility !== false
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border border-slate-300'
                      }`}
                    >
                      {formData.showRegistrationEligibility !== false ? 'ENABLED' : 'DISABLED'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Enable or disable and customize the Eligibility Checklist shown on the registration page (one item per line).
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={formData.showRegistrationEligibility !== false}
                  onChange={() => {}}
                  className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer"
                />
              </div>

              {formData.showRegistrationEligibility !== false && (
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Eligibility Checklist Items (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.eligibilityText || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, eligibilityText: e.target.value }))
                    }
                    placeholder="All team members must hold valid student IDs from recognized Sri Lankan universities.&#10;Team sizes strictly bound to 3 - 5 members."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              )}
            </div>

            {/* Payment Receipt Upload & Payment Notice Controls */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-200">
                <CreditCard className="w-4 h-4 text-[#0078D4]" />
                <span className="font-bold text-slate-900 text-xs">
                  Payment Receipt Upload &amp; Payment Notice
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  onClick={() =>
                    setFormData((prev: any) => ({
                      ...prev,
                      enablePaymentReceipt: !prev.enablePaymentReceipt,
                    }))
                  }
                  className={`p-3 rounded-xl border cursor-pointer select-none flex items-center justify-between gap-2 transition-all ${
                    formData.enablePaymentReceipt
                      ? 'bg-white border-blue-200'
                      : 'bg-white/70 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#0078D4]" />
                      <span className="font-bold text-slate-900 text-xs">Payment Receipt Upload</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Require applicants to upload bank slip / receipt
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(formData.enablePaymentReceipt)}
                    onChange={() => {}}
                    className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer"
                  />
                </div>

                <div
                  onClick={() =>
                    setFormData((prev: any) => ({
                      ...prev,
                      enablePaymentNotice: !prev.enablePaymentNotice,
                    }))
                  }
                  className={`p-3 rounded-xl border cursor-pointer select-none flex items-center justify-between gap-2 transition-all ${
                    formData.enablePaymentNotice
                      ? 'bg-white border-amber-300'
                      : 'bg-white/70 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span className="font-bold text-slate-900 text-xs">Payment Notice Banner</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Display payment instructions on registration page
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(formData.enablePaymentNotice)}
                    onChange={() => {}}
                    className="w-4 h-4 text-[#0078D4] rounded shrink-0 cursor-pointer"
                  />
                </div>
              </div>

              {(formData.enablePaymentNotice || formData.enablePaymentReceipt) && (
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Payment Notice / Bank Transfer Instructions
                  </label>
                  <textarea
                    rows={3}
                    value={formData.paymentNotice || ''}
                    onChange={(e) =>
                      setFormData((prev: any) => ({ ...prev, paymentNotice: e.target.value }))
                    }
                    placeholder="e.g. Registration fee: LKR 1,500 per team. Bank: Bank of Ceylon, Account No: 0012345678, Branch: Badulla. Mention your Team Name as reference and upload the receipt below."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              )}
            </div>

            {/* Schema Import from Form Builder */}
            <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-200/80 space-y-2.5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0078D4]" />
                <span className="font-bold text-slate-900 text-xs">
                  Import from Form Builder Schema
                </span>
              </div>
              <p className="text-[11px] text-slate-600">
                Quickly import custom registration questions pre-configured in the Form Builder page.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                <select
                  value={selectedSchemaId}
                  onChange={(e) => setSelectedSchemaId(e.target.value)}
                  className="w-full sm:w-auto flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                >
                  <option value="">-- Select Existing Form Schema --</option>
                  {availableSchemas.map((schema: any) => (
                    <option key={schema.id || schema._id} value={schema.id || schema._id}>
                      {schema.title || schema.formTitle || schema.targetId || 'Form Schema'} ({schema.fields?.length || 0} fields)
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleApplySelectedSchema}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  Apply Schema Questions
                </button>
              </div>
            </div>

            {/* Custom Questions Builder */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-xs">
                      Custom Registration Questions ({(formData.customFormFields || []).length})
                    </h4>
                    {(formData.customFormFields || []).length > 0 ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#0078D4] border border-blue-200">
                        Custom Form Active • Default Form Disabled
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        Default Registration Form Active
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    When custom questions are added or imported, the default hackathon registration form is automatically disabled.
                  </p>
                </div>
                {(formData.customFormFields || []).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setFormData((prev: any) => ({ ...prev, customFormFields: [] }))}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[11px] shrink-0 cursor-pointer"
                  >
                    Clear Custom Form (Use Default)
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleAddQuestion}
                  className="px-3 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Question</span>
                </button>
              </div>

              {(formData.customFormFields || []).length === 0 ? (
                <div className="p-6 text-center rounded-xl border border-dashed border-slate-200 text-slate-400 space-y-2">
                  <p>No custom questions added. Click "+ Add Question" or import a schema above.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {formData.customFormFields.map((q: any, qIdx: number) => (
                    <div key={q.id || qIdx} className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-[#0078D4] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          QUESTION #{qIdx + 1} • {q.id}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteQuestion(qIdx)}
                          className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                          title="Delete Question"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="sm:col-span-2">
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Question Label *
                          </label>
                          <input
                            type="text"
                            value={q.label || ''}
                            onChange={(e) => handleUpdateQuestion(qIdx, 'label', e.target.value)}
                            placeholder="e.g. Lead Developer GitHub Repo"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Field ID Slug
                          </label>
                          <input
                            type="text"
                            value={q.id || ''}
                            onChange={(e) => handleUpdateQuestion(qIdx, 'id', e.target.value)}
                            placeholder="e.g. github_repo"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 font-mono text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Field Type
                          </label>
                          <select
                            value={q.type || 'short_text'}
                            onChange={(e) => handleUpdateQuestion(qIdx, 'type', e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold"
                          >
                            <option value="short_text">Short Text (Single Line)</option>
                            <option value="multi_text">Multi-line Paragraph / Textarea</option>
                            <option value="dropdown">Dropdown Select</option>
                            <option value="radio">Radio Options</option>
                            <option value="checkboxes">Checkboxes (Multiple Choice)</option>
                            <option value="checkbox">Single Checkbox (Consent / Agreement)</option>
                            <option value="email">Email Address</option>
                            <option value="tel">Phone Number</option>
                            <option value="number">Numeric Value</option>
                            <option value="student_id">UWU Student ID / Reg No</option>
                            <option value="file_upload">File Upload / URL</option>
                            <option value="team_roster">Team Members Intake (One-by-One)</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Placeholder / Hint Text
                          </label>
                          <input
                            type="text"
                            value={q.placeholder || ''}
                            onChange={(e) => handleUpdateQuestion(qIdx, 'placeholder', e.target.value)}
                            placeholder="e.g. https://github.com/..."
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                          />
                        </div>
                      </div>

                      {['dropdown', 'select', 'radio', 'checkboxes'].includes(q.type) && (
                        <div>
                          <label className="text-[10px] font-semibold text-slate-600 block mb-0.5">
                            Options (separated by comma)
                          </label>
                          <input
                            type="text"
                            value={(q.options || []).join(', ')}
                            onChange={(e) =>
                              handleUpdateQuestion(
                                qIdx,
                                'options',
                                e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                              )
                            }
                            placeholder="e.g. Option 1, Option 2, Option 3"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                          />
                        </div>
                      )}

                      <div className="pt-1">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(q.required)}
                            onChange={(e) => handleUpdateQuestion(qIdx, 'required', e.target.checked)}
                            className="w-3.5 h-3.5 text-[#0078D4] rounded"
                          />
                          <span>Required Field (Attendee must fill this out to submit)</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminHackathonsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [hackathonsList, setHackathonsList] = useState<HackathonItem[]>(HACKATHONS_DATA);
  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(HACKATHONS_DATA[0]?.id || '');
  const [availableSchemas, setAvailableSchemas] = useState<any[]>([]);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string>('');
  const [createActiveTab, setCreateActiveTab] = useState<HackathonEditorTab>('general');
  const [editActiveTab, setEditActiveTab] = useState<HackathonEditorTab>('general');

  useEffect(() => {
    apiGetHackathons()
      .then((data) => {
        if (data && data.length > 0) {
          setHackathonsList(data);
          setSelectedHackathonId(data[0].id);
          setBannerUrl(data[0].bannerImage || '');
          setTracksState(data[0].tracks || []);
        } else {
          setHackathonsList([]);
        }
      })
      .catch((err) => console.warn('Could not fetch hackathons from backend:', err));

    apiGetFormSchemas()
      .then((data) => {
        if (data && Array.isArray(data)) {
          setAvailableSchemas(data);
          if (data.length > 0) {
            setSelectedSchemaId(data[0].id || data[0]._id);
          }
        }
      })
      .catch((err) => console.warn('Could not load form schemas:', err));

  }, []);

  const currentHackathon =
    hackathonsList.find((h) => h.id === selectedHackathonId) || hackathonsList[0] || null;

  const [squads, setSquads] = useState<HackathonTeamRecord[]>(INITIAL_HACKATHON_TEAMS as any);
  const [selectedSquad, setSelectedSquad] = useState<HackathonTeamRecord | null>(null);
  const [isSquadDetailsModalOpen, setIsSquadDetailsModalOpen] = useState(false);
  const [squadFilterMode, setSquadFilterMode] = useState<'this_hackathon' | 'all'>('this_hackathon');
  const [searchTerm, setSearchTerm] = useState('');
  const [squadViewTab, setSquadViewTab] = useState<'squads' | 'form_fields' | 'members'>('squads');
  const [isColumnsModalOpen, setIsColumnsModalOpen] = useState(false);
  const [columnsSearchTerm, setColumnsSearchTerm] = useState('');
  const [selectedColumnIds, setSelectedColumnIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    CORE_COLUMN_OPTIONS.filter((c) => c.defaultVisible).forEach((c) => initial.add(c.id));
    return initial;
  });

  const fetchSquads = () => {
    apiGetAllRegistrations({ type: 'hackathon' })
      .then((res) => {
        if (res && res.hackathonRegistrations && res.hackathonRegistrations.length > 0) {
          const mappedSquads: HackathonTeamRecord[] = res.hackathonRegistrations.map((r: any) => ({
            id: r.ticketNumber || r.id,
            teamName: r.teamName || (r.leaderName ? `${r.leaderName}'s Squad` : 'Squad'),
            trackId: r.trackId || '',
            trackName: r.trackName || '',
            leaderName: r.leaderName || 'Student Participant',
            leaderEmail: r.leaderEmail || '',
            leaderRegNo: r.leaderRegNo || '',
            leaderPhone: r.leaderPhone || '',
            faculty: r.faculty || '',
            membersCount: r.membersCount || (r.members ? r.members.length + 1 : 1),
            members: r.members || [],
            solutionTitle: r.solutionTitle || '',
            pitchSummary: r.pitchSummary || '',
            azureServices: r.azureServices || [],
            paymentReceipt: r.paymentReceipt || '',
            paymentReceiptName: r.paymentReceiptName || '',
            customResponses: r.customResponses || {},
            status: r.status || 'Approved',
            submittedAt: r.submittedAt || r.createdAt || new Date().toISOString(),
            hackathonId: r.hackathonId || (r.hackathon ? r.hackathon.id : undefined),
            hackathonName: r.hackathonName || '',
          }));
          setSquads(mappedSquads);
        } else {
          setSquads([]);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch squads from backend:', err);
        setSquads([]);
      });
  };

  useEffect(() => {
    fetchSquads();
  }, [selectedHackathonId]);
  const [bannerUrl, setBannerUrl] = useState(
    currentHackathon?.bannerImage ||
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
  );

  // Modal State for New Hackathon
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newHackathon, setNewHackathon] = useState({
    name: '',
    edition: 'National Hackathon Edition',
    theme: '',
    tagline: '',
    descriptionText: '',
    timelineRange: 'Mar 15 - 17, 2027',
    eventStartDate: '2027-03-15',
    eventEndDate: '2027-03-17',
    registrationCutoff: 'Mar 01, 2027 • 23:59 SLST',
    registrationCloseDate: '2027-03-01T23:59',
    venue: 'UWU Main Auditorium, Badulla',
    teamSizeMin: 3,
    teamSizeMax: 5,
    grandPrize: 'LKR 150,000',
    totalPool: 'LKR 300,000+',
    azureCredits: '$3,000 USD Value',
    hidePrizePool: false,
    showTracks: true,
    showTimeline: true,
    showPrizes: true,
    showEligibility: true,
    showRegistration: true,
    showFaqs: true,
    showWinners: true,
    showPerks: true,
    showSolutionBlueprint: true,
    showRegistrationEligibility: true,
    enablePaymentReceipt: false,
    enablePaymentNotice: false,
    paymentNotice: '',
    perks: DEFAULT_HACKATHON_PERKS,
    eligibilityText:
      'All team members must hold valid student IDs from recognized Sri Lankan universities.\nTeam sizes strictly bound to 3 - 5 members.\nBonus consideration for multidisciplinary and cross-faculty teams.\nAzure cloud sponsorship credits allocated upon approval.',
    status: 'Registration Open' as 'Registration Open' | 'Upcoming' | 'Completed' | 'In Progress' | 'Coming Soon',
    bannerImage:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    tracksCount: 2,
    isComingSoon: false,
    comingSoonBadge: 'COMING SOON • PRE-ANNOUNCEMENT',
    comingSoonHeadline:
      'Competition tracks, challenge rubrics, and team registrations will be revealed soon. Stay tuned!',
    tracks: [] as HackathonTrack[],
    timeline: DEFAULT_HACKATHON_TIMELINE,
    prizes: DEFAULT_HACKATHON_PRIZES,
    faqs: DEFAULT_HACKATHON_FAQS,
    winnerTeams: [] as HackathonWinner[],
    registrationType: 'team' as 'team' | 'individual' | 'none',
    customFormFields: [] as any[],
  });

  // Modal State for Editing Current Hackathon
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editHackathonForm, setEditHackathonForm] = useState({
    name: '',
    edition: 'National Hackathon Edition',
    theme: '',
    tagline: '',
    descriptionText: '',
    timelineRange: '',
    eventStartDate: '',
    eventEndDate: '',
    registrationCutoff: '',
    registrationCloseDate: '',
    venue: '',
    teamSizeMin: 1,
    teamSizeMax: 5,
    grandPrize: '',
    totalPool: '',
    azureCredits: '',
    hidePrizePool: false,
    showTracks: true,
    showTimeline: true,
    showPrizes: true,
    showEligibility: true,
    showRegistration: true,
    showFaqs: true,
    showWinners: true,
    showPerks: true,
    showSolutionBlueprint: true,
    showRegistrationEligibility: true,
    enablePaymentReceipt: false,
    enablePaymentNotice: false,
    paymentNotice: '',
    perks: DEFAULT_HACKATHON_PERKS,
    eligibilityText: '',
    status: 'Registration Open' as 'Registration Open' | 'Upcoming' | 'Completed' | 'In Progress' | 'Coming Soon',
    bannerImage: '',
    isComingSoon: false,
    comingSoonBadge: 'COMING SOON • PRE-ANNOUNCEMENT',
    comingSoonHeadline: '',
    tracks: [] as HackathonTrack[],
    timeline: [] as HackathonTimelineItem[],
    prizes: [] as HackathonPrize[],
    faqs: [] as { question: string; answer: string }[],
    winnerTeams: [] as HackathonWinner[],
    registrationType: 'team' as 'team' | 'individual' | 'none',
    customFormFields: [] as any[],
  });

  const handleOpenEditModal = (tab?: HackathonEditorTab | React.MouseEvent) => {
    if (!currentHackathon) return;
    const initialTab: HackathonEditorTab = typeof tab === 'string' ? tab : 'general';
    setEditHackathonForm({
      name: currentHackathon.name || '',
      edition: currentHackathon.edition || 'National Hackathon Edition',
      theme: currentHackathon.theme || '',
      tagline: currentHackathon.tagline || '',
      descriptionText: (currentHackathon.description || []).join('\n'),
      timelineRange: currentHackathon.timelineRange || '',
      eventStartDate: currentHackathon.eventStartDate || '',
      eventEndDate: currentHackathon.eventEndDate || '',
      registrationCutoff: currentHackathon.registrationCutoff || '',
      registrationCloseDate:
        currentHackathon.registrationCloseDate ||
        toDateTimeLocalValue(currentHackathon.registrationCutoff) ||
        '',
      venue: currentHackathon.venue || '',
      teamSizeMin: currentHackathon.teamSizeMin || 1,
      teamSizeMax: currentHackathon.teamSizeMax || 5,
      grandPrize: currentHackathon.grandPrize || '',
      totalPool: currentHackathon.totalPool || '',
      azureCredits: currentHackathon.azureCredits || '',
      hidePrizePool: Boolean(currentHackathon.hidePrizePool),
      showTracks: currentHackathon.showTracks ?? true,
      showTimeline: currentHackathon.showTimeline ?? true,
      showPrizes: currentHackathon.showPrizes ?? true,
      showEligibility: currentHackathon.showEligibility ?? true,
      showRegistration: currentHackathon.showRegistration ?? true,
      showFaqs: currentHackathon.showFaqs ?? true,
      showWinners: currentHackathon.showWinners ?? true,
      showPerks: currentHackathon.showPerks ?? true,
      showSolutionBlueprint: currentHackathon.showSolutionBlueprint ?? true,
      showRegistrationEligibility: currentHackathon.showRegistrationEligibility ?? true,
      enablePaymentReceipt: Boolean(currentHackathon.enablePaymentReceipt),
      enablePaymentNotice: Boolean(currentHackathon.enablePaymentNotice),
      paymentNotice: currentHackathon.paymentNotice || '',
      perks:
        currentHackathon.perks && currentHackathon.perks.length > 0
          ? [...currentHackathon.perks]
          : [...DEFAULT_HACKATHON_PERKS],
      eligibilityText: (currentHackathon.eligibility || []).join('\n'),
      status: currentHackathon.status || 'Registration Open',
      bannerImage: currentHackathon.bannerImage || '',
      isComingSoon: Boolean(currentHackathon.isComingSoon || currentHackathon.status === 'Coming Soon'),
      comingSoonBadge: currentHackathon.comingSoonBanner?.badge || 'COMING SOON • PRE-ANNOUNCEMENT',
      comingSoonHeadline: currentHackathon.comingSoonBanner?.headline || '',
      tracks: currentHackathon.tracks ? [...currentHackathon.tracks] : [],
      timeline:
        currentHackathon.timeline && currentHackathon.timeline.length > 0
          ? [...currentHackathon.timeline]
          : [...DEFAULT_HACKATHON_TIMELINE],
      prizes:
        currentHackathon.prizes && currentHackathon.prizes.length > 0
          ? [...currentHackathon.prizes]
          : [...DEFAULT_HACKATHON_PRIZES],
      faqs:
        currentHackathon.faqs && currentHackathon.faqs.length > 0
          ? [...currentHackathon.faqs]
          : [...DEFAULT_HACKATHON_FAQS],
      winnerTeams: currentHackathon.winnerTeams ? [...currentHackathon.winnerTeams] : [],
      registrationType: (currentHackathon as any).registrationType || 'team',
      customFormFields: currentHackathon.customFormFields ? [...currentHackathon.customFormFields] : [],
    });
    setEditActiveTab(initialTab);
    setIsEditModalOpen(true);
  };

  const handleOpenCreateModal = () => {
    setNewHackathon({
      name: '',
      edition: 'National Hackathon Edition',
      theme: '',
      tagline: '',
      descriptionText: '',
      timelineRange: '',
      eventStartDate: '',
      eventEndDate: '',
      registrationCutoff: '',
      registrationCloseDate: '',
      venue: 'UWU Main Auditorium, Badulla',
      teamSizeMin: 3,
      teamSizeMax: 5,
      grandPrize: 'LKR 150,000',
      totalPool: 'LKR 300,000+',
      azureCredits: '$3,000 USD Value',
      hidePrizePool: false,
      showTracks: true,
      showTimeline: true,
      showPrizes: true,
      showEligibility: true,
      showRegistration: true,
      showFaqs: true,
      showWinners: true,
      showPerks: true,
      showSolutionBlueprint: true,
      showRegistrationEligibility: true,
      enablePaymentReceipt: false,
      enablePaymentNotice: false,
      paymentNotice: '',
      perks: [...DEFAULT_HACKATHON_PERKS],
      eligibilityText:
        'All team members must hold valid student IDs from recognized Sri Lankan universities.\nTeam sizes strictly bound to 3 - 5 members.\nBonus consideration for multidisciplinary and cross-faculty teams.\nAzure cloud sponsorship credits allocated upon approval.',
      status: 'Registration Open',
      bannerImage: '',
      tracksCount: 2,
      isComingSoon: false,
      comingSoonBadge: 'COMING SOON • PRE-ANNOUNCEMENT',
      comingSoonHeadline:
        'Competition tracks, challenge rubrics, and team registrations will be revealed soon. Stay tuned!',
      tracks: [] as HackathonTrack[],
      timeline: [...DEFAULT_HACKATHON_TIMELINE],
      prizes: [...DEFAULT_HACKATHON_PRIZES],
      faqs: [...DEFAULT_HACKATHON_FAQS],
      winnerTeams: [],
      registrationType: 'team',
      customFormFields: [],
    });
    setCreateActiveTab('general');
    setIsCreateModalOpen(true);
  };

  const handleUpdateHackathonDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentHackathon || !selectedHackathonId) return;

    if (!editHackathonForm.name.trim()) {
      showToast({
        type: 'error',
        title: 'Missing Required Field',
        message: 'Please provide a Hackathon Name.',
      });
      return;
    }

    const isComing = editHackathonForm.isComingSoon || editHackathonForm.status === 'Coming Soon';
    const computedTimeline =
      editHackathonForm.timelineRange.trim() ||
      formatEventTimelineRange(editHackathonForm.eventStartDate, editHackathonForm.eventEndDate) ||
      (isComing ? 'To Be Announced' : 'TBD');
    const computedCutoffLabel =
      editHackathonForm.registrationCutoff.trim() ||
      formatRegistrationCutoffLabel(editHackathonForm.registrationCloseDate) ||
      'TBD';
    const editCountdown = getHackathonCountdown({
      registrationCloseDate: editHackathonForm.registrationCloseDate,
      registrationCutoff: computedCutoffLabel,
    });

    const updatedData: Partial<HackathonItem> = {
      name: editHackathonForm.name.trim(),
      edition: editHackathonForm.edition.trim() || 'National Hackathon Edition',
      theme: editHackathonForm.theme.trim() || (isComing ? 'Coming Soon' : 'Innovation Challenge'),
      tagline: editHackathonForm.tagline.trim(),
      description: editHackathonForm.descriptionText
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      timelineRange: computedTimeline,
      eventStartDate: editHackathonForm.eventStartDate || '',
      eventEndDate: editHackathonForm.eventEndDate || '',
      registrationCutoff: computedCutoffLabel,
      registrationCloseDate: editHackathonForm.registrationCloseDate || '',
      daysRemaining: editCountdown.hasValidTarget ? editCountdown.days : currentHackathon.daysRemaining,
      hoursRemaining: editCountdown.hasValidTarget ? editCountdown.hours : currentHackathon.hoursRemaining,
      minsRemaining: editCountdown.hasValidTarget ? editCountdown.mins : currentHackathon.minsRemaining,
      secsRemaining: editCountdown.hasValidTarget ? editCountdown.secs : currentHackathon.secsRemaining,
      venue: editHackathonForm.venue.trim() || 'UWU Campus',
      teamSizeMin: Number(editHackathonForm.teamSizeMin || 1),
      teamSizeMax: Number(editHackathonForm.teamSizeMax || 5),
      grandPrize: editHackathonForm.grandPrize.trim(),
      totalPool: editHackathonForm.totalPool.trim(),
      azureCredits: editHackathonForm.azureCredits.trim(),
      hidePrizePool: Boolean(editHackathonForm.hidePrizePool),
      showTracks: editHackathonForm.showTracks,
      showTimeline: editHackathonForm.showTimeline,
      showPrizes: editHackathonForm.showPrizes,
      showEligibility: editHackathonForm.showEligibility,
      showRegistration: editHackathonForm.showRegistration,
      showFaqs: editHackathonForm.showFaqs,
      showWinners: editHackathonForm.showWinners,
      showPerks: editHackathonForm.showPerks,
      showSolutionBlueprint: editHackathonForm.showSolutionBlueprint,
      showRegistrationEligibility: editHackathonForm.showRegistrationEligibility,
      enablePaymentReceipt: Boolean(editHackathonForm.enablePaymentReceipt),
      enablePaymentNotice: Boolean(editHackathonForm.enablePaymentNotice),
      paymentNotice: editHackathonForm.paymentNotice || '',
      perks: (editHackathonForm.perks || []).map((p) => ({
        title: p.title?.trim() || 'Hackathon Perk',
        desc: p.desc?.trim() || '',
        icon: p.icon || 'Award',
      })),
      eligibility: editHackathonForm.eligibilityText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      status: isComing ? 'Coming Soon' : editHackathonForm.status,
      isComingSoon: isComing,
      comingSoonBanner: {
        enabled: isComing,
        badge: editHackathonForm.comingSoonBadge.trim() || 'COMING SOON • PRE-ANNOUNCEMENT',
        headline: editHackathonForm.comingSoonHeadline.trim() || 'Competition details will be revealed soon. Stay tuned!',
      },
      bannerImage: editHackathonForm.bannerImage.trim(),
      tracks: editHackathonForm.tracks,
      timeline: editHackathonForm.timeline,
      prizes: editHackathonForm.prizes,
      faqs: editHackathonForm.faqs,
      winnerTeams: editHackathonForm.winnerTeams,
      registrationType: editHackathonForm.registrationType,
      customFormFields: editHackathonForm.customFormFields,
    };

    try {
      const saved = await apiUpdateHackathon(selectedHackathonId, updatedData);
      const updatedList = hackathonsList.map((h) =>
        h.id === selectedHackathonId ? { ...h, ...updatedData, ...(saved || {}) } : h
      );
      setHackathonsList(updatedList);
      setBannerUrl(editHackathonForm.bannerImage || '');
      setTracksState(editHackathonForm.tracks || []);
      setIsEditModalOpen(false);
      showToast({
        type: 'success',
        title: 'Hackathon Updated',
        message: `"${editHackathonForm.name}" details updated successfully in database.`,
      });
    } catch (err: any) {
      console.error('Failed to update hackathon in backend:', err);
      showToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message || 'Could not update hackathon in database.',
      });
    }
  };

  // Track Editor Modal
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [tracksState, setTracksState] = useState<HackathonTrack[]>(currentHackathon?.tracks || []);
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

  const handleCreateHackathon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHackathon.name) {
      showToast({
        type: 'error',
        title: 'Missing Required Field',
        message: 'Please provide a Hackathon Name.',
      });
      return;
    }

    const isComing = newHackathon.isComingSoon || newHackathon.status === 'Coming Soon';

    if (!isComing && !newHackathon.theme) {
      showToast({
        type: 'error',
        title: 'Missing Theme',
        message: 'Please provide a Hackathon Theme.',
      });
      return;
    }

    const newId = `hack-${Date.now().toString().slice(-5)}`;
    const computedTimeline =
      newHackathon.timelineRange?.trim() ||
      formatEventTimelineRange(newHackathon.eventStartDate, newHackathon.eventEndDate) ||
      (isComing ? 'To Be Announced' : 'TBD');
    const computedCutoff =
      newHackathon.registrationCutoff?.trim() ||
      formatRegistrationCutoffLabel(newHackathon.registrationCloseDate) ||
      'TBD';
    const createCountdown = getHackathonCountdown({
      registrationCloseDate: newHackathon.registrationCloseDate,
      registrationCutoff: computedCutoff,
    });

    const createdItem: HackathonItem = {
      id: newId,
      name: newHackathon.name.trim(),
      edition: newHackathon.edition?.trim() || 'National Hackathon Edition',
      theme: newHackathon.theme?.trim() || 'Innovation Challenge',
      tagline: newHackathon.tagline?.trim() || (isComing ? newHackathon.comingSoonHeadline : newHackathon.theme),
      description: newHackathon.descriptionText
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      timelineRange: computedTimeline,
      eventStartDate: newHackathon.eventStartDate || '',
      eventEndDate: newHackathon.eventEndDate || '',
      registrationCutoff: computedCutoff,
      registrationCloseDate: newHackathon.registrationCloseDate || '',
      venue: newHackathon.venue?.trim() || 'UWU Badulla',
      teamSizeMin: Number(newHackathon.teamSizeMin || 1),
      teamSizeMax: Number(newHackathon.teamSizeMax || 5),
      grandPrize: newHackathon.grandPrize?.trim() || (isComing ? 'TBA' : 'LKR 150,000'),
      totalPool: newHackathon.totalPool?.trim() || (isComing ? 'TBA' : 'LKR 300,000+'),
      azureCredits: newHackathon.azureCredits?.trim() || '$3,000 USD Value',
      hidePrizePool: Boolean(newHackathon.hidePrizePool),
      showTracks: newHackathon.showTracks,
      showTimeline: newHackathon.showTimeline,
      showPrizes: newHackathon.showPrizes,
      showEligibility: newHackathon.showEligibility,
      showRegistration: newHackathon.showRegistration,
      showFaqs: newHackathon.showFaqs,
      showWinners: newHackathon.showWinners,
      showPerks: newHackathon.showPerks,
      showSolutionBlueprint: newHackathon.showSolutionBlueprint,
      showRegistrationEligibility: newHackathon.showRegistrationEligibility,
      enablePaymentReceipt: Boolean(newHackathon.enablePaymentReceipt),
      enablePaymentNotice: Boolean(newHackathon.enablePaymentNotice),
      paymentNotice: newHackathon.paymentNotice || '',
      perks: (newHackathon.perks || []).map((p) => ({
        title: p.title?.trim() || 'Hackathon Perk',
        desc: p.desc?.trim() || '',
        icon: p.icon || 'Award',
      })),
      eligibility: newHackathon.eligibilityText
        ? newHackathon.eligibilityText.split('\n').map((s) => s.trim()).filter(Boolean)
        : [
            'All team members must hold valid student IDs from recognized Sri Lankan universities.',
            'Team sizes strictly bound to 3 - 5 members.',
            'Bonus consideration for multidisciplinary and cross-faculty teams.',
          ],
      status: isComing ? 'Coming Soon' : newHackathon.status,
      isComingSoon: isComing,
      comingSoonBanner: {
        enabled: isComing,
        badge: newHackathon.comingSoonBadge || 'COMING SOON • PRE-ANNOUNCEMENT',
        headline:
          newHackathon.comingSoonHeadline ||
          'Competition tracks, challenge rubrics, and team registrations will be revealed soon. Stay tuned!',
      },
      bannerImage: newHackathon.bannerImage,
      daysRemaining: createCountdown.hasValidTarget ? createCountdown.days : 30,
      hoursRemaining: createCountdown.hasValidTarget ? createCountdown.hours : 12,
      minsRemaining: createCountdown.hasValidTarget ? createCountdown.mins : 0,
      secsRemaining: createCountdown.hasValidTarget ? createCountdown.secs : 0,
      tracks: newHackathon.tracks || [],
      timeline: newHackathon.timeline && newHackathon.timeline.length > 0 ? newHackathon.timeline : DEFAULT_HACKATHON_TIMELINE,
      prizes: newHackathon.prizes && newHackathon.prizes.length > 0 ? newHackathon.prizes : DEFAULT_HACKATHON_PRIZES,
      faqs: newHackathon.faqs && newHackathon.faqs.length > 0 ? newHackathon.faqs : DEFAULT_HACKATHON_FAQS,
      winnerTeams: newHackathon.winnerTeams || [],
      registrationType: newHackathon.registrationType || 'team',
      customFormFields: newHackathon.customFormFields || [],
    };

    try {
      const saved = await apiCreateHackathon(createdItem);
      const hackathonToUse = saved || createdItem;
      setHackathonsList([hackathonToUse, ...hackathonsList]);
      setSelectedHackathonId(hackathonToUse.id);
      setBannerUrl(hackathonToUse.bannerImage || '');
      setTracksState(hackathonToUse.tracks);
      setIsCreateModalOpen(false);

      showToast({
        type: 'success',
        title: 'Hackathon Created!',
        message: `"${hackathonToUse.name}" has been published to the competition system.`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Creation Failed',
        message: err.message || 'Could not save hackathon to backend.',
      });
    }
  };

  const handleSaveHackathon = async () => {
    try {
      const { _id, __v, createdAt, updatedAt, ...cleanHackathon } = currentHackathon as any;
      const updatedData: Partial<HackathonItem> = {
        ...cleanHackathon,
        bannerImage: bannerUrl,
        tracks: tracksState,
      };
      const saved = await apiUpdateHackathon(selectedHackathonId, updatedData);
      setHackathonsList((prev) =>
        prev.map((h) => (h.id === selectedHackathonId ? { ...h, ...updatedData, ...(saved || {}) } : h))
      );
      showToast({
        type: 'success',
        title: 'Hackathon Updated',
        message: `Changes for "${currentHackathon.name}" saved successfully to database.`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message || 'Could not update hackathon in backend.',
      });
    }
  };

  const handleQuickAssignSchema = async () => {
    if (!selectedSchemaId || !currentHackathon) {
      showToast({
        type: 'warning',
        title: 'Select a Form Schema',
        message: 'Please choose a form schema from the dropdown to assign.',
      });
      return;
    }
    const match = availableSchemas.find((s) => s.id === selectedSchemaId || s._id === selectedSchemaId);
    if (!match || !match.fields || match.fields.length === 0) {
      showToast({
        type: 'warning',
        title: 'Empty Schema',
        message: 'The selected schema contains no form questions.',
      });
      return;
    }

    try {
      const updatedData: Partial<HackathonItem> = {
        name: currentHackathon.name,
        customFormFields: [...match.fields],
      };
      const saved = await apiUpdateHackathon(selectedHackathonId, updatedData);
      setHackathonsList((prev) =>
        prev.map((h) =>
          h.id === selectedHackathonId ? { ...h, customFormFields: [...match.fields], ...(saved || {}) } : h
        )
      );
      showToast({
        type: 'success',
        title: 'Form Schema Assigned',
        message: `Assigned ${match.fields.length} questions from "${match.title || match.formTitle || 'Selected Schema'}" to "${currentHackathon.name}".`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Assignment Failed',
        message: err.message || 'Could not assign form schema to hackathon in database.',
      });
    }
  };

  const handleDeleteHackathon = async () => {
    if (!window.confirm(`Are you sure you want to delete "${currentHackathon.name}"?`)) {
      return;
    }
    try {
      await apiDeleteHackathon(selectedHackathonId);
      const remaining = hackathonsList.filter((h) => h.id !== selectedHackathonId);
      setHackathonsList(remaining);
      if (remaining.length > 0) {
        handleSelectHackathon(remaining[0].id);
      }
      showToast({
        type: 'success',
        title: 'Hackathon Deleted',
        message: `"${currentHackathon.name}" has been removed.`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Delete Failed',
        message: err.message || 'Could not delete hackathon from backend.',
      });
    }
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

  const filteredSquads = squads.filter((s) => {
    const matchesHackathon =
      squadFilterMode === 'all' ||
      !s.hackathonId ||
      !selectedHackathonId ||
      s.hackathonId === selectedHackathonId ||
      (currentHackathon && (
        s.hackathonId === currentHackathon.id ||
        s.hackathonId === (currentHackathon as any)._id ||
        (s.hackathonName && currentHackathon.name && s.hackathonName.trim().toLowerCase() === currentHackathon.name.trim().toLowerCase()) ||
        (s.hackathonId && currentHackathon.id && s.hackathonId.trim().toLowerCase() === currentHackathon.id.trim().toLowerCase())
      ));
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      (s.teamName || '').toLowerCase().includes(term) ||
      (s.leaderName || '').toLowerCase().includes(term) ||
      (s.leaderEmail || '').toLowerCase().includes(term) ||
      (s.leaderRegNo || '').toLowerCase().includes(term) ||
      (s.id || '').toLowerCase().includes(term) ||
      (s.trackName || '').toLowerCase().includes(term) ||
      (s.solutionTitle || '').toLowerCase().includes(term) ||
      (s.members || []).some(
        (m: any) =>
          (m.name || '').toLowerCase().includes(term) ||
          (m.regNo || '').toLowerCase().includes(term) ||
          (m.email || '').toLowerCase().includes(term) ||
          (m.role || '').toLowerCase().includes(term)
      );
    return matchesHackathon && matchesSearch;
  });

  // Flattened list of every student and squad member for individual viewing and auditing
  const allParticipants = React.useMemo(() => {
    const res: Array<{
      id: string;
      squadId: string;
      teamName: string;
      hackathonName: string;
      trackName: string;
      participantType: string;
      isLeader: boolean;
      memberIndex: number;
      name: string;
      regNo: string;
      email: string;
      phone: string;
      faculty: string;
      role: string;
      status: string;
      solutionTitle: string;
      submittedAt: string;
      squad: HackathonTeamRecord;
    }> = [];

    filteredSquads.forEach((s) => {
      const hackName = currentHackathon?.name || s.hackathonName || 'Hackathon';

      // 1. Leader / Captain
      res.push({
        id: `${s.id}-leader`,
        squadId: s.id,
        teamName: s.teamName,
        hackathonName: hackName,
        trackName: s.trackName,
        participantType: 'Squad Leader / Captain',
        isLeader: true,
        memberIndex: 1,
        name: s.leaderName,
        regNo: s.leaderRegNo || 'N/A',
        email: s.leaderEmail || 'N/A',
        phone: s.leaderPhone || 'N/A',
        faculty: s.faculty,
        role: 'Team Captain / Lead',
        status: s.status,
        solutionTitle: s.solutionTitle || '',
        submittedAt: s.submittedAt || (s as any).createdAt || '',
        squad: s,
      });

      // 2. Squad Members
      if (s.members && s.members.length > 0) {
        s.members.forEach((m: any, idx: number) => {
          res.push({
            id: `${s.id}-member-${idx}`,
            squadId: s.id,
            teamName: s.teamName,
            hackathonName: hackName,
            trackName: s.trackName,
            participantType: `Squad Member ${idx + 2}`,
            isLeader: false,
            memberIndex: idx + 2,
            name: m.name || `Member ${idx + 2}`,
            regNo: m.regNo || '',
            email: m.email || '',
            phone: m.phone || s.leaderPhone || '',
            faculty: m.faculty || s.faculty || '',
            role: m.role || 'Member',
            status: s.status,
            solutionTitle: s.solutionTitle || '',
            submittedAt: s.submittedAt || (s as any).createdAt || '',
            squad: s,
          });
        });
      }
    });

    return res;
  }, [filteredSquads, currentHackathon]);

  const totalRegisteredStudents = React.useMemo(() => {
    return squads.reduce((acc, s) => {
      const memCount =
        s.members && s.members.length > 0 ? s.members.length + 1 : s.membersCount || 1;
      return acc + memCount;
    }, 0);
  }, [squads]);

  // Dynamically extract genuine custom form fields/questions as individual columns (excluding core/internal keys)
  const registrationFormFields = React.useMemo(() => {
    const fieldsMap = new Map<string, string>(); // fieldId -> human label

    const isInternalOrCoreKey = (rawKey: string): boolean => {
      const norm = rawKey.toLowerCase().replace(/[\s\-_]+/g, '');
      return (
        norm === 'membersroster' ||
        norm === 'teammembers' ||
        norm === 'members' ||
        norm === 'teamname' ||
        norm === 'squadname' ||
        norm === 'team' ||
        norm === 'leadername' ||
        norm === 'leaderemail' ||
        norm === 'leaderregno' ||
        norm === 'leaderphone' ||
        norm === 'phone' ||
        norm === 'contactphone' ||
        norm === 'contact' ||
        norm === 'mobile' ||
        norm === 'faculty' ||
        norm === 'department' ||
        norm === 'track' ||
        norm === 'trackname' ||
        norm === 'competitiontrack' ||
        norm === 'solutiontitle' ||
        norm === 'projecttitle' ||
        norm === 'pitchsummary' ||
        norm === 'summary' ||
        norm === 'azureservices' ||
        norm === 'rulesaccepted' ||
        norm === 'agreed' ||
        norm === 'terms' ||
        norm === 'codeofconduct' ||
        norm === 'memberscount' ||
        norm === 'teamsize' ||
        norm === 'registrationtype'
      );
    };

    // 1. Configured custom form fields from current hackathon
    if (currentHackathon?.customFormFields && Array.isArray(currentHackathon.customFormFields)) {
      currentHackathon.customFormFields.forEach((f: any) => {
        if (f && f.id && !isInternalOrCoreKey(f.id)) {
          fieldsMap.set(f.id, f.label || f.id.replace(/_/g, ' '));
        }
      });
    }

    // 2. Any additional custom form response fields submitted by squads
    const list = filteredSquads.length > 0 ? filteredSquads : squads;
    list.forEach((s) => {
      if (s.customResponses && typeof s.customResponses === 'object') {
        Object.keys(s.customResponses).forEach((key) => {
          if (!isInternalOrCoreKey(key) && !fieldsMap.has(key)) {
            // Try case-insensitive lookup in currentHackathon.customFormFields
            const matched = currentHackathon?.customFormFields?.find(
              (cf: any) => cf.id?.toLowerCase() === key.toLowerCase()
            );
            if (matched && matched.label) {
              fieldsMap.set(key, matched.label);
            } else {
              const formatted = key
                .replace(/_/g, ' ')
                .replace(/([A-Z])/g, ' $1')
                .trim()
                .split(' ')
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' ');
              fieldsMap.set(key, formatted);
            }
          }
        });
      }
    });

    return Array.from(fieldsMap.entries()).map(([id, label]) => ({ id, label }));
  }, [currentHackathon, filteredSquads, squads]);

  // All customizable column definitions including standard core and dynamic custom form questions
  const allAvailableColumns = React.useMemo(() => {
    const list: ColumnDefinition[] = [...CORE_COLUMN_OPTIONS];
    registrationFormFields.forEach((rf) => {
      list.push({
        id: `custom_${rf.id}`,
        label: rf.label,
        category: 'custom',
        defaultVisible: true,
      });
    });
    return list;
  }, [registrationFormFields]);

  // Synchronize new custom form fields into selectedColumnIds
  useEffect(() => {
    setSelectedColumnIds((prev) => {
      const next = new Set(prev);
      registrationFormFields.forEach((rf) => {
        const key = `custom_${rf.id}`;
        if (!prev.has(`removed_${key}`)) {
          next.add(key);
        }
      });
      return next;
    });
  }, [registrationFormFields]);

  const handleToggleColumn = (colId: string) => {
    setSelectedColumnIds((prev) => {
      const next = new Set(prev);
      if (next.has(colId)) {
        next.delete(colId);
        next.add(`removed_${colId}`);
      } else {
        next.add(colId);
        next.delete(`removed_${colId}`);
      }
      return next;
    });
  };

  const handleSelectAllColumns = () => {
    const all = new Set<string>();
    allAvailableColumns.forEach((c) => all.add(c.id));
    setSelectedColumnIds(all);
  };

  const handleDeselectAllColumns = () => {
    setSelectedColumnIds(new Set(['squadId', 'teamName']));
  };

  const handleResetColumns = () => {
    const defaults = new Set<string>();
    allAvailableColumns.filter((c) => c.defaultVisible).forEach((c) => defaults.add(c.id));
    setSelectedColumnIds(defaults);
  };

  const handleExportExcel = (useCustomizedOnly: boolean = false) => {
    const listToExport = filteredSquads.length > 0 ? filteredSquads : squads;
    if (listToExport.length === 0) {
      showToast({
        type: 'warning',
        title: 'No Registrations to Export',
        message: 'There are no registered squads available to export.',
      });
      return;
    }

    exportHackathonSquadsToExcel(
      listToExport,
      currentHackathon?.name || 'Hackathon',
      useCustomizedOnly ? selectedColumnIds : undefined,
      registrationFormFields
    );

    showToast({
      type: 'success',
      title: 'Excel Workbook Downloaded',
      message: `Exported ${listToExport.length} squads with full team and member details to Excel (.xlsx).`,
    });
  };

  const handleExportSingleSquadExcel = (squad: HackathonTeamRecord) => {
    exportSingleSquadToExcel(
      squad,
      currentHackathon?.name || 'Hackathon',
      registrationFormFields
    );
    showToast({
      type: 'success',
      title: 'Squad Excel Sheet Downloaded',
      message: `Exported clean Excel sheet for "${squad.teamName}".`,
    });
  };

  const formatCustomFieldForExport = (val: any): string => {
    if (val === undefined || val === null || val === '') return '';
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (Array.isArray(val)) return val.join('; ');
    return String(val);
  };

  // Export 1: ALL SQUAD MEMBERS & PARTICIPANTS CSV (1 row per participant, beautifully organized)
  const handleExportEveryMemberCsv = () => {
    const listToExport = filteredSquads.length > 0 ? filteredSquads : squads;
    if (listToExport.length === 0) {
      showToast({
        type: 'warning',
        title: 'No Registrations to Export',
        message: 'There are no registered squads or members available to export.',
      });
      return;
    }

    const escape = (val: any) => {
      let s = String(val ?? '');
      if (/^[\s]*[=+\-@\t\r]/.test(s)) {
        s = `'${s}`;
      }
      return `"${s.replace(/"/g, '""')}"`;
    };
    const baseHeaders = [
      'Squad ID',
      'Team Name',
      'Competition Track',
      'Squad Strength',
      'Member #',
      'Participant Role',
      'Student Full Name',
      'Student Enrolment ID',
      'University Email',
      'Contact Phone',
      'Solution Title',
      'Pitch Summary',
      'Registration Status',
      'Submission Date',
    ];

    const customHeaders = registrationFormFields.map((f) => escape(f.label));
    const allHeaders = [...baseHeaders.map(escape), ...customHeaders].join(',');
    let csv = `${allHeaders}\n`;

    let rowCount = 0;
    listToExport.forEach((s) => {
      const squadSize = s.membersCount || (s.members ? s.members.length + 1 : 1);
      const customColValues = registrationFormFields.map((f) => {
        const val = s.customResponses ? s.customResponses[f.id] : undefined;
        return escape(formatCustomFieldForExport(val));
      });

      // 1. Leader / Captain row
      const leaderRow = [
        escape(s.id),
        escape(s.teamName),
        escape(s.trackName || 'General Track'),
        squadSize,
        '1',
        escape('Squad Captain / Lead'),
        escape(s.leaderName),
        escape(s.leaderRegNo),
        escape(s.leaderEmail),
        escape(s.leaderPhone),
        escape(s.solutionTitle),
        escape(s.pitchSummary),
        escape(s.status),
        escape(s.submittedAt || (s as any).createdAt),
        ...customColValues,
      ];
      csv += leaderRow.join(',') + '\n';
      rowCount++;

      // 2. Teammates rows
      if (s.members && s.members.length > 0) {
        s.members.forEach((m: any, idx: number) => {
          const memberRow = [
            escape(s.id),
            escape(s.teamName),
            escape(s.trackName || 'General Track'),
            squadSize,
            String(idx + 2),
            escape(`Squad Member 0${idx + 2}`),
            escape(m.name || `Member ${idx + 2}`),
            escape(m.regNo || ''),
            escape(m.email || ''),
            escape(m.phone || s.leaderPhone || ''),
            escape(s.solutionTitle),
            escape(s.pitchSummary),
            escape(s.status),
            escape(s.submittedAt || (s as any).createdAt),
            ...customColValues,
          ];
          csv += memberRow.join(',') + '\n';
          rowCount++;
        });
      }
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanName = (currentHackathon?.name || 'Hackathon').replace(/[^a-z0-9]/gi, '_');
    const filename = `${cleanName}_All_Members_Details.csv`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'Member Details Exported',
      message: `Exported ${rowCount} total participant records with organized columns to ${filename}.`,
    });
  };

  // Export 2: SQUADS SUMMARY CSV (1 row per squad with dedicated member columns + custom fields)
  const handleExportRosterCsv = () => {
    const listToExport = filteredSquads.length > 0 ? filteredSquads : squads;
    if (listToExport.length === 0) {
      showToast({
        type: 'warning',
        title: 'No Registrations to Export',
        message: 'There are no registered squads available to export.',
      });
      return;
    }

    const escape = (val: any) => {
      let s = String(val ?? '');
      if (/^[\s]*[=+\-@\t\r]/.test(s)) {
        s = `'${s}`;
      }
      return `"${s.replace(/"/g, '""')}"`;
    };

    // Determine max teammates across all squads (at least 3 member slots: Member 2, 3, 4)
    const maxTeammates = Math.max(
      3,
      ...listToExport.map((s) => (s.members ? s.members.length : 0))
    );

    const baseHeaders = [
      'Squad ID',
      'Team Name',
      'Competition Track',
      'Squad Strength',
      'Registration Status',
      'Submission Date',
      'Captain Name',
      'Captain Enrolment ID',
      'Captain Email',
      'Captain Phone',
    ];

    const memberHeaders: string[] = [];
    for (let i = 2; i <= maxTeammates + 1; i++) {
      memberHeaders.push(`Member 0${i} Name`, `Member 0${i} Enrolment ID`, `Member 0${i} Email`);
    }

    const summaryAndProjectHeaders = [
      'All Teammates Summary',
      'Solution Title',
      'Pitch Summary',
    ];

    const customHeaders = registrationFormFields.map((f) => escape(f.label));
    const allHeaders = [
      ...baseHeaders.map(escape),
      ...memberHeaders.map(escape),
      ...summaryAndProjectHeaders.map(escape),
      ...customHeaders,
    ].join(',');
    let csv = `${allHeaders}\n`;

    listToExport.forEach((s) => {
      const squadSize = s.membersCount || (s.members ? s.members.length + 1 : 1);

      // Dedicated member cells
      const memberCells: string[] = [];
      for (let i = 0; i < maxTeammates; i++) {
        const m = s.members && s.members[i] ? s.members[i] : null;
        memberCells.push(
          escape(m ? m.name : ''),
          escape(m ? m.regNo : ''),
          escape(m ? m.email : '')
        );
      }

      // Readable roster summary
      const rosterSummaryParts = [
        `1. [Captain] ${s.leaderName} (${s.leaderRegNo || 'No ID'})`,
        ...(s.members || []).map(
          (m: any, idx: number) =>
            `${idx + 2}. ${m.name || 'Member'} (${m.regNo || 'No ID'})`
        ),
      ];
      const rosterSummary = rosterSummaryParts.join(' | ');

      const customColValues = registrationFormFields.map((f) => {
        const val = s.customResponses ? s.customResponses[f.id] : undefined;
        return escape(formatCustomFieldForExport(val));
      });

      const squadRow = [
        escape(s.id),
        escape(s.teamName),
        escape(s.trackName || 'General Track'),
        squadSize,
        escape(s.status),
        escape(s.submittedAt || (s as any).createdAt),
        escape(s.leaderName),
        escape(s.leaderRegNo),
        escape(s.leaderEmail),
        escape(s.leaderPhone),
        ...memberCells,
        escape(rosterSummary),
        escape(s.solutionTitle),
        escape(s.pitchSummary),
        ...customColValues,
      ];
      csv += squadRow.join(',') + '\n';
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanName = (currentHackathon?.name || 'Hackathon').replace(/[^a-z0-9]/gi, '_');
    const filename = `${cleanName}_Squads_Summary.csv`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'Squads Summary CSV Downloaded',
      message: `Exported ${listToExport.length} team registrations with structured member columns to ${filename}.`,
    });
  };

  // Export 3: SINGLE SQUAD CSV (1 clean tabular sheet for Excel/Sheets)
  const handleExportSingleSquadCsv = (squad: HackathonTeamRecord) => {
    const escape = (val: any) => {
      let s = String(val ?? '');
      if (/^[\s]*[=+\-@\t\r]/.test(s)) {
        s = `'${s}`;
      }
      return `"${s.replace(/"/g, '""')}"`;
    };
    const squadSize = squad.membersCount || (squad.members ? squad.members.length + 1 : 1);

    const baseHeaders = [
      'Squad ID',
      'Team Name',
      'Competition Track',
      'Squad Strength',
      'Member #',
      'Participant Role',
      'Student Full Name',
      'Student Enrolment ID',
      'University Email',
      'Contact Phone',
      'Solution Title',
      'Pitch Summary',
      'Registration Status',
      'Submission Date',
    ];

    const customHeaders = registrationFormFields.map((f) => escape(f.label));
    const allHeaders = [...baseHeaders.map(escape), ...customHeaders].join(',');
    let csv = `${allHeaders}\n`;

    const customColValues = registrationFormFields.map((f) => {
      const val = squad.customResponses ? squad.customResponses[f.id] : undefined;
      return escape(formatCustomFieldForExport(val));
    });

    // 1. Leader row
    const leaderRow = [
      escape(squad.id),
      escape(squad.teamName),
      escape(squad.trackName || 'General Track'),
      squadSize,
      '1',
      escape('Squad Captain / Lead'),
      escape(squad.leaderName),
      escape(squad.leaderRegNo),
      escape(squad.leaderEmail),
      escape(squad.leaderPhone),
      escape(squad.solutionTitle),
      escape(squad.pitchSummary),
      escape(squad.status),
      escape(squad.submittedAt || (squad as any).createdAt),
      ...customColValues,
    ];
    csv += leaderRow.join(',') + '\n';

    // 2. Teammates rows
    if (squad.members && squad.members.length > 0) {
      squad.members.forEach((m: any, idx: number) => {
        const memberRow = [
          escape(squad.id),
          escape(squad.teamName),
          escape(squad.trackName || 'General Track'),
          squadSize,
          String(idx + 2),
          escape(`Squad Member 0${idx + 2}`),
          escape(m.name || `Member ${idx + 2}`),
          escape(m.regNo || ''),
          escape(m.email || ''),
          escape(m.phone || squad.leaderPhone || ''),
          escape(squad.solutionTitle),
          escape(squad.pitchSummary),
          escape(squad.status),
          escape(squad.submittedAt || (squad as any).createdAt),
          ...customColValues,
        ];
        csv += memberRow.join(',') + '\n';
      });
    }

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanTeam = (squad.teamName || 'Squad').replace(/[^a-z0-9]/gi, '_');
    const filename = `${cleanTeam}_Squad_Roster.csv`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'Squad Roster Downloaded',
      message: `Exported clean roster for "${squad.teamName}" to ${filename}.`,
    });
  };

  // Export 4: PRINT / SAVE PDF DOSSIER (Opens a clean printable sheet in a new window)
  const handlePrintSquadDossier = (squad: HackathonTeamRecord) => {
    const esc = (str: unknown) =>
      String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast({
        type: 'warning',
        title: 'Popup Blocked',
        message: 'Please allow popups to open the printable squad dossier.',
      });
      return;
    }

    const membersHtml = (squad.members || [])
      .map(
        (m: any, idx: number) => `
      <div style="padding: 10px; border: 1px solid #E2E8F0; border-radius: 8px; margin-bottom: 8px; background: #F8FAFC;">
        <div style="font-weight: bold; color: #0F172A; font-size: 13px;">${idx + 2}. ${esc(m.name)} &mdash; <span style="font-family: monospace; color: #0078D4;">${esc(m.regNo || 'N/A')}</span></div>
        <div style="font-size: 11px; color: #64748B; margin-top: 2px;">Role: <strong>${esc(m.role || 'Member')}</strong> &bull; Email: ${esc(m.email || 'N/A')}</div>
      </div>`
      )
      .join('');

    const customResponsesHtml = squad.customResponses
      ? Object.entries(squad.customResponses)
          .map(
            ([k, v]) => {
              const matchedField = currentHackathon?.customFormFields?.find(
                (f: any) => f.id === k || f.id?.toLowerCase() === k.toLowerCase()
              );
              const label = matchedField?.label || k.replace(/_/g, ' ');
              return `
        <tr>
          <td style="padding: 6px 10px; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #475569; font-size: 11px; width: 40%; text-transform: capitalize;">${esc(label)}</td>
          <td style="padding: 6px 10px; border-bottom: 1px solid #E2E8F0; color: #0F172A; font-size: 11px;">${esc(Array.isArray(v) ? v.join(', ') : String(v ?? ''))}</td>
        </tr>`;
            }
          )
          .join('')
      : '';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${esc(squad.teamName)} - Official Squad Dossier</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #0F172A; background: #FFF; line-height: 1.4; }
          .header { border-bottom: 2px solid #0078D4; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-start; }
          .title { font-size: 20px; font-weight: 800; color: #0B1426; }
          .sub { font-size: 11px; color: #64748B; margin-top: 4px; font-family: monospace; }
          .section { margin-bottom: 20px; }
          .section-title { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #0078D4; margin-bottom: 8px; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; }
          .badge { display: inline-block; padding: 3px 8px; border-radius: 999px; font-size: 10px; font-weight: bold; background: #EFF6FF; color: #0078D4; border: 1px solid #BFDBFE; }
          table { width: 100%; border-collapse: collapse; }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">${esc(squad.teamName)}</div>
            <div class="sub">Squad ID: ${esc(squad.id)} &bull; Hackathon: ${esc(currentHackathon?.name || squad.hackathonName || 'Hackathon')}</div>
            <div style="font-size: 12px; font-weight: 600; color: #0078D4; margin-top: 4px;">Track: ${esc(squad.trackName)}</div>
          </div>
          <div style="text-align: right;">
            <span class="badge">${esc(squad.status)}</span>
            <div style="font-size: 10px; color: #64748B; margin-top: 4px;">Strength: ${esc(squad.membersCount || (squad.members ? squad.members.length + 1 : 1))} Participants</div>
          </div>
        </div>

        ${customResponsesHtml ? `
        <div class="section">
          <div class="section-title">Submitted Form Details (Official Application Answers)</div>
          <table>${customResponsesHtml}</table>
        </div>` : ''}

        <div class="section">
          <div class="section-title">Team Leader & Captain</div>
          <div style="padding: 12px; border: 1px solid #CBD5E1; border-radius: 8px; background: #F1F5F9;">
            <div style="font-size: 14px; font-weight: 700; color: #0F172A;">${esc(squad.leaderName)}</div>
            ${squad.leaderRegNo ? `<div style="font-size: 11px; font-family: monospace; color: #0078D4; font-weight: bold; margin-top: 2px;">Student Reg No: ${esc(squad.leaderRegNo)}</div>` : ''}
            <div style="font-size: 11px; color: #475569; margin-top: 4px;">
              ${squad.leaderEmail ? `Email: <strong>${esc(squad.leaderEmail)}</strong>` : ''} ${squad.leaderPhone ? `&bull; Phone: <strong>${esc(squad.leaderPhone)}</strong>` : ''}
            </div>
          </div>
        </div>

        ${squad.members && squad.members.length > 0 ? `
        <div class="section">
          <div class="section-title">Squad Members Roster (${squad.members.length} Members)</div>
          ${membersHtml}
        </div>` : ''}

        ${Boolean(squad.solutionTitle || squad.pitchSummary || (squad.azureServices && squad.azureServices.length > 0)) ? `
        <div class="section">
          <div class="section-title">Technical Proposal & Solution Blueprint</div>
          ${squad.solutionTitle ? `<div style="font-size: 13px; font-weight: bold; color: #0F172A;">${esc(squad.solutionTitle)}</div>` : ''}
          ${squad.pitchSummary ? `<div style="font-size: 11px; color: #334155; margin-top: 4px; white-space: pre-wrap; background: #F8FAFC; padding: 10px; border-radius: 8px; border: 1px solid #E2E8F0;">${esc(squad.pitchSummary)}</div>` : ''}
          ${squad.azureServices?.length ? `<div style="margin-top: 8px; font-size: 11px; color: #64748B;">Planned Azure Services: <strong>${esc(squad.azureServices.join(', '))}</strong></div>` : ''}
        </div>` : ''}

        <div style="margin-top: 30px; text-align: center;">
          <button onclick="window.print()" style="padding: 8px 16px; background: #0078D4; color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">Print / Save PDF</button>
        </div>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  // Export 5: COMPLETE JSON DATASET (Clean, structured, formatted hierarchy)
  const handleExportDatasetJson = () => {
    const listToExport = filteredSquads.length > 0 ? filteredSquads : squads;
    if (listToExport.length === 0) {
      showToast({
        type: 'warning',
        title: 'No Data to Export',
        message: 'No registrations are available.',
      });
      return;
    }

    const structuredData = listToExport.map((s) => ({
      squadId: s.id,
      teamName: s.teamName,
      competitionTrack: s.trackName || 'General Track',
      status: s.status,
      submittedDate: s.submittedAt || (s as any).createdAt,
      totalSquadStrength: s.membersCount || (s.members ? s.members.length + 1 : 1),
      captain: {
        name: s.leaderName,
        enrolmentId: s.leaderRegNo,
        email: s.leaderEmail,
        phone: s.leaderPhone,
      },
      teammates: (s.members || []).map((m: any, idx: number) => ({
        memberNumber: idx + 2,
        name: m.name,
        enrolmentId: m.regNo || '',
        email: m.email || '',
        phone: m.phone || '',
        role: m.role || 'Member',
      })),
      projectSubmission: {
        solutionTitle: s.solutionTitle || '',
        pitchSummary: s.pitchSummary || '',
        plannedAzureServices: s.azureServices || [],
      },
      customQuestionResponses: s.customResponses || {},
    }));

    const jsonStr = JSON.stringify(structuredData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanName = (currentHackathon?.name || 'Hackathon').replace(/[^a-z0-9]/gi, '_');
    const filename = `${cleanName}_Organized_Dataset.json`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'JSON Dataset Downloaded',
      message: `Exported clean, structured dataset for ${listToExport.length} squads to ${filename}.`,
    });
  };

  const handleDownloadSquadPass = (squad: HackathonTeamRecord) => {
    const hackathonUsesTrack = currentHackathon
      ? (currentHackathon.showTracks !== false && (currentHackathon.tracks?.length || 0) > 0) ||
        Boolean(
          currentHackathon.customFormFields?.some(
            (f: any) =>
              (f?.id || '').toLowerCase().includes('track') ||
              (f?.label || '').toLowerCase().includes('track')
          )
        )
      : Boolean(squad.trackName);

    const passData: EventPassData = {
      ticketNumber: squad.id || squad.ticketNumber || 'SQUAD-PASS',
      teamName: squad.teamName,
      studentName: squad.leaderName,
      enrolmentId: squad.leaderRegNo || '',
      email: squad.leaderEmail || '',
      phone: squad.leaderPhone || '',
      faculty: '',
      trackName: hackathonUsesTrack ? squad.trackName || '' : '',
      membersCount: squad.membersCount || (squad.members ? squad.members.length + 1 : 1),
      members: squad.members || [],
      solutionTitle: squad.solutionTitle || '',
      eventTitle: currentHackathon?.name || squad.hackathonName || 'Hackathon Competition',
      eventDate:
        currentHackathon?.timelineRange && currentHackathon.timelineRange !== 'TBD'
          ? currentHackathon.timelineRange
          : '',
      eventTime: (currentHackathon as any)?.eventTime || '',
      eventVenue: currentHackathon?.venue || '',
      customResponses: squad.customResponses,
    };
    downloadPassFile(passData);
    showToast({
      type: 'success',
      title: 'Squad Pass Downloaded',
      message: `Generated QR pass for squad "${squad.teamName}".`,
    });
  };

  const handleUpdateSquadStatus = async (squadId: string, newStatus: string) => {
    try {
      await apiUpdateRegistrationStatus(squadId, newStatus);
      setSquads((prev) =>
        prev.map((s) => (s.id === squadId ? { ...s, status: newStatus as any } : s))
      );
      if (selectedSquad?.id === squadId) {
        setSelectedSquad((prev) => (prev ? { ...prev, status: newStatus as any } : null));
      }
      showToast({
        type: 'success',
        title: 'Status Updated',
        message: `Squad status set to "${newStatus}".`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Status Update Failed',
        message: err.message || 'Could not update status.',
      });
    }
  };

  const handleDeleteSquad = async (squadId: string, teamName: string) => {
    if (!window.confirm(`Are you sure you want to delete squad registration for "${teamName}"?`)) {
      return;
    }
    try {
      await apiDeleteRegistration(squadId);
      setSquads((prev) => prev.filter((s) => s.id !== squadId));
      if (selectedSquad?.id === squadId) {
        setIsSquadDetailsModalOpen(false);
        setSelectedSquad(null);
      }
      showToast({
        type: 'success',
        title: 'Squad Registration Deleted',
        message: `Removed squad "${teamName}" from database.`,
      });
    } catch (err: any) {
      setSquads((prev) => prev.filter((s) => s.id !== squadId));
      if (selectedSquad?.id === squadId) {
        setIsSquadDetailsModalOpen(false);
        setSelectedSquad(null);
      }
      showToast({
        type: 'info',
        title: 'Squad Removed',
        message: err.message || 'Removed from active roster.',
      });
    }
  };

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
            Create hackathons, organize challenge tracks, manage team spaces, and review applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/hackathons"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-[#0078D4] text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
            title="Preview live public hackathons page"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Hackathons Page</span>
          </Link>
          {currentHackathon && (
            <>
              <button
                onClick={handleOpenEditModal}
                className="px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50/80 hover:bg-blue-100 text-[#0078D4] text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Edit competition name, theme, edition, dates, venue, and prizes"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>
              <Link
                to={`/hackathons/${currentHackathon.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
                title="View public hackathon detail page"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                <span>Public View</span>
              </Link>
              <button
                onClick={handleExportRosterCsv}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer"
                title="Download full squad roster with all details as CSV"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Export Roster (CSV)</span>
              </button>
              <button
                onClick={handleSaveHackathon}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Hackathon</span>
              </button>
              <button
                onClick={handleDeleteHackathon}
                className="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </>
          )}
          <button
            onClick={handleOpenCreateModal}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Hackathon</span>
          </button>
        </div>
      </div>

      {/* 2. COMPETITION PICKER TABS */}
      {hackathonsList.length > 0 && (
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
          onClick={handleOpenCreateModal}
          className="text-xs font-bold text-[#0078D4] hover:underline flex items-center gap-1 shrink-0 pr-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Edition</span>
        </button>
      </div>
      )}

      {!currentHackathon ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs space-y-4">
          <Trophy className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-extrabold text-[#0B1426]">No Hackathons Created Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Get started by creating your first national hackathon or code sprint edition.
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Hackathon</span>
          </button>
        </div>
      ) : (
      <>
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
            <div className="text-xs font-mono text-cyan-400 pt-1 flex flex-wrap items-center gap-3">
              <span>Timeline: <strong>{currentHackathon.timelineRange}</strong></span>
              <span>•</span>
              <span>Cutoff: <strong>{currentHackathon.registrationCutoff}</strong></span>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleOpenEditModal('general')}
                className="text-xs text-white hover:text-cyan-300 underline font-sans flex items-center gap-1 cursor-pointer"
              >
                <Edit className="w-3 h-3" />
                <span>Edit All Details</span>
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => handleOpenEditModal('form')}
                className="text-xs text-white hover:text-cyan-300 underline font-sans flex items-center gap-1 cursor-pointer"
              >
                <FileText className="w-3 h-3" />
                <span>Reg Form Questions ({(currentHackathon.customFormFields || []).length})</span>
              </button>
            </div>
          </div>

          {/* 3 Metric Pills */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Prize Pool</span>
              <div className="text-sm sm:text-base font-bold text-amber-300 font-mono mt-0.5 truncate">
                {currentHackathon.totalPool || 'Hidden'}
              </div>
              <span className={`text-[10px] font-mono ${currentHackathon.hidePrizePool ? 'text-amber-400' : 'text-cyan-400'}`}>
                {currentHackathon.hidePrizePool ? 'Hidden from Public' : 'Guaranteed'}
              </span>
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
              <div className="flex items-center gap-2">
                {currentHackathon.hidePrizePool && (
                  <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 font-mono font-bold px-2 py-0.5 rounded">
                    HIDDEN ON PUBLIC
                  </span>
                )}
                <span className="text-xs font-mono font-bold text-emerald-600">
                  {currentHackathon.totalPool}
                </span>
              </div>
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

          {/* Perks & Deliverables Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#0078D4]" />
                <span>Perks &amp; Deliverables</span>
              </h3>
              <button
                type="button"
                onClick={handleOpenEditModal}
                className="text-xs font-semibold text-[#0078D4] hover:underline flex items-center gap-1"
              >
                <Edit className="w-3 h-3" />
                <span>Edit Perks</span>
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {(currentHackathon.perks && currentHackathon.perks.length > 0
                ? currentHackathon.perks
                : DEFAULT_HACKATHON_PERKS
              ).map((p, idx) => (
                <div key={idx} className="p-3 rounded-2xl border border-slate-100 bg-slate-50 space-y-1">
                  <div className="font-bold text-slate-900 flex items-center justify-between">
                    <span>{p.title}</span>
                    <span className="text-[10px] font-mono text-[#0078D4] bg-blue-50 px-2 py-0.5 rounded">
                      {p.icon || 'Award'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Registration Form & Questions Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0078D4]" />
                <span>Registration Form Questions</span>
              </h3>
              <button
                type="button"
                onClick={() => handleOpenEditModal('form')}
                className="text-xs font-semibold text-[#0078D4] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit className="w-3 h-3" />
                <span>Customize Form ({(currentHackathon.customFormFields || []).length})</span>
              </button>
            </div>

            {/* Quick Schema Assigner */}
            <div className="p-3.5 bg-blue-50/60 rounded-2xl border border-blue-200/70 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                <span>Assign Form Builder Schema:</span>
                <Link
                  to="/admin/forms"
                  className="text-[11px] text-[#0078D4] hover:underline font-mono"
                >
                  Manage Schemas &gt;
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <select
                  value={selectedSchemaId}
                  onChange={(e) => setSelectedSchemaId(e.target.value)}
                  className="w-full flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                >
                  <option value="">-- Select Form Schema --</option>
                  {availableSchemas.map((schema: any) => (
                    <option key={schema.id || schema._id} value={schema.id || schema._id}>
                      {schema.title || schema.formTitle || schema.targetId || 'Form Schema'} ({schema.fields?.length || 0} fields)
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleQuickAssignSchema}
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  Assign Form
                </button>
              </div>
            </div>

            {/* Questions Preview */}
            <div className="space-y-2 text-xs">
              {(currentHackathon.customFormFields && currentHackathon.customFormFields.length > 0) ? (
                currentHackathon.customFormFields.map((q, idx) => (
                  <div key={q.id || idx} className="p-2.5 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-mono text-[10px] text-slate-400 font-bold">#{idx + 1}</span>
                      <span className="font-semibold text-slate-800 truncate">{q.label}</span>
                      {q.required && <span className="text-[10px] text-rose-500 font-bold">*Required</span>}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#0078D4] border border-blue-200 shrink-0">
                      {q.type}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 text-xs">
                  No custom form questions assigned yet. Select a schema above or click "Customize Form".
                </div>
              )}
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

          {/* Registered Squads & Student Roster Section */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            {/* Top Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-100">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-extrabold text-base text-slate-900 tracking-tight">
                    Registered Teams &amp; Student Roster
                  </h3>
                  <div className="inline-flex items-center divide-x divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 shadow-2xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1">
                      <Users className="w-3.5 h-3.5 text-[#0078D4]" />
                      <strong className="text-slate-900 font-bold">{filteredSquads.length}</strong>
                      <span>{filteredSquads.length === 1 ? 'Team' : 'Teams'}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                      <strong className="text-slate-900 font-bold">{allParticipants.length}</strong>
                      <span>{allParticipants.length === 1 ? 'Participant' : 'Participants'}</span>
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  View registrations for {currentHackathon.name}. Review teams, inspect student details, and export formatted rosters.
                </p>
              </div>

              {/* View Switcher, Filter & Download Actions */}
              <div className="flex flex-wrap items-center gap-2">
                {/* 1. View Switcher Tab (Squads vs Form Fields vs Every Member) */}
                <div className="inline-flex p-0.5 bg-slate-100 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setSquadViewTab('squads')}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                      squadViewTab === 'squads'
                        ? 'bg-white text-[#0078D4] font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Squads ({filteredSquads.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSquadViewTab('form_fields')}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                      squadViewTab === 'form_fields'
                        ? 'bg-white text-[#0078D4] font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Table className="w-3.5 h-3.5" />
                    <span>Form Fields View ({filteredSquads.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSquadViewTab('members')}
                    className={`px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                      squadViewTab === 'members'
                        ? 'bg-white text-[#0078D4] font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Every Student &amp; Member ({allParticipants.length})</span>
                  </button>
                </div>

                {/* 2. Hackathon Scope Toggle */}
                <div className="inline-flex p-0.5 bg-slate-100 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setSquadFilterMode('this_hackathon')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] transition-colors cursor-pointer ${
                      squadFilterMode === 'this_hackathon'
                        ? 'bg-white text-[#0078D4] font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    This Hackathon
                  </button>
                  <button
                    type="button"
                    onClick={() => setSquadFilterMode('all')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] transition-colors cursor-pointer ${
                      squadFilterMode === 'all'
                        ? 'bg-white text-[#0078D4] font-bold shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    All ({squads.length})
                  </button>
                </div>

                {/* 3. Search Bar */}
                <div className="relative w-full sm:w-56">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search student, squad, reg no..."
                    className="w-full text-xs pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
                  />
                </div>

                {/* 4. Refresh */}
                <button
                  type="button"
                  onClick={fetchSquads}
                  className="p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  title="Refresh squads list"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>

                {/* Download Excel (.xlsx) Option */}
                <button
                  type="button"
                  onClick={() => handleExportExcel(false)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  title="Download complete multi-sheet Excel workbook with all team details (.xlsx)"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Download Excel (.xlsx)</span>
                </button>

                {/* Customize Columns Option */}
                <button
                  type="button"
                  onClick={() => setIsColumnsModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  title="Customize columns for tables and exports"
                >
                  <Sliders className="w-3.5 h-3.5 text-slate-500" />
                  <span>Customize Columns</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-blue-100 text-[#0078D4] text-[10px] font-bold">
                    {selectedColumnIds.size}
                  </span>
                </button>

                {/* Download Every Member Details (CSV) */}
                <button
                  type="button"
                  onClick={handleExportEveryMemberCsv}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Download Every Student & Member Details CSV"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Members CSV</span>
                </button>

                {/* Download Squads Summary (CSV) */}
                <button
                  type="button"
                  onClick={handleExportRosterCsv}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Export Squads Summary to CSV"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Squads CSV</span>
                </button>

                {/* Download JSON Dataset */}
                <button
                  type="button"
                  onClick={handleExportDatasetJson}
                  className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  title="Download full JSON dataset"
                >
                  <FileText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* TAB VIEW 1: SQUADS / GROUPS OVERVIEW TABLE */}
            {squadViewTab === 'squads' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                    <tr>
                      <th className="py-2.5 px-3">Squad ID &amp; Name</th>
                      <th className="py-2.5 px-3">Track</th>
                      <th className="py-2.5 px-3">Team Leader (Captain)</th>
                      <th className="py-2.5 px-3">Squad Members (Roster)</th>
                      <th className="py-2.5 px-3">Size</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredSquads.map((squad) => (
                      <tr key={squad.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-3">
                          <span className="font-bold text-slate-900 block text-xs">{squad.teamName}</span>
                          <span className="text-[10px] font-mono text-cyan-600 font-semibold">{squad.id}</span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="text-[11px] text-[#0078D4] font-medium block">
                            {squad.trackName ? squad.trackName.split('&')[0] : '—'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-600">
                          <div className="text-slate-900 font-semibold flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-500" />
                            <span>{squad.leaderName}</span>
                          </div>
                          <div className="text-[10px] text-[#0078D4] font-mono font-bold">
                            {squad.leaderRegNo || 'N/A'}
                          </div>
                          {squad.leaderEmail && (
                            <div className="text-[10px] text-slate-400 truncate max-w-[160px]">
                              {squad.leaderEmail}
                            </div>
                          )}
                        </td>
                        {/* Squad Members Preview Badges */}
                        <td className="py-3 px-3">
                          {squad.members && squad.members.length > 0 ? (
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {squad.members.map((m: any, idx: number) => (
                                <span
                                  key={idx}
                                  className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80 inline-flex items-center gap-1"
                                  title={`${m.name} (${m.role || 'Member'}) • Reg: ${m.regNo || 'N/A'} • Email: ${m.email || 'N/A'}`}
                                >
                                  <span className="font-semibold text-slate-800">{m.name.split(' ')[0]}</span>
                                  {m.regNo && <span className="text-[#0078D4] font-bold">({m.regNo})</span>}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">Solo Captain Entry</span>
                          )}
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold">
                          {squad.membersCount || (squad.members ? squad.members.length + 1 : 1)} /{' '}
                          {currentHackathon.teamSizeMax || 5}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              squad.status === 'Approved'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : squad.status === 'Waitlisted'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {squad.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedSquad(squad);
                                setIsSquadDetailsModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 text-[#0078D4] transition-colors cursor-pointer"
                              title="View full squad & member details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleExportSingleSquadExcel(squad)}
                              className="p-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                              title="Download this squad's Excel sheet (.xlsx)"
                            >
                              <FileSpreadsheet className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleExportSingleSquadCsv(squad)}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 text-emerald-600 transition-colors cursor-pointer"
                              title="Download this squad's full CSV sheet"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadSquadPass(squad)}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-cyan-50 hover:border-cyan-300 text-cyan-700 transition-colors cursor-pointer"
                              title="Download official squad pass (QR)"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSquad(squad.id, squad.teamName)}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-300 text-rose-500 transition-colors cursor-pointer"
                              title="Delete squad registration"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredSquads.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-slate-400">
                          <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p className="text-xs font-semibold text-slate-600">No registered squads found</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            When teams register for {currentHackathon.name}, they will appear here with full details.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB VIEW 2: DYNAMIC FORM SUBMISSIONS (EVERY REGISTRATION FIELD AS COLUMN HEADER) */}
            {squadViewTab === 'form_fields' && (
              <div className="overflow-x-auto">
                {registrationFormFields.length === 0 ? (
                  <div className="py-12 text-center text-slate-400">
                    <Table className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-600">No Custom Form Fields Configured</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Configure custom registration questions in the "Customize Form" tab above to display their column headers here.
                    </p>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs text-slate-700">
                    <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                      <tr>
                        <th className="py-2.5 px-3 sticky left-0 bg-slate-50 z-10 shadow-xs">Squad ID &amp; Team</th>
                        <th className="py-2.5 px-3 whitespace-nowrap">Captain (Leader)</th>
                        {registrationFormFields
                          .filter((field) => selectedColumnIds.has(`custom_${field.id}`))
                          .map((field) => (
                            <th key={field.id} className="py-2.5 px-3 whitespace-nowrap min-w-[160px] max-w-[280px]">
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-700 normal-case text-xs">{field.label}</span>
                                <span className="text-[9px] font-mono text-slate-400 font-normal lowercase">{field.id}</span>
                              </div>
                            </th>
                          ))}
                        <th className="py-2.5 px-3 whitespace-nowrap">Status</th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {filteredSquads.map((squad) => (
                        <tr key={squad.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-3 sticky left-0 bg-white z-10 shadow-xs">
                            <span className="font-bold text-slate-900 block text-xs">{squad.teamName}</span>
                            <span className="text-[10px] font-mono text-cyan-600 font-semibold">{squad.id}</span>
                          </td>
                          <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                            <div className="text-slate-900 font-semibold flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-amber-500" />
                              <span>{squad.leaderName}</span>
                            </div>
                            <div className="text-[10px] text-[#0078D4] font-mono font-bold">
                              {squad.leaderRegNo || 'N/A'}
                            </div>
                          </td>
                          {registrationFormFields
                            .filter((field) => selectedColumnIds.has(`custom_${field.id}`))
                            .map((field) => {
                            const val = squad.customResponses ? squad.customResponses[field.id] : undefined;
                            const isUrl =
                              typeof val === 'string' && (val.startsWith('http://') || val.startsWith('https://'));
                            const isEmail =
                              typeof val === 'string' && val.includes('@') && !val.includes(' ');
                            const isEmpty = val === undefined || val === null || val === '';

                            return (
                              <td key={field.id} className="py-3 px-3 min-w-[160px] max-w-[280px]">
                                {isEmpty ? (
                                  <span className="text-slate-300 italic text-[11px]">—</span>
                                ) : typeof val === 'boolean' ? (
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      val
                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                                    }`}
                                  >
                                    {val ? 'Yes / Agreed' : 'No'}
                                  </span>
                                ) : Array.isArray(val) ? (
                                  <div className="flex flex-wrap gap-1">
                                    {val.map((item: any, i: number) => (
                                      <span
                                        key={i}
                                        className="text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-[#0078D4] border border-blue-100 font-medium"
                                      >
                                        {String(item)}
                                      </span>
                                    ))}
                                  </div>
                                ) : isUrl ? (
                                  <a
                                    href={val}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#0078D4] hover:underline flex items-center gap-1 text-[11px] font-mono truncate"
                                    title={val}
                                  >
                                    <span className="truncate">{val.replace(/^https?:\/\//, '')}</span>
                                    <ExternalLink className="w-3 h-3 shrink-0" />
                                  </a>
                                ) : isEmail ? (
                                  <a
                                    href={`mailto:${val}`}
                                    className="text-[#0078D4] hover:underline text-[11px] truncate block"
                                    title={val}
                                  >
                                    {val}
                                  </a>
                                ) : (
                                  <span
                                    className="text-[11px] text-slate-700 block truncate"
                                    title={String(val)}
                                  >
                                    {String(val)}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                squad.status === 'Approved'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : squad.status === 'Waitlisted'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {squad.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedSquad(squad);
                                  setIsSquadDetailsModalOpen(true);
                                }}
                                className="p-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 text-[#0078D4] transition-colors cursor-pointer"
                                title="View full squad & member details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleExportSingleSquadExcel(squad)}
                                className="p-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                                title="Download this squad's Excel sheet (.xlsx)"
                              >
                                <FileSpreadsheet className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleExportSingleSquadCsv(squad)}
                                className="p-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 text-emerald-600 transition-colors cursor-pointer"
                                title="Download this squad's full CSV sheet"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDownloadSquadPass(squad)}
                                className="p-1.5 rounded-lg border border-slate-200 hover:bg-cyan-50 hover:border-cyan-300 text-cyan-700 transition-colors cursor-pointer"
                                title="Download official squad pass (QR)"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSquad(squad.id, squad.teamName)}
                                className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-300 text-rose-500 transition-colors cursor-pointer"
                                title="Delete squad registration"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredSquads.length === 0 && (
                        <tr>
                          <td
                            colSpan={
                              registrationFormFields.filter((f) =>
                                selectedColumnIds.has(`custom_${f.id}`)
                              ).length + 4
                            }
                            className="py-12 text-center text-slate-400"
                          >
                            <Table className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs font-semibold text-slate-600">No form submissions found</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              When teams submit registration form responses for {currentHackathon.name}, they will appear here under their respective column headers.
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* TAB VIEW 3: EVERY STUDENT & MEMBER INDIVIDUAL ROSTER */}
            {squadViewTab === 'members' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                    <tr>
                      <th className="py-2.5 px-3">Participant Name &amp; Role</th>
                      <th className="py-2.5 px-3">Student Enrolment ID</th>
                      <th className="py-2.5 px-3">Squad / Team</th>
                      <th className="py-2.5 px-3">Specialization / Track</th>
                      <th className="py-2.5 px-3">University Email</th>
                      <th className="py-2.5 px-3">Contact Phone</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {allParticipants.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1.5 font-bold text-slate-900">
                            <span>{p.isLeader ? <Award className="w-3.5 h-3.5 text-amber-500" /> : <Users className="w-3.5 h-3.5 text-slate-500" />}</span>
                            <span>{p.name}</span>
                          </div>
                          <span
                            className={`text-[9px] font-semibold px-2 py-0.2 rounded-full inline-block mt-0.5 ${
                              p.isLeader
                                ? 'bg-blue-50 text-[#0078D4] border border-blue-200'
                                : 'bg-slate-100 text-slate-600 border border-slate-200'
                            }`}
                          >
                            {p.participantType}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-[#0078D4]">
                          <span className="bg-blue-50/80 px-2 py-0.5 rounded border border-blue-100">
                            {p.regNo}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSquad(p.squad);
                              setIsSquadDetailsModalOpen(true);
                            }}
                            className="font-bold text-slate-800 hover:text-[#0078D4] hover:underline text-left cursor-pointer"
                            title="Inspect squad details"
                          >
                            {p.teamName}
                          </button>
                          <span className="text-[10px] font-mono text-cyan-600 block">{p.squadId}</span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="text-[11px] text-slate-800 font-medium block">{p.role}</span>
                          <span className="text-[10px] text-[#0078D4] font-medium">{p.trackName}</span>
                        </td>
                        <td className="py-3 px-3">
                          {p.email && p.email !== 'N/A' ? (
                            <a
                              href={`mailto:${p.email}`}
                              className="text-[#0078D4] hover:underline truncate block max-w-[150px]"
                            >
                              {p.email}
                            </a>
                          ) : (
                            <span className="text-slate-400">N/A</span>
                          )}
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-600">{p.phone}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              p.status === 'Approved'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : p.status === 'Waitlisted'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSquad(p.squad);
                              setIsSquadDetailsModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 text-[#0078D4] transition-colors cursor-pointer"
                            title="View full squad & participant dossier"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {allParticipants.length === 0 && (
                      <tr>
                        <td colSpan={9} className="py-12 text-center text-slate-400">
                          <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p className="text-xs font-semibold text-slate-600">No participants recorded</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Individual student and squad member records will appear here as teams register.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
      </>
      )}

      {/* 5. MODAL: CREATE NEW HACKATHON */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-hidden animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center border border-blue-200/60 shrink-0">
                  <Trophy className="w-5 h-5 text-[#0078D4]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                    Create New Hackathon Edition
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Configure competition parameters, dates, tracks, sections, and registration form.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form id="create-hackathon-form" onSubmit={handleCreateHackathon} className="flex flex-col flex-1 overflow-hidden">
              <HackathonEditorFormBody
                formData={newHackathon}
                setFormData={setNewHackathon}
                activeTab={createActiveTab}
                setActiveTab={setCreateActiveTab}
                availableSchemas={availableSchemas}
                selectedSchemaId={selectedSchemaId}
                setSelectedSchemaId={setSelectedSchemaId}
                showToast={showToast}
              />
            </form>

            {/* Sticky Modal Footer */}
            <div className="px-6 sm:px-8 py-3.5 border-t border-slate-100 bg-slate-50/90 shrink-0 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-semibold transition-colors text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="create-hackathon-form"
                className="px-5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold shadow-xs flex items-center gap-1.5 transition-all text-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Hackathon Edition</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5B. MODAL: EDIT HACKATHON DETAILS */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-hidden animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0078D4] flex items-center justify-center border border-blue-200/60 shrink-0">
                  <Edit className="w-5 h-5 text-[#0078D4]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                    Edit Hackathon Details {currentHackathon ? `(${currentHackathon.name})` : ''}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Update competition parameters, tracks, dates, public sections, and registration form.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form id="edit-hackathon-form" onSubmit={handleUpdateHackathonDetails} className="flex flex-col flex-1 overflow-hidden">
              <HackathonEditorFormBody
                formData={editHackathonForm}
                setFormData={setEditHackathonForm}
                activeTab={editActiveTab}
                setActiveTab={setEditActiveTab}
                availableSchemas={availableSchemas}
                selectedSchemaId={selectedSchemaId}
                setSelectedSchemaId={setSelectedSchemaId}
                showToast={showToast}
              />
            </form>

            {/* Sticky Modal Footer */}
            <div className="px-6 sm:px-8 py-3.5 border-t border-slate-100 bg-slate-50/90 shrink-0 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-semibold transition-colors text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="edit-hackathon-form"
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs flex items-center gap-1.5 transition-all text-xs cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save Hackathon Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL: TRACKS STUDIO */}
      {isTrackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-hidden animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-auto animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white shrink-0">
              <h3 className="text-base font-bold text-slate-900">
                Manage Problem Tracks ({currentHackathon.name})
              </h3>
              <button
                type="button"
                onClick={() => setIsTrackModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Tracks Body */}
            <div className="overflow-y-auto px-6 py-5 space-y-4 text-xs flex-1">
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
                      type="button"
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
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                />
                <input
                  type="text"
                  placeholder="Short Description..."
                  value={newTrackDesc}
                  onChange={(e) => setNewTrackDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                />
                <input
                  type="text"
                  placeholder="Tags separated by comma (e.g. Azure Functions, Cosmos DB)"
                  value={newTrackTags}
                  onChange={(e) => setNewTrackTags(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={handleAddTrack}
                  className="w-full py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold transition-all shadow-xs"
                >
                  + Add Track to Competition
                </button>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-slate-100 bg-slate-50 shrink-0 flex justify-end">
              <button
                type="button"
                onClick={() => setIsTrackModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL: SQUAD DETAILS INSPECTOR */}
      {isSquadDetailsModalOpen && selectedSquad && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-hidden animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0078D4] flex items-center justify-center border border-blue-200/60 shrink-0 font-bold">
                  <Users className="w-5 h-5 text-[#0078D4]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                      {selectedSquad.teamName}
                    </h3>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                      {selectedSquad.id}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span className="text-[#0078D4] font-medium">{selectedSquad.trackName}</span>
                    <span>•</span>
                    <span
                      className={`font-semibold px-2 py-0.2 rounded-full text-[10px] border ${
                        selectedSquad.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : selectedSquad.status === 'Waitlisted'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {selectedSquad.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExportSingleSquadCsv(selectedSquad)}
                  className="px-2.5 py-1 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0078D4] text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  title="Export this squad's full roster to CSV"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSquadDetailsModalOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            {/* Scrollable Content */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[calc(92vh-140px)] text-xs">
              {/* 1. Submitted Form Details (Primary when customResponses exist) */}
              {selectedSquad.customResponses && Object.keys(selectedSquad.customResponses).length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#0078D4]" />
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Submitted Form Details ({Object.keys(selectedSquad.customResponses).length} Fields)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0078D4] border border-blue-200">
                      OFFICIAL APPLICATION RESPONSES
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.entries(selectedSquad.customResponses).map(([key, val]) => {
                      const matchedField = currentHackathon?.customFormFields?.find(
                        (f: any) => f.id === key || f.id?.toLowerCase() === key.toLowerCase()
                      );
                      const fieldLabel = matchedField?.label || key.replace(/_/g, ' ');

                      const displayVal =
                        typeof val === 'boolean'
                          ? val
                            ? 'Yes / Agreed'
                            : 'No'
                          : Array.isArray(val)
                          ? val.join(', ')
                          : String(val || '—');
                      const isUrl =
                        typeof val === 'string' &&
                        (val.startsWith('http://') || val.startsWith('https://'));

                      return (
                        <div
                          key={key}
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1"
                        >
                          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide block truncate">
                            {fieldLabel}
                          </span>
                          {isUrl ? (
                            <a
                              href={String(val)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0078D4] hover:underline font-semibold flex items-center gap-1 break-all text-xs"
                            >
                              <span>{String(val)}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          ) : (
                            <span className="font-bold text-slate-900 text-xs block break-words">
                              {displayVal}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Team Leader / Submitter Profile (Only show if leaderName or leaderRegNo exists) */}
              {(selectedSquad.leaderName || selectedSquad.leaderRegNo) && (
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                      PARTICIPANT / TEAM LEADER
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Leader Name</span>
                      <strong className="text-slate-900 block font-semibold">{selectedSquad.leaderName}</strong>
                    </div>
                    {selectedSquad.leaderRegNo && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Student Reg No</span>
                        <strong className="text-[#0078D4] font-mono block font-bold">{selectedSquad.leaderRegNo}</strong>
                      </div>
                    )}
                    {selectedSquad.leaderEmail && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Email Address</span>
                        <a
                          href={`mailto:${selectedSquad.leaderEmail}`}
                          className="text-[#0078D4] hover:underline font-semibold block truncate"
                        >
                          {selectedSquad.leaderEmail}
                        </a>
                      </div>
                    )}
                    {selectedSquad.leaderPhone && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Contact Phone</span>
                        <strong className="text-slate-900 block font-semibold">{selectedSquad.leaderPhone}</strong>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 3. Squad Members Roster (ONLY if members were actually submitted) */}
              {selectedSquad.members && selectedSquad.members.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Squad Members ({selectedSquad.members.length} Members)
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">
                      Total Strength: {selectedSquad.membersCount || selectedSquad.members.length + 1}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedSquad.members.map((m: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0078D4] text-[10px] flex items-center justify-center font-bold font-mono">
                              0{idx + 2}
                            </span>
                            <strong className="text-slate-900 text-xs font-bold">{m.name}</strong>
                          </div>
                          {m.regNo && (
                            <span className="text-[10px] font-mono font-bold bg-blue-50 text-[#0078D4] border border-blue-200 px-2 py-0.5 rounded">
                              {m.regNo}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#0078D4] font-semibold flex items-center justify-between">
                          <span>{m.role || 'Squad Member'}</span>
                        </div>
                        {(m.email || m.phone) && (
                          <div className="text-[10px] text-slate-500 flex flex-wrap items-center justify-between gap-1 pt-1 border-t border-slate-200/60">
                            {m.email && (
                              <a href={`mailto:${m.email}`} className="text-[#0078D4] hover:underline truncate max-w-[180px]">
                                {m.email}
                              </a>
                            )}
                            {m.phone && <span className="font-mono text-slate-600">{m.phone}</span>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Uploaded Payment Receipt */}
              {selectedSquad.paymentReceipt && (
                <div className="space-y-3 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-emerald-600" />
                      <span>Payment Receipt</span>
                    </h4>
                    <a
                      href={selectedSquad.paymentReceipt}
                      download={selectedSquad.paymentReceiptName || `${selectedSquad.teamName || 'squad'}_receipt`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download / View Receipt</span>
                    </a>
                  </div>
                  {selectedSquad.paymentReceiptName && (
                    <div className="text-[11px] font-mono text-slate-600">
                      File: {selectedSquad.paymentReceiptName}
                    </div>
                  )}
                  {!/\.pdf(?:$|[?#])/i.test(selectedSquad.paymentReceiptName || '') &&
                    (/^data:image\//i.test(selectedSquad.paymentReceipt) ||
                      /^https?:\/\//i.test(selectedSquad.paymentReceipt)) && (
                    <img
                      src={selectedSquad.paymentReceipt}
                      alt="Payment Receipt"
                      className="max-h-64 rounded-xl border border-slate-200 bg-white object-contain"
                    />
                  )}
                </div>
              )}

              {/* 5. Technical Proposal & Solution Blueprint (ONLY if actually submitted) */}
              {Boolean(
                selectedSquad.solutionTitle ||
                selectedSquad.pitchSummary ||
                (selectedSquad.azureServices && selectedSquad.azureServices.length > 0)
              ) && (
                <div className="space-y-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Technical Proposal &amp; Solution Blueprint
                  </h4>
                  {selectedSquad.solutionTitle && (
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Solution Title</span>
                      <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                        {selectedSquad.solutionTitle}
                      </p>
                    </div>
                  )}
                  {selectedSquad.pitchSummary && (
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Pitch Synopsis</span>
                      <p className="text-xs text-slate-700 mt-0.5 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100 whitespace-pre-wrap">
                        {selectedSquad.pitchSummary}
                      </p>
                    </div>
                  )}
                  {selectedSquad.azureServices && selectedSquad.azureServices.length > 0 && (
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold mb-1.5">
                        Planned Azure Cloud Services
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedSquad.azureServices.map((srv: string) => (
                          <span
                            key={srv}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0078D4] border border-blue-200 text-[10px] font-semibold"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer with Actions */}
            <div className="px-6 sm:px-8 py-3.5 border-t border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
              {/* Quick Status Setter */}
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold mr-1">Status:</span>
                {(['Approved', 'Pending Review', 'Waitlisted'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleUpdateSquadStatus(selectedSquad.id, st)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      selectedSquad.status === st
                        ? 'bg-[#0078D4] text-white shadow-2xs'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExportSingleSquadExcel(selectedSquad)}
                  className="px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  title="Download squad roster & details as Excel (.xlsx)"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Export Excel</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportSingleSquadCsv(selectedSquad)}
                  className="px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0078D4] text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  title="Download squad roster & details as CSV"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintSquadDossier(selectedSquad)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  title="Print or Save PDF dossier"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-500" />
                  <span>Print Dossier</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSquad(selectedSquad.id, selectedSquad.teamName)}
                  className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  title="Delete registration"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSquadPass(selectedSquad)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Pass</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSquadDetailsModalOpen(false)}
                  className="px-4 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOMIZE COLUMNS MODAL */}
      {isColumnsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-2xs">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Customize Columns &amp; Download Excel
                  </h3>
                  <p className="text-xs text-slate-500">
                    Select the team and participant columns to include in your spreadsheet downloads and views.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsColumnsModalOpen(false)}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Search & Bulk Actions */}
            <div className="px-6 py-3 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="relative w-full sm:w-60">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter columns..."
                  value={columnsSearchTerm}
                  onChange={(e) => setColumnsSearchTerm(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSelectAllColumns}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-[11px] cursor-pointer"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={handleDeselectAllColumns}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-[11px] cursor-pointer"
                >
                  Deselect All
                </button>
                <button
                  type="button"
                  onClick={handleResetColumns}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-[11px] cursor-pointer"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            {/* Column Categories List */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {[
                { key: 'squad', title: 'Team Profile & Info', icon: 'team' },
                { key: 'captain', title: 'Team Captain', icon: 'captain' },
                { key: 'members', title: 'Teammates & Members', icon: 'members' },
                { key: 'project', title: 'Project & Technical Details', icon: 'project' },
                { key: 'custom', title: 'Application Questions', icon: 'form' },
              ].map((cat) => {
                const cols = allAvailableColumns.filter(
                  (c) =>
                    c.category === cat.key &&
                    (c.label.toLowerCase().includes(columnsSearchTerm.toLowerCase()) ||
                      c.id.toLowerCase().includes(columnsSearchTerm.toLowerCase()))
                );

                if (cols.length === 0) return null;

                const activeCount = cols.filter((c) => selectedColumnIds.has(c.id)).length;

                return (
                  <div key={cat.key} className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center">
                          {cat.icon === 'team' && <Layers className="w-3 h-3 text-slate-600" />}
                          {cat.icon === 'captain' && <Award className="w-3 h-3 text-amber-600" />}
                          {cat.icon === 'members' && <Users className="w-3 h-3 text-blue-600" />}
                          {cat.icon === 'project' && <FileText className="w-3 h-3 text-cyan-600" />}
                          {cat.icon === 'form' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        </span>
                        <span>{cat.title}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">
                        {activeCount} of {cols.length} enabled
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cols.map((col) => {
                        const isChecked = selectedColumnIds.has(col.id);
                        return (
                          <label
                            key={col.id}
                            className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                              isChecked
                                ? 'bg-blue-50/70 border-blue-200 text-slate-900 font-semibold shadow-2xs'
                                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleColumn(col.id)}
                              className="w-4 h-4 rounded text-[#0078D4] focus:ring-blue-500 border-slate-300 cursor-pointer"
                            />
                            <div className="flex-1 truncate">
                              <span className="block truncate">{col.label}</span>
                              <span className="text-[10px] font-mono text-slate-400 font-normal">
                                {col.id}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-600 font-medium flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span>
                  <strong className="text-slate-900 font-bold">{selectedColumnIds.size}</strong> columns active
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleExportExcel(true);
                    setIsColumnsModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
                  title="Download an Excel spreadsheet containing only the active columns"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Download Selected as Excel (.xlsx)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsColumnsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-sm cursor-pointer transition-colors"
                >
                  Apply &amp; Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

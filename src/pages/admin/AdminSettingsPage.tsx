import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  RotateCcw,
  Eye,
  CheckCircle2,
  Globe,
  Upload,
  Shield,
  Palette,
  Layers,
  Sparkles,
  Megaphone,
  Target,
  Compass,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  Lock,
  UserCheck,
  Bell,
  Building,
  Radio,
  FileText,
} from 'lucide-react';
import { MicrosoftBanner, MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useNotification } from '../../context/NotificationContext';
import { apiGetSettings, apiUpdateSettings } from '../../services/api';

export const AdminSettingsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState('Brand & Identity');
  const [isSaving, setIsSaving] = useState(false);

  const [settings, setSettings] = useState({
    // Tab 1: Brand & Identity
    clubName: 'Microsoft Student Club - Uva Wellassa University',
    shortName: 'MS Club UWU',
    academicTerm: '2026/2027',
    tagline: 'Catalyzing Student Innovation & Microsoft Cloud Technologies in Uva Wellassa University',
    primaryColor: '#0078D4',
    navyColor: '#061324',
    cyanColor: '#50E6FF',

    // Tab 2: Hero & Campaign Banner
    heroTitle: "Empowering Tomorrow's Cloud Innovators",
    heroSubtitle: 'The premier student technology community powered by Microsoft Azure, AI, and developer tools at Uva Wellassa University.',
    announcementEnabled: true,
    announcementText: 'Registrations are now open for upcoming cloud bootcamps and tech challenges.',
    announcementLink: '/events',

    // Tab 3: Vision, Mission & Pillars
    mission: 'To empower students with industry-relevant Microsoft technologies, foster collaborative problem solving, and drive impactful digital innovation across disciplines.',
    vision: 'To be the hallmark student technology and cloud innovation hub across Sri Lankan universities.',
    pillar1: 'Cloud & AI Excellence',
    pillar1Desc: 'Hands-on exposure to Azure, Generative AI, and modern scalable architectures.',
    pillar2: 'Open Collaboration & Hackathons',
    pillar2Desc: 'Team-based rapid prototyping, competitive hackathons, and real-world problem solving.',
    pillar3: 'Career Readiness & Industry Mentorship',
    pillar3Desc: 'Direct mentorship from Microsoft MVPs, alumni networks, and industry leaders.',

    // Tab 4: Campus Footprint & Social
    campusAddress: 'Faculty of Technological Studies, Uva Wellassa University, Badulla 90000, Sri Lanka',
    officeRoom: 'Department of Computer Science & Informatics, Tech Hub Lab 02',
    contactEmail: 'info@msclubuwu.org',
    contactPhone: '+94 55 222 6622',
    githubUrl: 'https://github.com/ms-club-uwu',
    linkedinUrl: 'https://linkedin.com/company/ms-club-uwu',
    facebookUrl: 'https://facebook.com/msclubuwu',
    instagramUrl: 'https://instagram.com/msclubuwu',
    youtubeUrl: 'https://youtube.com/@msclubuwu',

    // Tab 5: Access & Roles
    alertEmail: 'msadmin2026@uwu.ac.lk',
    selfRegistrationEnabled: true,
    requireHackathonApproval: true,
    maintenanceMode: false,
  });

  useEffect(() => {
    apiGetSettings()
      .then((data) => {
        if (data) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      })
      .catch((err) => console.warn('Could not load settings from backend:', err));
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await apiUpdateSettings(settings);
      showToast({
        type: 'success',
        title: 'Settings Saved & Propagated',
        message: 'Global parameters updated successfully in MongoDB database.',
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Save Failed',
        message: err.message || 'Could not save settings.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRevert = () => {
    apiGetSettings()
      .then((data) => {
        if (data) {
          setSettings((prev) => ({ ...prev, ...data }));
          showToast({
            type: 'info',
            title: 'Settings Reset',
            message: 'Reloaded committed settings from server.',
          });
        }
      })
      .catch(() => {
        showToast({
          type: 'warning',
          title: 'Reset Notice',
          message: 'Default settings loaded.',
        });
      });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // CORE CONFIGURATION</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Production Mirror Live
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Website Settings & Global Content Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Customize public portal copy, hero campaigns, faculty affiliations, contact coordinates, social channels, and club branding parameters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevert}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Revert Changes</span>
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* 2. TARGET SITE BANNER */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0078D4] flex items-center justify-center shrink-0">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-slate-900">
                Live Portal: uwu.msclub.lk
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                CONNECTED
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Changes applied here sync directly with the public website frontend and backend MongoDB database.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">Academic Session:</span>
          <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-mono text-xs font-bold">
            {settings.academicTerm}
          </span>
        </div>
      </div>

      {/* 3. TABS NAVIGATION */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { key: 'Brand & Identity', icon: Shield },
          { key: 'Hero & Campaign Banner', icon: Megaphone },
          { key: 'Vision, Mission & Pillars', icon: Compass },
          { key: 'Campus Footprint & Social', icon: MapPin },
          { key: 'Access & Roles', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#0078D4] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.key}</span>
            </button>
          );
        })}
      </div>

      {/* 4. CONDITIONAL TAB CONTENT */}

      {/* TAB 1: Brand & Identity */}
      {activeTab === 'Brand & Identity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#0078D4]" />
                  <span>Club Entity Nomenclature</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">GLOBAL_CONSTANTS</span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Official Club Name</label>
                  <input
                    type="text"
                    value={settings.clubName}
                    onChange={(e) => setSettings({ ...settings, clubName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">Short Name / Moniker</label>
                    <input
                      type="text"
                      value={settings.shortName}
                      onChange={(e) => setSettings({ ...settings, shortName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">Active Academic Term</label>
                    <input
                      type="text"
                      value={settings.academicTerm}
                      onChange={(e) => setSettings({ ...settings, academicTerm: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Global Tagline</label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              </div>
            </div>

            {/* Design System Palette */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-emerald-600" />
                  <span>Design System Palette Anchors</span>
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  WCAG AAA
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                  <div
                    className="h-16 flex items-center justify-center font-mono font-bold text-white text-xs"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    {settings.primaryColor}
                  </div>
                  <div className="p-3 bg-slate-50 space-y-1">
                    <strong className="block text-slate-900 text-xs">Azure Primary</strong>
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                      className="w-full px-2 py-1 rounded border border-slate-200 font-mono text-[10px]"
                    />
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                  <div
                    className="h-16 flex items-center justify-center font-mono font-bold text-white text-xs"
                    style={{ backgroundColor: settings.navyColor }}
                  >
                    {settings.navyColor}
                  </div>
                  <div className="p-3 bg-slate-50 space-y-1">
                    <strong className="block text-slate-900 text-xs">Deep Navy</strong>
                    <input
                      type="text"
                      value={settings.navyColor}
                      onChange={(e) => setSettings({ ...settings, navyColor: e.target.value })}
                      className="w-full px-2 py-1 rounded border border-slate-200 font-mono text-[10px]"
                    />
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                  <div
                    className="h-16 flex items-center justify-center font-mono font-bold text-slate-950 text-xs"
                    style={{ backgroundColor: settings.cyanColor }}
                  >
                    {settings.cyanColor}
                  </div>
                  <div className="p-3 bg-slate-50 space-y-1">
                    <strong className="block text-slate-900 text-xs">Electric Cyan</strong>
                    <input
                      type="text"
                      value={settings.cyanColor}
                      onChange={(e) => setSettings({ ...settings, cyanColor: e.target.value })}
                      className="w-full px-2 py-1 rounded border border-slate-200 font-mono text-[10px]"
                    />
                  </div>
                </div>
              </div>

              {/* Microsoft Quad Sync */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <MicrosoftLogoQuad size={22} />
                  <span className="font-semibold text-slate-800">
                    Microsoft Brand & Quad Co-Branding Asset Sync
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyan-700 font-bold bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Emblems & Media Assets</h3>
              <Upload className="w-4 h-4 text-slate-400" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-xs">
                    <MicrosoftLogoQuad size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 font-mono">ms_club_uwu_light.svg</strong>
                    <span className="text-[10px] text-slate-400">Vector SVG • Light Navbar</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Loaded
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#061324] border border-slate-800 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-800 rounded-xl">
                    <MicrosoftLogoQuad size={20} />
                  </div>
                  <div>
                    <strong className="block text-white font-mono">ms_club_uwu_dark.svg</strong>
                    <span className="text-[10px] text-slate-400">Vector SVG • Dark Footer</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                  Loaded
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Hero & Campaign Banner */}
      {activeTab === 'Hero & Campaign Banner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-[#0078D4]" />
                  <span>Homepage Hero Section Configuration</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">HERO_CMS</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Hero Main Headline</label>
                  <input
                    type="text"
                    value={settings.heroTitle}
                    onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    placeholder="Empowering Tomorrow's Cloud Innovators"
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Hero Subtitle / Description</label>
                  <textarea
                    rows={3}
                    value={settings.heroSubtitle}
                    onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4] leading-relaxed"
                    placeholder="Descriptive tagline highlighting Azure, innovation, and community..."
                  />
                </div>
              </div>
            </div>

            {/* Campaign Announcement Banner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Radio className="w-4 h-4 text-purple-600" />
                  <span>Top Campaign & Alert Ribbon</span>
                </h3>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.announcementEnabled}
                    onChange={(e) => setSettings({ ...settings, announcementEnabled: e.target.checked })}
                    className="rounded text-[#0078D4] w-4 h-4"
                  />
                  <span className={settings.announcementEnabled ? 'text-emerald-600' : 'text-slate-400'}>
                    {settings.announcementEnabled ? 'Ribbon Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Banner Message Text</label>
                  <input
                    type="text"
                    value={settings.announcementText}
                    onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    placeholder="e.g. Registrations are now open for the upcoming cloud hackathon."
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Call to Action Link Target</label>
                  <input
                    type="text"
                    value={settings.announcementLink}
                    onChange={(e) => setSettings({ ...settings, announcementLink: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    placeholder="/events or /hackathons"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Live Hero Preview Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Live Hero Preview</h3>
              <Eye className="w-4 h-4 text-[#0078D4]" />
            </div>

            {settings.announcementEnabled && (
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#0078D4] font-semibold flex items-center justify-between">
                <span className="truncate">{settings.announcementText}</span>
                <span className="text-[10px] underline font-bold shrink-0 ml-2">View →</span>
              </div>
            )}

            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#061324] to-[#0A2540] text-white space-y-3">
              <span className="text-[10px] font-mono tracking-wider text-cyan-400 font-bold uppercase">
                {settings.shortName} • {settings.academicTerm}
              </span>
              <h2 className="text-lg font-black tracking-tight leading-snug">
                {settings.heroTitle}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                {settings.heroSubtitle}
              </p>
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg bg-[#0078D4] text-white text-xs font-bold"
                >
                  Explore Events
                </button>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 text-xs"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Vision, Mission & Pillars */}
      {activeTab === 'Vision, Mission & Pillars' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Mission & Vision Statements */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#0078D4]" />
                  <span>Strategic Mission & Vision</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">CORE_CHARTER</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Official Mission Statement</label>
                  <textarea
                    rows={3}
                    value={settings.mission}
                    onChange={(e) => setSettings({ ...settings, mission: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4] leading-relaxed"
                    placeholder="Enter club mission..."
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Official Vision Statement</label>
                  <textarea
                    rows={3}
                    value={settings.vision}
                    onChange={(e) => setSettings({ ...settings, vision: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4] leading-relaxed"
                    placeholder="Enter club vision..."
                  />
                </div>
              </div>
            </div>

            {/* Strategic Pillars */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <span>3 Strategic Pillars</span>
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                {/* Pillar 1 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>Pillar 01</span>
                    <span className="text-[10px] text-[#0078D4] font-mono">TECHNICAL EXCELLENCE</span>
                  </div>
                  <input
                    type="text"
                    value={settings.pillar1}
                    onChange={(e) => setSettings({ ...settings, pillar1: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-900 text-xs"
                  />
                  <input
                    type="text"
                    value={settings.pillar1Desc}
                    onChange={(e) => setSettings({ ...settings, pillar1Desc: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs"
                    placeholder="Pillar description..."
                  />
                </div>

                {/* Pillar 2 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>Pillar 02</span>
                    <span className="text-[10px] text-purple-600 font-mono">OPEN COLLABORATION</span>
                  </div>
                  <input
                    type="text"
                    value={settings.pillar2}
                    onChange={(e) => setSettings({ ...settings, pillar2: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-900 text-xs"
                  />
                  <input
                    type="text"
                    value={settings.pillar2Desc}
                    onChange={(e) => setSettings({ ...settings, pillar2Desc: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs"
                    placeholder="Pillar description..."
                  />
                </div>

                {/* Pillar 3 */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>Pillar 03</span>
                    <span className="text-[10px] text-amber-600 font-mono">CAREER READINESS</span>
                  </div>
                  <input
                    type="text"
                    value={settings.pillar3}
                    onChange={(e) => setSettings({ ...settings, pillar3: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-900 text-xs"
                  />
                  <input
                    type="text"
                    value={settings.pillar3Desc}
                    onChange={(e) => setSettings({ ...settings, pillar3Desc: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs"
                    placeholder="Pillar description..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: About Page Card Preview */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">About Page Preview</h3>
              <Eye className="w-4 h-4 text-[#0078D4]" />
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#0078D4] font-mono">Our Mission</span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  "{settings.mission}"
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] uppercase font-bold text-purple-600 font-mono">Our Vision</span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  "{settings.vision}"
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-600 font-mono">Three Pillars</span>
                <ul className="text-xs space-y-1.5 text-slate-800">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0078D4]" />
                    <span className="font-bold">{settings.pillar1}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                    <span className="font-bold">{settings.pillar2}</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    <span className="font-bold">{settings.pillar3}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Campus Footprint & Social */}
      {activeTab === 'Campus Footprint & Social' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Campus Physical Address & Office */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#0078D4]" />
                  <span>Physical University Coordinates</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">UWU_CAMPUS</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Campus Postal Address</label>
                  <input
                    type="text"
                    value={settings.campusAddress}
                    onChange={(e) => setSettings({ ...settings, campusAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Club Room / Lab Facility</label>
                  <input
                    type="text"
                    value={settings.officeRoom}
                    onChange={(e) => setSettings({ ...settings, officeRoom: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">Official Contact Email</label>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">Hotline / Phone Number</label>
                    <input
                      type="text"
                      value={settings.contactPhone}
                      onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <span>Public Social Media Channels</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">CHANNELS</span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">GitHub Organization URL</label>
                  <input
                    type="url"
                    value={settings.githubUrl}
                    onChange={(e) => setSettings({ ...settings, githubUrl: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">LinkedIn Page URL</label>
                  <input
                    type="url"
                    value={settings.linkedinUrl}
                    onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">Facebook Community URL</label>
                  <input
                    type="url"
                    value={settings.facebookUrl}
                    onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">Instagram URL</label>
                    <input
                      type="url"
                      value={settings.instagramUrl}
                      onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1 font-semibold">YouTube Channel URL</label>
                    <input
                      type="url"
                      value={settings.youtubeUrl}
                      onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Live Contact Card Preview */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Contact Card Preview</h3>
              <MapPin className="w-4 h-4 text-[#0078D4]" />
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0078D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 font-bold">Campus Location</strong>
                  <span className="text-slate-600 block mt-0.5">{settings.campusAddress}</span>
                  <span className="text-slate-500 text-[11px] block mt-0.5">{settings.officeRoom}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-slate-200">
                <Mail className="w-4 h-4 text-[#0078D4] shrink-0" />
                <div>
                  <strong className="block text-slate-900">Official Inquiries</strong>
                  <a href={`mailto:${settings.contactEmail}`} className="text-[#0078D4] hover:underline font-mono">
                    {settings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-slate-200">
                <Phone className="w-4 h-4 text-[#0078D4] shrink-0" />
                <div>
                  <strong className="block text-slate-900">Direct Hotline</strong>
                  <span className="text-slate-700 font-mono">{settings.contactPhone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Access & Roles */}
      {activeTab === 'Access & Roles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
              <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#0078D4]" />
                  <span>Security, Intake & Access Controls</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400">SECURITY_GATE</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-semibold">
                    Admin Notifications Alert Email
                  </label>
                  <input
                    type="email"
                    value={settings.alertEmail}
                    onChange={(e) => setSettings({ ...settings, alertEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    placeholder="admin@uwu.ac.lk"
                  />
                  <span className="text-[10px] text-slate-400 block mt-1">
                    System reports and new registration digests will be dispatched to this mailbox.
                  </span>
                </div>

                {/* Toggles */}
                <div className="pt-3 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div>
                      <strong className="block text-slate-900 text-xs">Student Self-Registration</strong>
                      <span className="text-[11px] text-slate-500">
                        Allow UWU students to register themselves on published event forms.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.selfRegistrationEnabled}
                      onChange={(e) =>
                        setSettings({ ...settings, selfRegistrationEnabled: e.target.checked })
                      }
                      className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div>
                      <strong className="block text-slate-900 text-xs">Require Hackathon Team Review</strong>
                      <span className="text-[11px] text-slate-500">
                        New team pitches and rosters must be explicitly approved by an admin before confirmation.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.requireHackathonApproval}
                      onChange={(e) =>
                        setSettings({ ...settings, requireHackathonApproval: e.target.checked })
                      }
                      className="rounded text-[#0078D4] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200">
                    <div>
                      <strong className="block text-amber-900 text-xs">Maintenance Mode</strong>
                      <span className="text-[11px] text-amber-700">
                        Displays a maintenance notice to public visitors while allowing admin logins.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={(e) =>
                        setSettings({ ...settings, maintenanceMode: e.target.checked })
                      }
                      className="rounded text-amber-600 w-4 h-4 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Admin Access Overview */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">Administrator Credentials</h3>
              <UserCheck className="w-4 h-4 text-emerald-600" />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">Primary Administrator</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  SUPERUSER
                </span>
              </div>
              <div className="font-mono text-slate-600 text-[11px]">
                Username: <strong className="text-slate-900">msadmin2026</strong>
              </div>
              <div className="font-mono text-slate-600 text-[11px]">
                Role: <strong className="text-[#0078D4]">Administrator (Full Read / Write)</strong>
              </div>
              <div className="pt-2 text-[10px] text-slate-400">
                Authentication enforced via bcrypt salt & hashed database tokens.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

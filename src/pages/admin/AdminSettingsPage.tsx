import React, { useState } from 'react';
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
} from 'lucide-react';
import { MicrosoftBanner, MicrosoftLogoQuad } from '../../components/common/MicrosoftBanner';
import { useNotification } from '../../context/NotificationContext';

export const AdminSettingsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState('Brand & Identity');

  const [settings, setSettings] = useState({
    clubName: 'Microsoft Student Club - Uva Wellassa University',
    shortName: 'MS Club UWU',
    academicTerm: '2026/2027',
    tagline: 'Catalyzing Student Innovation & Microsoft Cloud Technologies in Uva Wellassa University',
    primaryColor: '#0078D4',
    navyColor: '#061324',
    cyanColor: '#50E6FF',
  });

  const handleSave = () => {
    showToast({
      type: 'success',
      title: 'Settings Saved & Propagated',
      message: 'Global brand parameters updated on Azure Front Door CDN.',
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
            <span className="text-emerald-600 font-semibold">Production Mirror Live</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Website Settings & Global Content Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Customize public portal copy, hero campaigns, faculty affiliations, contact coordinates, and brand identity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'State Reverted',
                message: 'Settings reset to last committed git checkpoint.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Revert State</span>
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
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
                Target Site: uwu.msclub.lk
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                V2026-AUTUMN
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Changes applied here propagate instantly through Azure Front Door CDN with automatic cache invalidation.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-7 h-7 rounded-full bg-[#0078D4] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
              CK
            </div>
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
              DL
            </div>
            <div className="w-7 h-7 rounded-full bg-slate-800 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
              +3
            </div>
          </div>
          <span className="text-xs text-slate-500 font-medium">5 superusers active</span>
        </div>
      </div>

      {/* 3. TABS */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          'Brand & Identity',
          'Hero & Campaign Banner',
          'Vision, Mission & Pillars',
          'Campus Footprint & Social',
          'Access & Roles',
        ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === tab
                ? 'bg-[#0078D4] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 4. 2-COLUMN SETTINGS FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Entity Nomenclature & Color Anchors */}
        <div className="lg:col-span-7 space-y-6">
          {/* Nomenclature */}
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
                <label className="text-slate-500 block mb-1">Official Club Name</label>
                <input
                  type="text"
                  value={settings.clubName}
                  onChange={(e) => setSettings({ ...settings, clubName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-500 block mb-1">Short Name / Moniker</label>
                  <input
                    type="text"
                    value={settings.shortName}
                    onChange={(e) => setSettings({ ...settings, shortName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1">Active Academic Term</label>
                  <input
                    type="text"
                    value={settings.academicTerm}
                    onChange={(e) => setSettings({ ...settings, academicTerm: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Global Tagline</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Design System Palette Anchors */}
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

            {/* Exact Palette Anchors from Figma */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                <div className="h-16 bg-[#0078D4] flex items-center justify-center font-mono font-bold text-white text-xs">
                  #0078D4
                </div>
                <div className="p-3 bg-slate-50">
                  <strong className="block text-slate-900 text-xs">Azure Primary</strong>
                  <span className="text-[10px] text-slate-500">CTAs & Highlights</span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                <div className="h-16 bg-[#061324] flex items-center justify-center font-mono font-bold text-white text-xs">
                  #061324
                </div>
                <div className="p-3 bg-slate-50">
                  <strong className="block text-slate-900 text-xs">Deep Navy</strong>
                  <span className="text-[10px] text-slate-500">Shells & Contrast</span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 text-xs">
                <div className="h-16 bg-[#50E6FF] flex items-center justify-center font-mono font-bold text-slate-950 text-xs">
                  #50E6FF
                </div>
                <div className="p-3 bg-slate-50">
                  <strong className="block text-slate-900 text-xs">Electric Cyan</strong>
                  <span className="text-[10px] text-slate-500">Hackathon Accents</span>
                </div>
              </div>
            </div>

            {/* Microsoft Quad Sync */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <MicrosoftLogoQuad size={22} />
                <span className="font-semibold text-slate-800">
                  Microsoft Quad Co-Branding Asset Sync
                </span>
              </div>
              <span className="text-[10px] font-mono text-cyan-600 font-bold bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                Active v2.4
              </span>
            </div>
          </div>
        </div>

        {/* Right: Emblems & Media Assets */}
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
                  <span className="text-[10px] text-slate-400">SVG (Vector) • 14.2 KB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Asset Upload',
                    message: 'Select replacement SVG emblem.',
                  })
                }
                className="text-xs font-semibold text-[#0078D4] hover:underline"
              >
                Replace
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#061324] border border-slate-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-xl">
                  <MicrosoftLogoQuad size={20} />
                </div>
                <div>
                  <strong className="block text-white font-mono">ms_club_uwu_dark.svg</strong>
                  <span className="text-[10px] text-slate-400">SVG (Vector) • 15.8 KB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Asset Upload',
                    message: 'Select replacement dark SVG emblem.',
                  })
                }
                className="text-xs font-semibold text-cyan-400 hover:underline"
              >
                Replace
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0078D4] flex items-center justify-center font-bold text-xs">
                  FAV
                </div>
                <div>
                  <strong className="block text-slate-900 font-mono">favicon-96x96.png</strong>
                  <span className="text-[10px] text-slate-400">96×96 PNG • 3.1 KB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Favicon Upload',
                    message: 'Select replacement favicon file.',
                  })
                }
                className="text-xs font-semibold text-[#0078D4] hover:underline"
              >
                Replace
              </button>
            </div>

            {/* Dropzone */}
            <div className="p-6 rounded-2xl border-2 border-dashed border-slate-200 text-center space-y-1">
              <Upload className="w-5 h-5 text-slate-400 mx-auto" />
              <div className="font-semibold text-slate-700">Drag & drop branding variants</div>
              <p className="text-[10px] text-slate-400">
                Supports high-res SVG, PNG or WebP (Max 2MB)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

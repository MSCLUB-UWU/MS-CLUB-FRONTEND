import React, { useState } from 'react';
import {
  FileCode2,
  Plus,
  Trash2,
  Copy,
  Eye,
  Save,
  Send,
  Database,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Code2,
  GripVertical,
  Search,
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const AdminFormBuilderPage: React.FC = () => {
  const { showToast } = useNotification();
  const [activeTab, setActiveTab] = useState<'General' | 'Validation' | 'Logic'>('General');
  const [selectedField, setSelectedField] = useState('squad_members');

  const [formConfig, setFormConfig] = useState({
    title: 'UWU INVENTRIX 2026: Team Registration',
    cosmosCollection: 'col_inventrix_2026_teams',
    isRequired: true,
    enforceUnique: true,
    azureIndexing: true,
  });

  const handlePublish = () => {
    showToast({
      type: 'success',
      title: 'Form Schema Deployed',
      message: 'Schema compiled and published to Azure Cosmos DB production endpoints.',
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. TOP HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // APPLICATION STUDIO</span>
            <span>•</span>
            <span className="text-slate-500 font-mono">Form Designer v3.2</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">Live Sync</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Interactive Registration Form Builder
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Design customized application workflows with conditional logic, UWU student ID verification gates, team roster limits, and direct Microsoft Forms / Cosmos DB bindings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
            <option>INVENTRIX 2026 Team Pitch (Active)</option>
            <option>Azure OpenAI Masterclass (v3)</option>
            <option>Fast-Track Mentorship Intake</option>
          </select>
          <button
            onClick={() => showToast({ type: 'info', title: 'Preview Mode', message: 'Simulating applicant frontend...' })}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Form</span>
          </button>
          <button
            onClick={handlePublish}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publish & Deploy</span>
          </button>
        </div>
      </div>

      {/* 2. 3-COLUMN STUDIO LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Field Toolbox */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-900">Field Toolbox</span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
              16 Elements
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search field types..."
              className="w-full text-[11px] pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
            />
          </div>

          {/* UWU Campus Gates */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400">
              <span>UWU CAMPUS GATES</span>
              <span className="text-cyan-600 font-mono">SMART</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 cursor-pointer flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 block">UWU Reg Number</span>
                  <span className="text-[10px] text-slate-400 font-mono">Regex: UWU/CST/2X/XXX</span>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 cursor-pointer flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 block">University Email Gate</span>
                  <span className="text-[10px] text-slate-400 font-mono">@std.uwu.ac.lk only</span>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 cursor-pointer flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 block">Faculty & Track Picker</span>
                  <span className="text-[10px] text-slate-400">4 Faculties • 14 Degrees</span>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Hackathon Tools */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400">
              <span>HACKATHON & CLOUD TOOLS</span>
              <span className="text-purple-600 font-mono">TEAMS</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 cursor-pointer flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#0078D4] block">Squad Member Repeater</span>
                  <span className="text-[10px] text-slate-500">Min/Max roster controls</span>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-[#0078D4]" />
              </div>
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 cursor-pointer flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-800 block">Azure Subscription ID</span>
                  <span className="text-[10px] text-slate-400 font-mono">GUID verification</span>
                </div>
                <GripVertical className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Center Col: Form Canvas */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="pb-4 border-b border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-cyan-600 font-bold bg-cyan-50 px-2 py-0.5 rounded">
                HACKATHON INTAKE FORM
              </span>
              <span className="text-[10px] text-slate-400">Auto-saved 2s ago</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {formConfig.title}
            </h2>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
              <span>Cosmos DB: <strong className="text-slate-800">{formConfig.cosmosCollection}</strong></span>
              <span>Verification: <strong className="text-emerald-600">UWU Student Gateway</strong></span>
            </div>
          </div>

          {/* Form Fields Canvas Preview */}
          <div className="space-y-4">
            {/* Field 1 */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Team Leader Full Name *</span>
                <span className="text-[10px] font-mono text-slate-400">Short Text</span>
              </div>
              <input
                type="text"
                disabled
                placeholder="e.g. Kasun Mihiranga"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
              />
            </div>

            {/* Field 2 */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Leader University Email *</span>
                <span className="text-[10px] font-mono text-emerald-600 font-bold">DOMAIN RESTRICTED</span>
              </div>
              <input
                type="text"
                disabled
                placeholder="cst21045@std.uwu.ac.lk"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs"
              />
            </div>

            {/* Field 3: Active in Inspector (Squad Repeater) */}
            <div className="p-4 rounded-2xl border-2 border-[#0078D4] bg-blue-50/20 shadow-xs space-y-3 relative">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">Squad Member Roster Repeater</span>
                  <span className="text-[10px] font-mono font-bold bg-[#0078D4] text-white px-2 py-0.5 rounded">
                    ACTIVE IN INSPECTOR
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Copy className="w-3.5 h-3.5 hover:text-slate-700 cursor-pointer" />
                  <Trash2 className="w-3.5 h-3.5 hover:text-rose-600 cursor-pointer" />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">M1: Team Leader (Captain)</span>
                  <span className="text-slate-400 font-mono text-[10px]">Full Name, Reg No, Azure ID</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">M2: Core Developer</span>
                  <span className="text-slate-400 font-mono text-[10px]">Full Name, Reg No, Azure ID</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">M3: AI / UI Specialist</span>
                  <span className="text-slate-400 font-mono text-[10px]">Full Name, Reg No, Azure ID</span>
                </div>
              </div>
            </div>

            {/* Drop target */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-center text-xs text-slate-400 hover:border-[#0078D4] hover:text-[#0078D4] cursor-pointer transition-colors">
              + Drag fields from toolbox or click to append new element
            </div>
          </div>
        </div>

        {/* Right Col: Field Inspector */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-900">Field Inspector</span>
            <span className="text-[10px] font-mono text-[#0078D4] bg-blue-50 px-2 py-0.5 rounded font-bold">
              REPEATER
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-500 block mb-1">Field Label</label>
              <input
                type="text"
                defaultValue="Squad Member Roster Repeater"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold text-slate-800"
              />
            </div>

            <div>
              <label className="text-slate-500 block mb-1">Schema Key / JSON Prop</label>
              <input
                type="text"
                defaultValue="squad_members"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-slate-700"
              />
            </div>

            {/* Validation Toggles */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">Required Element</span>
                <input
                  type="checkbox"
                  checked={formConfig.isRequired}
                  onChange={(e) =>
                    setFormConfig({ ...formConfig, isRequired: e.target.checked })
                  }
                  className="rounded text-[#0078D4]"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">Enforce Unique Values</span>
                <input
                  type="checkbox"
                  checked={formConfig.enforceUnique}
                  onChange={(e) =>
                    setFormConfig({ ...formConfig, enforceUnique: e.target.checked })
                  }
                  className="rounded text-[#0078D4]"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">Azure DB Indexing</span>
                <input
                  type="checkbox"
                  checked={formConfig.azureIndexing}
                  onChange={(e) =>
                    setFormConfig({ ...formConfig, azureIndexing: e.target.checked })
                  }
                  className="rounded text-[#0078D4]"
                />
              </div>
            </div>

            {/* Webhook Status */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-700">Azure Functions Webhook</span>
                <span className="text-[10px] text-emerald-600 font-mono font-bold">ONLINE</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">fn-uwu-member-verify</p>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'JSON Schema Copied',
                    message: 'Cosmos DB collection definition copied.',
                  })
                }
                className="w-full py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Inspect JSON Schema</span>
              </button>

              <button
                onClick={() =>
                  showToast({
                    type: 'warning',
                    title: 'Field Duplicated',
                    message: 'Squad member repeater clone appended.',
                  })
                }
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Duplicate Field</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Award,
  Cloud,
  TrendingUp,
  Download,
  Megaphone,
  CheckCircle2,
  Clock,
  Filter,
  ExternalLink,
  Shield,
  ChevronRight,
  Database,
  Cpu,
  Server,
  ArrowUpRight,
} from 'lucide-react';
import { INITIAL_REGISTRATIONS } from '../../data/registrationsData';
import { useNotification } from '../../context/NotificationContext';

export const AdminOverviewPage: React.FC = () => {
  const { showToast } = useNotification();
  const [timeRange, setTimeRange] = useState('Fall 2026');
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);

  const handleExport = () => {
    showToast({
      type: 'info',
      title: 'Telemetry Exported',
      message: 'Downloaded UWU-Executive-Report-2026.pdf',
    });
  };

  const handleBroadcast = () => {
    showToast({
      type: 'success',
      title: 'Announcement Broadcasted',
      message: 'Notification pushed to 1,420 registered members on Teams & Discord.',
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. TOP HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // MISSION CONTROL</span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Production Mirror Live
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Executive Overview & Club Telemetry
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Real-time performance metrics, membership velocity, cloud sandbox allocations, and cross-faculty engagement across Uva Wellassa University.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
          <button
            onClick={handleExport}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Executive Report (PDF)</span>
          </button>
          <button
            onClick={handleBroadcast}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Broadcast Announcement</span>
          </button>
        </div>
      </div>

      {/* 2. 4 TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Active Members
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078D4] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">1,420</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              ↑ 14%
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>64% CST/IIT Core</span>
            <span className="text-[#0078D4]">36% Multi-Faculty</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Active Events & Hackathons
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">4</span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              In-Flight
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 truncate flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>Azure OpenAI Keynote (Nov 15)</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Workshop Attendance
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">1,840</span>
            <span className="text-xs text-slate-400">attendees</span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>18 Seminars Completed</span>
            <span className="text-emerald-600 font-bold">92% Ret. Rate</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Azure Cloud Grants
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Cloud className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">$12,800</span>
            <span className="text-xs text-slate-400">Pool</span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>$4,250 Consumed</span>
            <span className="text-cyan-600 font-bold">64 Squads Funded</span>
          </div>
        </div>
      </div>

      {/* 3. TELEMETRY CHART & AZURE INFRA WIDGETS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Chart Card */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Platform Activity & Event Registrations
              </h3>
              <p className="text-xs text-slate-500">
                Weekly registration surges vs. validated event check-ins across Semesters 1 & 2.
              </p>
            </div>

            {/* Time Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
              {['Fall 2026', 'Spring 2026', 'All-Time'].map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    timeRange === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Sub Stats Row */}
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-slate-400 text-[10px] uppercase font-semibold block">Weekly Velocity</span>
              <span className="text-lg font-mono font-bold text-[#0078D4]">342 / wk</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-slate-400 text-[10px] uppercase font-semibold block">Avg Verification Time</span>
              <span className="text-lg font-mono font-bold text-slate-800">18.4 mins</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-slate-400 text-[10px] uppercase font-semibold block">Hackathon Form Yield</span>
              <span className="text-lg font-mono font-bold text-emerald-600">89.2%</span>
            </div>
          </div>

          {/* SVG Vector Area Chart matching Overview.png */}
          <div className="pt-2">
            <div className="h-56 w-full relative">
              <svg viewBox="0 0 600 200" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0078D4" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0078D4" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#50E6FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#50E6FF" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal lines */}
                <line x1="0" y1="40" x2="600" y2="40" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="100" x2="600" y2="100" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="0" y1="160" x2="600" y2="160" stroke="#F1F5F9" strokeWidth="1" />

                {/* Online registrations curve (Blue) */}
                <path
                  d="M0,140 C80,120 120,150 200,90 C280,30 350,160 420,70 C480,20 540,60 600,100 L600,200 L0,200 Z"
                  fill="url(#blueGrad)"
                />
                <path
                  d="M0,140 C80,120 120,150 200,90 C280,30 350,160 420,70 C480,20 540,60 600,100"
                  fill="none"
                  stroke="#0078D4"
                  strokeWidth="3"
                />

                {/* Physical check-ins curve (Cyan) */}
                <path
                  d="M0,170 C100,160 180,140 260,130 C340,120 400,60 460,90 C520,120 560,150 600,140 L600,200 L0,200 Z"
                  fill="url(#cyanGrad)"
                />
                <path
                  d="M0,170 C100,160 180,140 260,130 C340,120 400,60 460,90 C520,120 560,150 600,140"
                  fill="none"
                  stroke="#00A4EF"
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                />

                {/* Key Points */}
                <circle cx="200" cy="90" r="4" fill="#0078D4" />
                <circle cx="420" cy="70" r="4" fill="#0078D4" />
                <circle cx="460" cy="90" r="4" fill="#00A4EF" />
              </svg>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono pt-3 border-t border-slate-100">
              <span className="hidden sm:inline">WK 01 (Orientation) • WK 04 (GitHub Bootcamp) • WK 08 (Cloud Sprint) • WK 12 (Azure Summit) • WK 16 (Hackathon)</span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0078D4]" />
                  Online Event Registrations
                </span>
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Physical Check-Ins
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Widgets Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Azure Quotas & Infra Widget */}
          <div className="bg-[#0B1426] text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" />
                <span>Azure Quotas & Infra</span>
              </h4>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                HEALTHY
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Azure OpenAI Tokens</span>
                  <span className="font-mono text-cyan-400 font-bold">78% Quota</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-[#0078D4] h-full w-[78%]" />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-0.5">
                  <span>GPT-4o & text-embedding-3</span>
                  <span>1.56M / 2.0M TPM</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Cosmos DB Multi-Region</span>
                  <span className="font-mono text-cyan-400 font-bold">32% Used</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-400 h-full w-[32%]" />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-0.5">
                  <span>3.2 GB of 10.0 GB provisioned</span>
                  <span>RU/s: 400 (Autoscale)</span>
                </div>
              </div>

              {/* AKS Status Pill */}
              <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex items-center justify-between text-[11px] text-slate-300 font-mono">
                <div>
                  <span className="text-slate-400 block text-[9px]">AKS Production Pool</span>
                  <span className="font-bold text-white">3 NODES • 14 PODS</span>
                </div>
                <span className="text-emerald-400 font-semibold">99.98% SLA</span>
              </div>
            </div>
          </div>

          {/* Executive Action Center */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="text-sm font-bold text-slate-900">
                Executive Action Center
              </h4>
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white font-mono text-[10px] font-bold flex items-center justify-center">
                10
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <strong className="block text-slate-800">3 Team Verifications</strong>
                  <span className="text-[10px] text-slate-500">HackX UWU final submissions</span>
                </div>
                <Link
                  to="/admin/hackathons"
                  className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0078D4] hover:bg-blue-100 font-semibold text-[11px]"
                >
                  Resolve
                </Link>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <strong className="block text-slate-800">2 Articles in Review</strong>
                  <span className="text-[10px] text-slate-500">Editorial peer QA pending</span>
                </div>
                <Link
                  to="/admin/articles"
                  className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0078D4] hover:bg-blue-100 font-semibold text-[11px]"
                >
                  Review
                </Link>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <strong className="block text-slate-800">5 Industry Dispatches</strong>
                  <span className="text-[10px] text-slate-500">Sponsorship & speaker outreach</span>
                </div>
                <Link
                  to="/admin/messages"
                  className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0078D4] hover:bg-blue-100 font-semibold text-[11px]"
                >
                  Open
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. LOWER RECENT REGISTRATIONS TABLE */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-slate-900">
                Recent Live Registrations & Applications
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                Live Stream
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Incoming telemetry entries parsed across active registrations and masterclasses.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Link
              to="/admin/registrations"
              className="px-3.5 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <span>View All Registrations</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
              <tr>
                <th className="py-3 px-4">Student & ID</th>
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
                  <td className="py-3 px-4 text-slate-600">
                    {row.faculty}
                  </td>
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
      </div>
    </div>
  );
};

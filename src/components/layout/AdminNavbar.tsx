import React from 'react';
import { Search, Bell, Menu, Shield, ExternalLink } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Link } from 'react-router-dom';

export const AdminNavbar: React.FC<{ onToggleSidebar?: () => void }> = ({
  onToggleSidebar,
}) => {
  const { user } = useAdminAuth();

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      {/* Top Azure Cluster Status Line */}
      <div className="bg-[#0B1426] text-slate-300 px-4 sm:px-8 py-1.5 text-[11px] font-mono flex flex-wrap items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">UWU-MS-CORE v2.4</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400 hidden sm:inline">Production Cluster</span>
          <span className="text-slate-500 hidden sm:inline">•</span>
          <span className="text-cyan-300">Azure Southeast Asia [Passara Node]</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-slate-400">
          <span>Sync Status: <strong className="text-emerald-400 font-semibold">Active</strong></span>
          <span>Last Telemetry Sync: 2 mins ago</span>
        </div>
      </div>

      {/* Main Admin Header */}
      <div className="px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search bar */}
          <div className="relative hidden md:block w-72 lg:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search console, schema, registrations... (Ctrl+K)"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-12 py-2 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:bg-white transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded font-mono">
              Ctrl+K
            </kbd>
          </div>
        </div>

        {/* Right tools & Profile */}
        <div className="flex items-center gap-3">
          {/* Quick link to public site */}
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 relative transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* User profile */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#0078D4] text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-100">
              {user ? user.name.slice(0, 2).toUpperCase() : 'AD'}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold text-slate-900 leading-none">
                {user ? user.name : 'Charuka K.'}
              </div>
              <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                {user ? user.role : 'Superuser'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

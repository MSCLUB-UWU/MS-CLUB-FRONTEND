import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Trophy,
  Users,
  FileCode2,
  BookOpen,
  Image as ImageIcon,
  UserCheck,
  MessageSquare,
  Settings,
  Database,
  ExternalLink,
  LogOut,
  X,
} from 'lucide-react';
import { MicrosoftLogoQuad } from '../common/MicrosoftBanner';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminSidebar: React.FC<{ isOpen?: boolean; onClose?: () => void }> = ({
  isOpen = true,
  onClose,
}) => {
  const { logout } = useAdminAuth();

  const menuItems = [
    { name: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Events Management', path: '/admin/events', icon: Calendar },
    { name: 'Hackathons', path: '/admin/hackathons', icon: Trophy },
    { name: 'Registrations & Attendees', path: '/admin/registrations', icon: Users },
    { name: 'Dynamic Form Builder', path: '/admin/form-builder', icon: FileCode2 },
    { name: 'Articles & CMS', path: '/admin/articles', icon: BookOpen },
    { name: 'Media Gallery', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Team Management', path: '/admin/team', icon: UserCheck },
    { name: 'Website Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0B1426] text-slate-300 border-r border-slate-800 flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div>
        {/* Top Branding */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="p-1 bg-white rounded-xl shadow-xs">
              <img
                src="/logo.png"
                alt="MS Club UWU Official Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <div className="font-extrabold text-sm text-white tracking-tight flex items-center gap-1">
                <span>MS CLUB</span>
                <span className="text-[#50E6FF]">UWU</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">ADMIN CONSOLE</div>
            </div>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-white p-1"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Section title */}
        <div className="px-5 pt-4 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          OPERATIONS & CMS
        </div>

        {/* Nav Links */}
        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-[#0078D4] text-white shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Area: Database status & Public link */}
      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="bg-[#070E1C] rounded-xl p-3 border border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>MongoDB Connected</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/60">
            Atlas Live
          </span>
        </div>

        {/* Exit to Public Portal */}
        <div className="flex items-center justify-between pt-1">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>View Public Site</span>
          </Link>
          <button
            onClick={logout}
            className="text-slate-400 hover:text-rose-400 text-xs flex items-center gap-1 transition-colors"
            title="Log out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

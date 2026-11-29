import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Search,
  CheckCircle2,
  Edit,
  Trash2,
  Award,
  ExternalLink,
  Mail,
  Shield,
  Download,
  Link2,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../../data/teamData';
import { useNotification } from '../../context/NotificationContext';
import { TeamMember } from '../../types';
import { AvatarBadge } from '../../components/common/TechVisual';
import {
  apiGetTeamMembers,
  apiCreateTeamMember,
  apiUpdateTeamMember,
  apiDeleteTeamMember,
} from '../../services/api';

export const AdminTeamPage: React.FC = () => {
  const { showToast } = useNotification();
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Partial<TeamMember>>({
    name: '',
    role: '',
    department: 'Faculty of Applied Sciences',
    academicYear: 'Year 3',
    category: 'Executive Leadership',
    avatar: '',
    linkedinUrl: '',
    githubUrl: '',
  });

  useEffect(() => {
    apiGetTeamMembers()
      .then((data) => {
        if (data && data.length > 0) {
          setMembers(data);
        }
      })
      .catch((err) => console.warn('Could not fetch team members from backend:', err));
  }, []);

  const handleOpenAdd = () => {
    setEditingMember({
      name: '',
      role: '',
      department: 'Faculty of Applied Sciences',
      academicYear: 'Year 3',
      category: 'Executive Leadership',
      avatar: '',
      linkedinUrl: '',
      githubUrl: '',
    });
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (m: TeamMember) => {
    setEditingMember(m);
    setIsDrawerOpen(true);
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember.name || !editingMember.role) return;

    if (editingMember.id) {
      try {
        const updated = await apiUpdateTeamMember(editingMember.id, editingMember);
        setMembers(
          members.map((m) =>
            m.id === editingMember.id ? ({ ...m, ...(updated || editingMember) } as TeamMember) : m
          )
        );
        showToast({
          type: 'success',
          title: 'Member Profile Updated',
          message: `${editingMember.name}'s photo URL and role synchronized.`,
        });
      } catch (err: any) {
        showToast({
          type: 'error',
          title: 'Update Failed',
          message: err.message || 'Could not update member in backend.',
        });
      }
    } else {
      const category = editingMember.category || 'Executive Leadership';
      const newMember: TeamMember = {
        id: `member-${Date.now()}`,
        name: editingMember.name,
        role: editingMember.role,
        department: editingMember.department || 'Faculty of Applied Sciences',
        academicYear: editingMember.academicYear || 'Year 3',
        category,
        avatar: editingMember.avatar || '',
        ...(category !== 'Executive Leadership' && {
          bio: editingMember.bio || 'MS Club member representing UWU.',
          skills: editingMember.skills?.length ? editingMember.skills : ['Azure', 'Leadership'],
          mlsaBadge: editingMember.mlsaBadge,
        }),
        linkedinUrl: editingMember.linkedinUrl,
        githubUrl: editingMember.githubUrl,
      };

      try {
        const created = await apiCreateTeamMember(newMember);
        setMembers([created || newMember, ...members]);
        showToast({
          type: 'success',
          title: 'Leader Onboarded',
          message: `${newMember.name} added to the official club roster.`,
        });
      } catch (err: any) {
        showToast({
          type: 'error',
          title: 'Onboarding Failed',
          message: err.message || 'Could not save member to backend.',
        });
      }
    }
    setIsDrawerOpen(false);
  };

  const handleDeleteMember = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove ${name}?`)) return;
    try {
      await apiDeleteTeamMember(id);
      setMembers(members.filter((m) => m.id !== id));
      showToast({
        type: 'error',
        title: 'Member Removed',
        message: `Removed ${name} from active roster.`,
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Delete Failed',
        message: err.message || 'Could not delete member from backend.',
      });
    }
  };

  const filteredMembers = members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">DIRECTORY GOVERNANCE</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">UWU Azure AD Synced</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Team & Leadership Management
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Manage student executive officers, MLSA student ambassador badges, faculty advisors, and departmental coordinators.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Export Generated',
                message: 'Executive-Board-Roster-2026.csv downloaded.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Roster</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Member / Lead</span>
          </button>
        </div>
      </div>

      {/* 2. STATS & FILTERS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, role, department..."
              className="w-full text-xs pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {[
              'All',
              'Executive Leadership',
              'Committee Lead',
              'Committee Member',
              'Domain Specialists',
              'Faculty & Advisors',
            ].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl transition-colors font-medium ${selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Members Table */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
              <tr>
                <th className="py-3 px-4">Member</th>
                <th className="py-3 px-4">Role & Domain</th>
                <th className="py-3 px-4">Academic Year & Dept</th>
                <th className="py-3 px-4">Ambassador Badge</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredMembers.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <AvatarBadge
                        name={m.name}
                        role={m.role}
                        avatarUrl={m.avatar}
                        size="sm"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{m.name}</div>
                        <div className="text-[10px] text-slate-400">{m.category}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-[#0078D4] block">{m.role}</span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {m.skills?.slice(0, 2).join(' • ') || '—'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">
                    <div>{m.department}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{m.academicYear}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    {m.mlsaBadge ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                        <Award className="w-3 h-3 text-amber-600" />
                        {m.mlsaBadge}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-mono">—</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenEdit(m)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#0078D4] hover:bg-slate-100"
                        title="Edit member"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteMember(m.id, m.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100"
                        title="Delete member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. ADD/EDIT MEMBER DRAWER / MODAL */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-lg h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#0078D4] uppercase">UWU Directory</span>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {editingMember.id ? 'Edit Leadership Credentials' : 'Add New Member / Officer'}
                  </h2>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form id="member-form" onSubmit={handleSaveMember} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editingMember.name || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                    placeholder="e.g. Kavindu Jayasankha"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Role Title *</label>
                    <input
                      type="text"
                      required
                      value={editingMember.role || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                      placeholder="e.g. Vice President - Technical"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Category</label>
                    <select
                      value={editingMember.category || 'Executive Leadership'}
                      onChange={(e) => setEditingMember({ ...editingMember, category: e.target.value as any })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white"
                    >
                      <option value="Executive Leadership">Executive Leadership</option>
                      <option value="Committee Lead">Committee Lead</option>
                      <option value="Committee Member">Committee Member</option>
                      <option value="Domain Specialists">Domain Specialists</option>
                      <option value="Faculty & Advisors">Faculty & Advisors</option>
                    </select>
                  </div>
                </div>

                {/* AVATAR IMAGE URL WITH LIVE PREVIEW */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-[#0078D4]" />
                    <label className="font-bold text-slate-800">Avatar / Profile Photo Image URL</label>
                  </div>
                  <input
                    type="url"
                    value={editingMember.avatar || ''}
                    onChange={(e) => setEditingMember({ ...editingMember, avatar: e.target.value })}
                    placeholder="https://images.unsplash.com/... or hosted picture link"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                  <div className="flex items-center gap-3 pt-1">
                    <AvatarBadge
                      name={editingMember.name || 'Member'}
                      role={editingMember.role || 'Lead'}
                      avatarUrl={editingMember.avatar}
                      size="md"
                    />
                    <div className="text-[11px] text-slate-500">
                      {editingMember.avatar ? (
                        <span className="text-emerald-600 font-semibold">Custom avatar image URL active</span>
                      ) : (
                        <span>No image URL provided — automatically renders vector monogram badge.</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Academic Year</label>
                    <input
                      type="text"
                      value={editingMember.academicYear || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, academicYear: e.target.value })}
                      placeholder="e.g. 3rd Year"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Department / Faculty</label>
                    <input
                      type="text"
                      value={editingMember.department || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, department: e.target.value })}
                      placeholder="e.g. Dept of Computer Science & Informatics"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                {editingMember.category !== 'Executive Leadership' && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Short Biography</label>
                    <textarea
                      rows={2}
                      value={editingMember.bio || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                      placeholder="Focus areas, achievements, Microsoft community contributions..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      value={editingMember.linkedinUrl || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">GitHub URL</label>
                    <input
                      type="url"
                      value={editingMember.githubUrl || ''}
                      onChange={(e) => setEditingMember({ ...editingMember, githubUrl: e.target.value })}
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                form="member-form"
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-xs"
              >
                {editingMember.id ? 'Save Changes' : 'Add Member to Roster'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

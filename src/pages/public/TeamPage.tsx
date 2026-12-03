import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Search,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AvatarBadge } from '../../components/common/TechVisual';
import committeeData from '../../data/executiveCommittee.json';
import { TeamMember } from '../../types';
import { apiGetTeamMembers } from '../../services/api';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  AnimatedCounter,
} from '../../components/common/MotionWrapper';

const committeeMembers = committeeData as TeamMember[];
type DirectoryCategory = Extract<
  TeamMember['category'],
  'Executive Leadership' | 'Committee Lead' | 'Committee Member'
>;
type DirectoryFilter = 'All Members' | DirectoryCategory;

const directoryCategories: DirectoryCategory[] = [
  'Executive Leadership',
  'Committee Lead',
  'Committee Member',
];

const directoryFilters: DirectoryFilter[] = [
  'All Members',
  'Executive Leadership',
  'Committee Lead',
  'Committee Member',
];

const categoryLabels: Record<DirectoryFilter, string> = {
  'All Members': 'Everyone',
  'Executive Leadership': 'Executive team',
  'Committee Lead': 'Committee leads',
  'Committee Member': 'Committee members',
};

const getProfileUrl = (value: string | undefined, domain: string) => {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    const isExpectedDomain =
      url.hostname === domain || url.hostname.endsWith(`.${domain}`);
    return url.protocol === 'https:' && isExpectedDomain && url.pathname.length > 1
      ? value
      : undefined;
  } catch {
    return undefined;
  }
};

const formatDirectoryText = (value: string) =>
  value.replace(/\bFinancual\b/gi, 'Financial').replace(/\bComunication\b/gi, 'Communication');

const deduplicateTeamMembers = (members: TeamMember[]) => {
  const seen = new Set<string>();
  return members.filter((member) => {
    const identity = [
      member.name.trim(),
      member.role.trim(),
      member.department.trim(),
      member.academicYear.trim(),
      member.category,
      member.avatar,
    ]
      .join('|')
      .toLocaleLowerCase();
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
};

const isDirectoryCategory = (
  category: TeamMember['category'],
): category is DirectoryCategory =>
  directoryCategories.some((directoryCategory) => directoryCategory === category);

const getDirectoryMembers = (members: TeamMember[]) =>
  deduplicateTeamMembers(members.filter((member) => isDirectoryCategory(member.category)));

const getMemberTheme = (member: TeamMember) => {
  if (member.category === 'Executive Leadership') {
    return { background: '#EFF6FF', text: '#0067B8' };
  }

  const role = member.role.toLocaleLowerCase();
  if (role.includes('logistic')) {
    return { background: '#EFF6FF', text: '#0067B8' };
  }
  if (role.includes('event')) {
    return { background: '#FFF1EC', text: '#C43A00' };
  }
  if (role.includes('financ')) {
    return { background: '#F3F9E8', text: '#557B00' };
  }
  if (role.includes('content')) {
    return { background: '#F4F0FB', text: '#6841A5' };
  }
  if (role.includes('design')) {
    return { background: '#FFF8E3', text: '#8A6200' };
  }
  if (role.includes('web')) {
    return { background: '#E7F7FF', text: '#0076B8' };
  }
  if (role.includes('media')) {
    return { background: '#FFF0EA', text: '#B43300' };
  }
  return { background: '#EFF6FF', text: '#0067B8' };
};

const getCommitteeName = (role: string) =>
  formatDirectoryText(role)
    .replace(/\s+Committee Member$/i, '')
    .replace(/\s+Team Member$/i, ' Team')
    .trim();

const SocialLinks: React.FC<{ member: TeamMember }> = ({ member }) => {
  const githubUrl = getProfileUrl(member.githubUrl, 'github.com');
  const linkedinUrl = getProfileUrl(member.linkedinUrl, 'linkedin.com');

  if (!githubUrl && !linkedinUrl) return null;

  return (
    <div className="flex items-center gap-2">
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name.trim()}'s GitHub profile`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
        >
          <Github className="h-4 w-4" />
        </a>
      )}
      {linkedinUrl && (
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name.trim()}'s LinkedIn profile`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      )}
    </div>
  );
};

const MemberPhoto: React.FC<{ member: TeamMember }> = ({ member }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative flex h-full w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100">
      {member.avatar && !imageFailed ? (
        <img
          src={member.avatar}
          alt={`${member.name.trim()} — ${member.role}`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <AvatarBadge name={member.name.trim()} role={member.role} size="xl" />
      )}
    </div>
  );
};

const MemberCard: React.FC<{ member: TeamMember }> = ({ member }) => {
  const theme = getMemberTheme(member);

  return (
    <HoverCard lift={4} className="h-full">
      <article className="group flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-white px-4 py-5 text-center shadow-sm transition-all duration-300 hover:border-[#0078D4]/40 hover:shadow-lg hover:shadow-blue-950/5">
        <div className="mb-3 h-32 w-32 rounded-full border border-slate-200 p-[3px] shadow-sm transition duration-300 group-hover:scale-105 group-hover:border-[#0078D4]/40 group-hover:ring-4 group-hover:ring-[#0078D4]/10 sm:h-36 sm:w-36">
          <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-white shadow-sm">
            <MemberPhoto member={member} />
          </div>
        </div>
        <div className="flex w-full flex-1 flex-col items-center">
          <p
            className="mb-1.5 inline-flex h-7 max-w-full items-center rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide"
            style={{ backgroundColor: theme.background, color: theme.text }}
          >
            <span className="truncate">{formatDirectoryText(member.role)}</span>
          </p>
          <h3 className="line-clamp-2 h-10 text-sm font-bold leading-snug text-slate-900">
            {member.name.trim()}
          </h3>
          <p className="mt-1 line-clamp-2 h-10 text-xs leading-5 text-slate-500">
            {formatDirectoryText(member.department)}
          </p>
          <p className="mt-1 h-4 text-[11px] font-medium text-slate-400">{member.academicYear}</p>
          <div className="mt-auto flex min-h-9 w-full items-center justify-between border-t border-slate-100 pt-2">
            <span className="text-xs font-medium text-slate-400">Connect</span>
            <SocialLinks member={member} />
          </div>
        </div>
      </article>
    </HoverCard>
  );
};

const FeaturedPresident: React.FC<{ member: TeamMember }> = ({ member }) => (
  <FadeIn direction="up">
    <HoverCard lift={4}>
      <article className="group mb-8 flex flex-col items-center gap-5 rounded-3xl border border-blue-100 bg-white p-5 text-center shadow-sm transition-all hover:border-blue-200 hover:shadow-md sm:p-7 md:flex-row md:text-left">
        <div className="h-40 w-40 shrink-0 rounded-full border-[3px] border-[#0078D4] p-1 shadow-sm ring-4 ring-[#0078D4]/10 sm:h-44 sm:w-44">
          <div className="h-full w-full overflow-hidden rounded-full border-4 border-white shadow-sm">
            <MemberPhoto member={member} />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center md:items-start">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0078D4]">
            XCOM President
          </span>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {member.name.trim()}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#0078D4]">{member.role}</p>
          <p className="mt-3 text-sm text-slate-600">
            {formatDirectoryText(member.department)}
            <span className="mx-2 text-slate-300" aria-hidden="true">•</span>
            {member.academicYear}
          </p>
          <div className="mt-4 flex w-full items-center justify-between gap-4 border-t border-slate-100 pt-3">
            <span className="text-sm font-medium text-slate-500">Connect with the president</span>
            <SocialLinks member={member} />
          </div>
        </div>
      </article>
    </HoverCard>
  </FadeIn>
);

export const TeamPage: React.FC = () => {
  const [allMembers, setAllMembers] = useState<TeamMember[]>(() =>
    getDirectoryMembers(committeeMembers),
  );
  const [selectedFilter, setSelectedFilter] = useState<DirectoryFilter>('All Members');
  const [search, setSearch] = useState('');

  useEffect(() => {
    apiGetTeamMembers()
      .then((data) => {
        if (data && data.length > 0) {
          setAllMembers(getDirectoryMembers(data));
        }
      })
      .catch((err) => console.warn('Could not fetch team members from backend:', err));
  }, []);

  const counts = useMemo(
    () => ({
      'All Members': allMembers.length,
      'Executive Leadership': allMembers.filter(
        (member) => member.category === 'Executive Leadership',
      ).length,
      'Committee Lead': allMembers.filter(
        (member) => member.category === 'Committee Lead',
      ).length,
      'Committee Member': allMembers.filter(
        (member) => member.category === 'Committee Member',
      ).length,
    }),
    [allMembers],
  );

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return allMembers.filter((member) => {
      const matchesCategory =
        selectedFilter === 'All Members' || member.category === selectedFilter;
      const matchesSearch =
        !query ||
        [member.name, member.role, member.department, member.academicYear]
          .join(' ')
          .toLocaleLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allMembers, search, selectedFilter]);

  const president = filteredMembers.find(
    (member) =>
      member.category === 'Executive Leadership' &&
      member.role.trim().toLocaleLowerCase() === 'president',
  );
  const executiveTeam = filteredMembers.filter(
    (member) =>
      member.category === 'Executive Leadership' && member.id !== president?.id,
  );
  const committeeLeads = filteredMembers.filter(
    (member) => member.category === 'Committee Lead',
  );
  const committeeTeams = useMemo(() => {
    const groups = new Map<string, TeamMember[]>();
    filteredMembers
      .filter((member) => member.category === 'Committee Member')
      .forEach((member) => {
        const teamName = getCommitteeName(member.role);
        groups.set(teamName, [...(groups.get(teamName) || []), member]);
      });
    return [...groups.entries()].sort(([first], [second]) =>
      first.localeCompare(second),
    );
  }, [filteredMembers]);

  const hasResults = Boolean(
    president || executiveTeam.length || committeeLeads.length || committeeTeams.length,
  );
  const visibleMemberCount = filteredMembers.length;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F9FC]">
      {/* 1. HERO SECTION (Dark Navy matching ContactPage) */}
      <section className="relative overflow-hidden bg-[#061324] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#0078D4]/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>STUDENT LEADERSHIP • XCOM 2026/27</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Meet the Team Behind <br className="hidden sm:inline" />
              <span className="text-[#50E6FF]">MS Club UWU</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Get to know our executive committee, initiative leads, and active student members working together to build a vibrant technology community at Uva Wellassa University.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.25}>
            <div className="flex items-center gap-2 pt-1 font-mono text-xs text-slate-400">
              <div className="flex gap-1">
                <span className="h-1 w-5 rounded-full bg-[#F25022]" />
                <span className="h-1 w-5 rounded-full bg-[#7FBA00]" />
                <span className="h-1 w-5 rounded-full bg-[#00A4EF]" />
                <span className="h-1 w-5 rounded-full bg-[#FFB900]" />
              </div>
              <span>UWU Badulla Campus Node • Executive Committee</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="xcom-directory" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Metric Cards with Staggered Entrance and Animated Counters */}
        <StaggerContainer staggerDelay={0.08} className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {directoryFilters.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <StaggerItem key={filter}>
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`w-full rounded-2xl border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#0078D4] bg-white shadow-md shadow-blue-500/10 ring-2 ring-[#0078D4]/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl font-mono">
                    <AnimatedCounter target={counts[filter]} />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">
                    {categoryLabels[filter]}
                  </p>
                </motion.button>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn direction="up">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0078D4]">
                One community, many teams
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Our XCOM
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Get to know the executive team, committee leads, and the members
                who make every club initiative happen.
              </p>
            </div>

            <label className="relative block w-full lg:max-w-sm">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Find a name, role, or department"
                aria-label="Search XCOM members"
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-11 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          </div>

          <div
            className="mb-10 flex gap-2 overflow-x-auto pb-2 scrollbar-none"
            role="group"
            aria-label="Filter members by committee role"
          >
            {directoryFilters.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <motion.button
                  key={filter}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-slate-950 text-white shadow-md'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#0067B8]'
                  }`}
                >
                  {categoryLabels[filter]}
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                      active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="mb-6 text-sm text-slate-500" aria-live="polite">
            Showing <span className="font-semibold text-slate-800">{visibleMemberCount}</span> of{' '}
            <span className="font-semibold text-slate-800">{allMembers.length}</span> XCOM
            members
          </p>
        </FadeIn>

        {!hasResults ? (
          <FadeIn direction="up">
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Users className="mx-auto h-10 w-10 text-slate-300" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">No members found</h3>
              <p className="mt-1 text-sm text-slate-500">
                Try a different name, role, or category.
              </p>
            </div>
          </FadeIn>
        ) : (
          <div className="space-y-14">
            {(president || executiveTeam.length > 0) && (
              <section aria-labelledby="executive-heading">
                <FadeIn direction="up">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078D4]">
                        The leadership team
                      </p>
                      <h3
                        id="executive-heading"
                        className="mt-1 text-2xl font-extrabold text-slate-950"
                      >
                        Executive leadership
                      </h3>
                    </div>
                    <span className="text-sm font-medium text-slate-400">
                      {executiveTeam.length + (president ? 1 : 0)} members
                    </span>
                  </div>
                </FadeIn>
                {president && <FeaturedPresident member={president} />}
                {executiveTeam.length > 0 && (
                  <StaggerContainer staggerDelay={0.06} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {executiveTeam.map((member) => (
                      <StaggerItem key={member.id} className="h-full">
                        <MemberCard member={member} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                )}
              </section>
            )}

            {committeeLeads.length > 0 && (
              <section aria-labelledby="leads-heading">
                <FadeIn direction="up">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078D4]">
                        Guiding each initiative
                      </p>
                      <h3
                        id="leads-heading"
                        className="mt-1 text-2xl font-extrabold text-slate-950"
                      >
                        Committee leads
                      </h3>
                    </div>
                    <span className="text-sm font-medium text-slate-400">
                      {committeeLeads.length} members
                    </span>
                  </div>
                </FadeIn>
                <StaggerContainer staggerDelay={0.06} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {committeeLeads.map((member) => (
                    <StaggerItem key={member.id} className="h-full">
                      <MemberCard member={member} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            )}

            {committeeTeams.map(([teamName, members]) => (
              <section key={teamName} aria-label={`${teamName} committee members`}>
                <FadeIn direction="up">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078D4]">
                        Working together
                      </p>
                      <h3 className="mt-1 text-2xl font-extrabold text-slate-950">
                        {teamName}
                      </h3>
                    </div>
                    <span className="text-sm font-medium text-slate-400">
                      {members.length} {members.length === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                </FadeIn>
                <StaggerContainer staggerDelay={0.05} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {members.map((member) => (
                    <StaggerItem key={member.id} className="h-full">
                      <MemberCard member={member} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            ))}

          </div>
        )}

        <FadeIn direction="up" delay={0.1}>
          <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#071A33] via-[#093561] to-[#0A4F8E] px-6 py-8 text-white sm:px-10 sm:py-10 shadow-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                  Better together
                </p>
                <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  Make something meaningful with us.
                </h2>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Learn, build, and grow with the MS Club UWU community.
                </p>
              </div>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-md transition hover:bg-blue-50"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
};

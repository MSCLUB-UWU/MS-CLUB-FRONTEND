import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AvatarBadge } from '../../components/common/TechVisual';
import committeeData from '../../data/executiveCommittee.json';
import { TeamMember } from '../../types';
import { apiGetTeamMembers } from '../../services/api';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

const committeeMembers = committeeData as TeamMember[];
type DirectoryCategory = Extract<
  TeamMember['category'],
  'Executive Leadership' | 'Committee Lead' | 'Committee Member'
>;
type DirectoryFilter = 'All Members' | DirectoryCategory;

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

const MemberPhoto: React.FC<{ member: TeamMember; featured?: boolean }> = ({
  member,
  featured = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 ${
        featured ? 'h-64 sm:h-full sm:min-h-72' : 'aspect-[4/3] w-full'
      }`}
    >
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
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
      {featured && (
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          XCOM President
        </div>
      )}
    </div>
  );
};

const MemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5">
    <MemberPhoto member={member} />
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex-1">
        <p className="mb-2 inline-flex max-w-full items-center rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#0067B8]">
          <span className="truncate">{formatDirectoryText(member.role)}</span>
        </p>
        <h3 className="text-lg font-bold leading-snug text-slate-900">
          {member.name.trim()}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          {formatDirectoryText(member.department)}
        </p>
        <p className="mt-1 text-xs font-medium text-slate-400">{member.academicYear}</p>
      </div>
      <div className="mt-5 flex min-h-9 items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-400">Connect</span>
        <SocialLinks member={member} />
      </div>
    </div>
  </article>
);

const FeaturedPresident: React.FC<{ member: TeamMember }> = ({ member }) => (
  <article className="group mb-8 grid overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-sm md:grid-cols-[0.8fr_1.2fr]">
    <MemberPhoto member={member} featured />
    <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0078D4]">
        Leading the way
      </span>
      <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        {member.name.trim()}
      </h3>
      <p className="mt-2 text-lg font-semibold text-[#0078D4]">{member.role}</p>
      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
        {member.department}
        <span className="mx-2 text-slate-300" aria-hidden="true">
          •
        </span>
        {member.academicYear}
      </p>
      <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
        <span className="text-sm font-medium text-slate-500">Connect with the president</span>
        <SocialLinks member={member} />
      </div>
    </div>
  </article>
);

export const TeamPage: React.FC = () => {
  const [allMembers, setAllMembers] = useState<TeamMember[]>(committeeMembers);
  const [selectedFilter, setSelectedFilter] = useState<DirectoryFilter>('All Members');
  const [search, setSearch] = useState('');

  useEffect(() => {
    apiGetTeamMembers()
      .then((data) => {
        if (data && data.length > 0) {
          setAllMembers(data);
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
    <main className="min-h-screen overflow-hidden bg-[#F7F9FC]">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-[#FAFAFC] text-slate-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 h-[32rem] w-[32rem] rounded-full bg-sky-200/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-1/4 h-[30rem] w-[30rem] rounded-full bg-emerald-100/60 blur-3xl"
        />
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)] sm:[mask-image:radial-gradient(650px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-900 shadow-sm backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#7FBA00]" />
                MS CLUB UWU <span className="text-sky-400">/</span> XCOM 2026/27
              </div>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Driven by people.
                <br />
                <span className="bg-gradient-to-r from-[#0078D4] via-sky-600 to-emerald-600 bg-clip-text text-transparent">
                  Built for what&apos;s next.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Meet the students turning ideas into action and building a
                stronger technology community at Uva Wellassa University.
              </p>
              <a
                href="#xcom-directory"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0078D4] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#106EBE] focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                Meet the XCOM
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-xs font-medium tracking-wide text-slate-500">
                Student-led · Community-powered · UWU
              </p>
            </div>

            <div
              role="img"
              aria-label="Abstract illustration of the XCOM community"
              className="relative mx-auto flex h-[300px] w-full max-w-[500px] items-center justify-center sm:h-[360px] lg:h-[400px]"
            >
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-200/80 bg-white/45 shadow-[0_0_100px_rgba(125,211,252,0.2)] sm:h-80 sm:w-80"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sky-300/50 sm:h-64 sm:w-64"
              />
              <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-[2rem] border border-white/80 bg-white/75 text-center shadow-xl shadow-sky-900/10 backdrop-blur-xl sm:h-48 sm:w-48">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-[#0078D4] ring-1 ring-sky-200/70">
                  <Users className="h-6 w-6" />
                </span>
                <span className="text-xl font-extrabold tracking-[0.16em] text-slate-900 sm:text-2xl">
                  UWU
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  XCOM · 2026/27
                </span>
              </div>
              {[
                'LEARN',
                'BUILD',
                'CONNECT',
                'GROW',
              ].map((value, index) => {
                const positions = [
                  'left-[5%] top-[16%]',
                  'right-[4%] top-[19%]',
                  'left-[6%] bottom-[14%]',
                  'right-[4%] bottom-[16%]',
                ];

                return (
                  <span
                    key={value}
                    className={`absolute ${positions[index]} z-20 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-slate-700 shadow-md shadow-blue-900/5 backdrop-blur sm:px-4 sm:text-xs`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0078D4]" />
                    {value}
                  </span>
                );
              })}
              <div
                aria-hidden="true"
                className="absolute right-[17%] top-[6%] h-3 w-3 rounded-full bg-[#7FBA00] shadow-[0_0_24px_rgba(127,186,0,0.45)]"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-14">
            {directoryFilters.map((filter) => (
              <div
                key={filter}
                className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm transition hover:bg-white sm:p-5"
              >
                <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{counts[filter]}</p>
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {categoryLabels[filter]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="xcom-directory" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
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
          className="mb-10 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter members by committee role"
        >
          {directoryFilters.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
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
              </button>
            );
          })}
        </div>

        <p className="mb-6 text-sm text-slate-500" aria-live="polite">
          Showing <span className="font-semibold text-slate-800">{visibleMemberCount}</span> of{' '}
          <span className="font-semibold text-slate-800">{committeeMembers.length}</span> XCOM
          members
        </p>

        {!hasResults ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <Users className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">No members found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try a different name, role, or category.
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {(president || executiveTeam.length > 0) && (
              <section aria-labelledby="executive-heading">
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
                {president && <FeaturedPresident member={president} />}
                {executiveTeam.length > 0 && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {executiveTeam.map((member) => (
                      <MemberCard key={member.id} member={member} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {committeeLeads.length > 0 && (
              <section aria-labelledby="leads-heading">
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
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {committeeLeads.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            )}

            {committeeTeams.map(([teamName, members]) => (
              <section key={teamName} aria-label={`${teamName} committee members`}>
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
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {members.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#071A33] to-[#0A4F8E] px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-blue-50"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

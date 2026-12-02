import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Users,
  Youtube,
} from 'lucide-react';
import { FadeIn } from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

const emailAddresses = ['ms_club@std.uwu.ac.lk', 'info@msclub.edu'];

const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/msclubuwu/',
    icon: Facebook,
    color: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'LinkedIn',
    url: 'https://lk.linkedin.com/company/ms-club-of-uva-wellassa-university',
    icon: Linkedin,
    color: 'bg-sky-100 text-sky-700',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/msclubuwu/',
    icon: Instagram,
    color: 'bg-pink-100 text-pink-700',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@msclubofuwu',
    icon: Youtube,
    color: 'bg-red-100 text-red-700',
  },
];

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <section className="relative overflow-hidden bg-[#061324] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#0078D4]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>CONNECT • COLLABORATE • EMPOWER</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Get in Touch with <br className="hidden sm:inline" />
              <span className="text-[#50E6FF]">MS Club UWU</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Have questions, collaboration ideas, or need guidance on Microsoft student initiatives?
              Reach out directly to our student leadership core, faculty patrons, and technical
              ambassadors.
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
              <span>UWU Badulla Campus Node • EST. 2024</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0078D4]">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">Email us</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Choose an address below to get in touch.
            </p>
            <div className="mt-5 space-y-3">
              {emailAddresses.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#0067B8]"
                >
                  <span className="break-all">{email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#0078D4]" />
                </a>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">Find us</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Visit the club at the university campus.
            </p>
            <address className="mt-5 space-y-1 not-italic text-sm leading-6 text-slate-700">
              <p className="font-semibold text-slate-900">University Campus</p>
              <p>Tech Building, Room 101</p>
              <p>Uva Wellassa University</p>
              <p>Badulla, Sri Lanka</p>
            </address>
            <a
              href="https://maps.google.com/?q=Uva+Wellassa+University+Tech+Building"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0078D4] hover:text-[#005A9E]"
            >
              View campus map
              <ExternalLink className="h-4 w-4" />
            </a>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">Office hours</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              We welcome campus visits during these hours.
            </p>
            <div className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-100">
              <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-medium text-slate-600">Monday - Friday</span>
                <span className="text-sm font-bold text-slate-900">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-sm font-medium text-slate-600">Weekend</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                  Closed
                </span>
              </div>
            </div>
          </article>
        </div>

        <section className="relative overflow-hidden mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <DotPattern
            className={cn(
              "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]"
            )}
          />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0078D4]">
                Stay connected
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Follow MS Club UWU
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Find our latest updates and community activities on social media.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {socialLinks.map(({ icon: Icon, ...social }) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit MS Club UWU on ${social.name}`}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${social.color}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {social.name}
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-[#0078D4]" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-gradient-to-br from-[#061324] to-[#10365A] p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
                Explore MS Club UWU
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">
                See what our community is building.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Meet the students behind the club and discover ideas shared by our community.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/team"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0078D4] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#106EBE]"
              >
                <Users className="h-4 w-4" />
                Meet the Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/articles"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <BookOpen className="h-4 w-4" />
                Explore Articles
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  Search,
  Bookmark,
  Share2,
  Sparkles,
  Code2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ARTICLES_DATA } from '../../data/articlesData';
import { readLocalData, writeLocalData } from '../../data/localData';
import { apiGetArticles } from '../../services/api';
import { ArticleItem } from '../../types';
import { useNotification } from '../../context/NotificationContext';
import { AvatarBadge } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

export const ArticlesPage: React.FC = () => {
  const { showToast } = useNotification();
  const [articles, setArticles] = useState<ArticleItem[]>(() => readLocalData('msclub-articles', ARTICLES_DATA));

  useEffect(() => {
    apiGetArticles()
      .then((data) => {
        if (data && data.length > 0) {
          setArticles(data);
          writeLocalData('msclub-articles', data);
        }
      })
      .catch(() => {
        // Fallback to local storage/seed data
      });
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 9;
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const topics = [
    'All Topics',
    'Artificial Intelligence',
    'Cloud Computing',
    'Microsoft .NET',
    'Career & Mentorship',
    'Student Spotlights',
  ];

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedTopic]);

  const liveArticles = articles.filter((a) => !a.status || a.status === 'Live');
  const sortedArticles = [...liveArticles].sort((a, b) => {
    const timeA = new Date((a as any).createdAt || a.publishedAt || 0).getTime();
    const timeB = new Date((b as any).createdAt || b.publishedAt || 0).getTime();
    return timeB - timeA;
  });

  const featuredArticle = sortedArticles[0];
  const hasActiveFilters = searchTerm.trim().length > 0 || selectedTopic !== 'All Topics';

  const filteredArticles = (hasActiveFilters ? sortedArticles : sortedArticles.slice(1)).filter((art) => {
    const query = searchTerm.trim().toLowerCase();
    const searchableText = [
      art.title,
      art.excerpt,
      art.category,
      art.author.name,
      art.author.role,
      ...art.tags,
    ].join(' ').toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    const category = art.category.toLowerCase();
    const tags = art.tags.map((tag) => tag.toLowerCase());
    const matchesTopic = (() => {
      switch (selectedTopic) {
        case 'Artificial Intelligence':
          return category.includes('ai') || tags.some((tag) =>
            ['ai', 'rag', 'copilot', 'generative ai', 'azure openai'].some((keyword) =>
              tag.includes(keyword),
            ),
          );
        case 'Cloud Computing':
          return category.includes('cloud') || tags.some((tag) =>
            ['cloud', 'azure', 'serverless', 'dapr'].some((keyword) => tag.includes(keyword)),
          );
        case 'Microsoft .NET':
          return art.title.toLowerCase().includes('.net') || tags.some((tag) =>
            ['.net', 'c#', 'dotnet'].some((keyword) => tag.includes(keyword)),
          );
        case 'Career & Mentorship':
          return category.includes('career') || tags.some((tag) =>
            ['career', 'internship', 'mentorship', 'interview'].some((keyword) =>
              tag.includes(keyword),
            ),
          );
        case 'Student Spotlights':
          return category.includes('competition') ||
            art.title.toLowerCase().includes('imagine cup') ||
            tags.some((tag) => tag.includes('student success'));
        default:
          return true;
      }
    })();

    return matchesSearch && matchesTopic;
  });

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const page = Math.min(currentPage, Math.max(totalPages, 1));
  const pageArticles = filteredArticles.slice((page - 1) * articlesPerPage, page * articlesPerPage);
  const visiblePages = totalPages <= 5
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : Array.from(
        { length: 5 },
        (_, index) => Math.max(1, Math.min(page - 2, totalPages - 4)) + index,
      );

  const handleShare = (e: React.MouseEvent, artTitle: string, url?: string) => {
    e.stopPropagation();
    const targetUrl = url || window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(targetUrl);
    }
    showToast({
      type: 'info',
      title: 'Link Copied',
      message: `Copied article link: "${artTitle}"`,
    });
  };

  const getArticleUrl = (art: typeof featuredArticle) => {
    return art.externalUrl || `https://medium.com/@msclubuwu/${art.slug}`;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-[#FAFAFC] py-12 sm:py-16">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)] sm:[mask-image:radial-gradient(650px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0078D4] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#0078D4]" />
                  <span>Stories, ideas, and lessons from our community</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Made by students.
                  <br className="hidden sm:inline" />
                  <span className="text-[#0078D4]"> Shared with everyone.</span>
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Discover what our students are learning, building, and figuring out—from cloud and AI to open source, competitions, and career advice.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  aria-label="Search articles"
                  placeholder="Search articles, topics, authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0078D4] shadow-xs transition-all"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pt-6 pb-2 scrollbar-none">
              {topics.map((t) => {
                const isActive = selectedTopic === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTopic(t)}
                    aria-pressed={isActive}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="article-topic-pill"
                        className="absolute inset-0 bg-slate-900 rounded-full shadow-xs -z-10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{t}</span>
                  </button>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. FEATURED DEEP DIVE ARTICLE */}
      {!hasActiveFilters && featuredArticle && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <ScaleIn delay={0.1}>
            <HoverCard lift={6}>
              <article className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-colors hover:border-[#0078D4]/60 lg:grid-cols-12">
                <a
                  href={getArticleUrl(featuredArticle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read featured article: ${featuredArticle.title}`}
                  className="relative block h-56 overflow-hidden bg-slate-900 sm:h-72 lg:col-span-6 lg:h-auto lg:min-h-[400px]"
                >
                  <img
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    fetchPriority="high"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/10" />
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2 sm:left-5 sm:top-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-bold text-slate-950 shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      Editor’s pick
                    </span>
                    <span className="rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                      {featuredArticle.category}
                    </span>
                  </div>
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur sm:bottom-5 sm:left-5">
                    {featuredArticle.readTime}
                  </span>
                </a>

                <div className="flex flex-col justify-between gap-6 p-5 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                      <span className="font-bold text-[#0078D4]">{featuredArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.publishedAt}</span>
                    </div>

                    <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900 transition-colors group-hover:text-[#0078D4] sm:text-3xl">
                      <a
                        href={getArticleUrl(featuredArticle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078D4]"
                      >
                        {featuredArticle.title}
                      </a>
                    </h2>

                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2" aria-label="Article topics">
                      {featuredArticle.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <AvatarBadge
                        name={featuredArticle.author.name}
                        role={featuredArticle.author.role}
                        avatarUrl={featuredArticle.author.avatar}
                        size="md"
                      />
                      <div className="min-w-0">
                        <h4 className="truncate text-xs font-bold text-slate-900">
                          {featuredArticle.author.name}
                        </h4>
                        <span className="block truncate text-[10px] text-slate-500">
                          {featuredArticle.author.role}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={getArticleUrl(featuredArticle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0078D4] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#106EBE]"
                      >
                        <span>Read the article</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Repo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </HoverCard>
          </ScaleIn>
        </section>
      )}

      {/* 3. LATEST DISPATCHES (Grid Cards) */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                {hasActiveFilters ? 'YOUR SEARCH' : 'FROM OUR COMMUNITY'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                {hasActiveFilters ? 'Matching articles' : 'Fresh ideas to explore'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {hasActiveFilters
                  ? 'Search by topic, title, or author to find your next read.'
                  : 'Notes, lessons, and ideas from students and mentors at UWU.'}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600" aria-live="polite">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>
        </FadeIn>

        {filteredArticles.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((art) => {
              const articleUrl = getArticleUrl(art);

              return (
                <StaggerItem key={art.id} className="h-full">
                  <HoverCard lift={6} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-[#0078D4]/60 hover:shadow-xl">
                      <div className="relative h-48 shrink-0 overflow-hidden bg-slate-900 sm:h-52">
                        <a
                          href={articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 block"
                        >
                          <img
                            src={art.coverImage}
                            alt={art.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/10" />
                        </a>
                        <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100%-5.5rem)] flex-wrap items-center gap-1.5">
                          <span className="max-w-full truncate rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                            {art.category}
                          </span>
                          <span className="rounded-full border border-white/20 bg-slate-950/60 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur">
                            {art.platform || 'Medium'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            showToast({
                              type: 'info',
                              title: 'Article Bookmarked',
                              message: `Saved "${art.title}" to your reading list.`,
                            });
                          }}
                          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md transition-transform hover:scale-105 active:scale-95"
                          aria-label={`Bookmark ${art.title}`}
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                            <span>{art.readTime}</span>
                            <span aria-hidden="true">·</span>
                            <span>{art.publishedAt}</span>
                          </div>
                          <h3 className="line-clamp-3 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0078D4]">
                            <a
                              href={articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0078D4]"
                            >
                              {art.title}
                            </a>
                          </h3>
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500">
                            {art.excerpt}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                          <div className="flex min-w-0 items-center gap-2">
                            <AvatarBadge
                              name={art.author.name}
                              avatarUrl={art.author.avatar}
                              size="xs"
                            />
                            <span className="max-w-[150px] truncate text-xs font-semibold text-slate-800">
                              {art.author.name}
                            </span>
                          </div>

                          <div className="ml-auto flex items-center gap-2">
                            <a
                              href={articleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#0078D4] hover:underline"
                            >
                              <span>Read article</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <button
                              type="button"
                              onClick={(e) => handleShare(e, art.title, articleUrl)}
                              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                              title="Share article link"
                              aria-label={`Share ${art.title}`}
                            >
                              <Share2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </HoverCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0078D4]">
              <Search className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">No articles found</h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              Try a different topic or search for an author, title, or keyword.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedTopic('All Topics');
              }}
              className="mt-5 rounded-xl bg-[#0078D4] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#106EBE]"
            >
              Clear filters
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Article pages"
            className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row"
          >
            <p className="text-xs text-slate-500" aria-live="polite">
              Showing {(page - 1) * articlesPerPage + 1}–
              {Math.min(page * articlesPerPage, filteredArticles.length)} of {filteredArticles.length} articles
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage(page - 1)}
                disabled={page === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-[#0078D4] hover:text-[#0078D4] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Go to previous page"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              {visiblePages[0] > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setCurrentPage(1)}
                    className="h-9 min-w-9 rounded-lg px-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                    aria-label="Go to page 1"
                  >
                    1
                  </button>
                  {visiblePages[0] > 2 && <span className="px-1 text-slate-400" aria-hidden="true">…</span>}
                </>
              )}
              {visiblePages.map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  aria-label={`Go to page ${pageNumber}`}
                  aria-current={pageNumber === page ? 'page' : undefined}
                  className={`h-9 min-w-9 rounded-lg px-2 text-xs font-semibold transition-colors ${
                    pageNumber === page
                      ? 'bg-[#0078D4] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
              {visiblePages[visiblePages.length - 1] < totalPages && (
                <>
                  {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                    <span className="px-1 text-slate-400" aria-hidden="true">…</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setCurrentPage(totalPages)}
                    className="h-9 min-w-9 rounded-lg px-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                    aria-label={`Go to page ${totalPages}`}
                  >
                    {totalPages}
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setCurrentPage(page + 1)}
                disabled={page === totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-[#0078D4] hover:text-[#0078D4] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Go to next page"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        )}
      </section>
    </div>
  );
};

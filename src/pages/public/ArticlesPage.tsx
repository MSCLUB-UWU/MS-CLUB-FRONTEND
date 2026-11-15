import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  ArrowRight,
  Clock,
  Bookmark,
  Share2,
  Sparkles,
  Code2,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ARTICLES_DATA } from '../../data/articlesData';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner, AvatarBadge } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const ArticlesPage: React.FC = () => {
  const { showToast } = useNotification();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [emailSub, setEmailSub] = useState('');

  const topics = [
    'All Topics',
    'Artificial Intelligence',
    'Cloud Computing',
    'Microsoft .NET',
    'Career & Mentorship',
    'Student Spotlights',
  ];

  const featuredArticle = ARTICLES_DATA[0];
  const regularArticles = ARTICLES_DATA.slice(1);

  const filteredArticles = regularArticles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTopic =
      selectedTopic === 'All Topics' ||
      selectedTopic === 'All' ||
      art.category.toLowerCase().includes(selectedTopic.toLowerCase().slice(0, 5)) ||
      art.tags.some((t) => t.toLowerCase().includes(selectedTopic.toLowerCase().slice(0, 5))) ||
      (selectedTopic === 'Artificial Intelligence' && (art.category.includes('AI') || art.tags.includes('AI'))) ||
      (selectedTopic === 'Cloud Computing' && (art.category.includes('Cloud') || art.tags.includes('Cloud'))) ||
      (selectedTopic === 'Microsoft .NET' && (art.title.includes('.NET') || art.tags.includes('.NET')));

    return matchesSearch && matchesTopic;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub) return;
    showToast({
      type: 'success',
      title: 'Subscribed to Tech Dispatch!',
      message: `Weekly curated engineering digests will be dispatched to ${emailSub}.`,
    });
    setEmailSub('');
  };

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
      {/* 1. HERO HEADER */}
      <section className="pt-12 sm:pt-16 pb-12 border-b border-slate-200 bg-gradient-to-b from-blue-50/40 via-white to-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0078D4] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#0078D4]" />
                  <span>OFFICIAL MEDIUM PUBLICATION &amp; TECH GAZETTE</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Ideas, Insights &amp; <br className="hidden sm:inline" />
                  <span className="text-[#0078D4]">Student Innovation</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Deep technical articles, architecture teardowns, and engineering guides authored by UWU students, Microsoft Learn Student Ambassadors, and faculty advisors. Published on Medium and Microsoft developer platforms.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search articles, tags, authors..."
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
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <HoverCard lift={6}>
            <div
              onClick={() => window.open(getArticleUrl(featuredArticle), '_blank', 'noopener,noreferrer')}
              className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 group cursor-pointer hover:border-[#0078D4]/60 transition-colors"
            >
              {/* Cover: Tech Banner */}
              <div className="lg:col-span-6 relative bg-slate-900 min-h-[300px] overflow-hidden">
                <TechBanner
                  title={featuredArticle.title}
                  category={featuredArticle.category}
                  imageUrl={featuredArticle.coverImage}
                  size="lg"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
                  <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-amber-400 text-slate-950 flex items-center gap-1.5 shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    Featured Deep Dive
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-xs flex items-center gap-1">
                    <span>{featuredArticle.platform || 'Medium'}</span>
                    <ExternalLink className="w-3 h-3 text-cyan-300" />
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-[11px] text-slate-400 font-medium">
                    <strong className="text-[#0078D4]">{featuredArticle.category}</strong> • {featuredArticle.readTime} • {featuredArticle.publishedAt}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight group-hover:text-[#0078D4] transition-colors flex items-start justify-between gap-3">
                    <span>{featuredArticle.title}</span>
                    <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-[#0078D4] shrink-0 mt-1 transition-colors" />
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>

                  {/* Sparkline metric */}
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                        Vector Ingestion Throughput
                      </span>
                      <span className="text-lg font-mono font-bold text-[#0078D4]">
                        4.2k docs/sec
                      </span>
                    </div>
                    <div className="w-24 h-6 flex items-end gap-1">
                      <div className="w-2 h-2 bg-blue-300 rounded-xs" />
                      <div className="w-2 h-3 bg-blue-400 rounded-xs" />
                      <div className="w-2 h-4 bg-blue-500 rounded-xs" />
                      <div className="w-2 h-3 bg-blue-400 rounded-xs" />
                      <div className="w-2 h-5 bg-blue-600 rounded-xs" />
                      <div className="w-2 h-6 bg-[#0078D4] rounded-xs" />
                    </div>
                  </div>
                </div>

                {/* Author & Actions */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AvatarBadge
                      name={featuredArticle.author.name}
                      role={featuredArticle.author.role}
                      avatarUrl={featuredArticle.author.avatar}
                      size="md"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">
                        {featuredArticle.author.name}
                      </h4>
                      <span className="text-[10px] text-slate-500 block">
                        {featuredArticle.author.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={getArticleUrl(featuredArticle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
                    >
                      <span>Read on Medium</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </HoverCard>
        </ScaleIn>
      </section>

      {/* 3. LATEST DISPATCHES (Grid Cards) */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                PUBLICATIONS &amp; STORIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Technical Gazette &amp; Engineering Guides
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Click any story to open the full verified publication on Medium.
              </p>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Sort by: <strong className="text-slate-700">Most Recent</strong>
            </span>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => {
            const articleUrl = getArticleUrl(art);

            return (
              <StaggerItem key={art.id}>
                <HoverCard lift={6} className="h-full">
                  <div
                    onClick={() => window.open(articleUrl, '_blank', 'noopener,noreferrer')}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-[#0078D4] shadow-xs hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between overflow-hidden group h-full cursor-pointer"
                  >
                    <div className="h-44 overflow-hidden relative bg-slate-900">
                      <TechBanner
                        title={art.title}
                        category={art.category}
                        imageUrl={art.coverImage}
                        size="md"
                      />
                      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs">
                          {art.category}
                        </span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-800 backdrop-blur-xs flex items-center gap-1">
                          <span>{art.platform || 'Medium'}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast({
                            type: 'info',
                            title: 'Article Bookmarked',
                            message: `Saved "${art.title}" to your reading list.`,
                          });
                        }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center transition-transform active:scale-95 shadow-xs z-20"
                        aria-label="Bookmark article"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[11px] text-slate-400 font-medium mb-1.5">
                          {art.readTime} • {art.publishedAt}
                        </div>
                        <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0078D4] transition-colors leading-snug flex items-start justify-between gap-2">
                          <span>{art.title}</span>
                          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#0078D4] shrink-0 mt-0.5 transition-colors" />
                        </h3>
                        <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                          {art.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <AvatarBadge
                            name={art.author.name}
                            avatarUrl={art.author.avatar}
                            size="xs"
                          />
                          <span className="text-xs font-semibold text-slate-800 truncate max-w-[120px]">
                            {art.author.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={articleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-[#0078D4] hover:underline flex items-center gap-1"
                          >
                            <span>Read Article</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <button
                            onClick={(e) => handleShare(e, art.title, articleUrl)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-1"
                            title="Share article link"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* 4. NEWSLETTER / DISPATCH SUBSCRIBE */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <div className="bg-[#061324] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  WEEKLY CURATED INTELLIGENCE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Subscribe to UWU Tech Dispatch
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  No password or login required. Enter your university or personal email to receive weekly digests of student research papers, architectural blueprints, and upcoming Microsoft hackathon briefs.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Zero spam, strictly peer-reviewed engineering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Direct GitHub repository starter files</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Early access to club hackathon slots</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>1-click unsubscribe anytime</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-3">
                <span className="text-xs font-semibold text-slate-300 block">
                  Join 1,200+ Campus Technologists
                </span>
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={emailSub}
                    onChange={(e) => setEmailSub(e.target.value)}
                    placeholder="Enter your student email..."
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#50E6FF]"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Receive Dispatch Digest</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </ScaleIn>
      </section>
    </div>
  );
};

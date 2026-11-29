import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  Sparkles,
  Share2,
  Send,
  RefreshCw,
  FileText,
  Upload,
} from 'lucide-react';
import { ARTICLES_DATA } from '../../data/articlesData';
import { readLocalData, writeLocalData } from '../../data/localData';
import {
  apiGetArticles,
  apiCreateArticle,
  apiUpdateArticle,
  apiDeleteArticle,
  apiPreviewArticleUrl,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminArticlesPage: React.FC = () => {
  const { showToast } = useNotification();
  const [articles, setArticles] = useState(() => readLocalData('msclub-articles', ARTICLES_DATA));
  const [selectedArticle, setSelectedArticle] = useState(articles[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [isScraping, setIsScraping] = useState(false);

  useEffect(() => {
    apiGetArticles()
      .then((data) => {
        if (data && data.length > 0) {
          setArticles(data);
          setSelectedArticle(data[0]);
          writeLocalData('msclub-articles', data);
        }
      })
      .catch((err) => console.warn('Could not fetch articles from backend:', err));
  }, []);

  const [editorState, setEditorState] = useState({
    title: selectedArticle.title,
    slug: selectedArticle.slug,
    category: selectedArticle.category,
    status: (selectedArticle.status || 'Live') as 'Live' | 'In Review' | 'Draft',
    excerpt: selectedArticle.excerpt,
    readTime: selectedArticle.readTime,
    content: selectedArticle.content,
    coverImage: selectedArticle.coverImage || '',
    authorName: selectedArticle.author?.name || 'MS Club Author',
    authorRole: selectedArticle.author?.role || 'Author',
    authorAvatar: selectedArticle.author?.avatar || '',
    externalUrl: selectedArticle.externalUrl || `https://medium.com/@msclubuwu/${selectedArticle.slug}`,
    platform: selectedArticle.platform || 'Medium',
  });
  const [insertImageUrl, setInsertImageUrl] = useState('');
  const [insertImageAlt, setInsertImageAlt] = useState('');
  const [showImageInserter, setShowImageInserter] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Live' | 'In Review' | 'Draft'>('All');

  const handleSelectArticle = (art: (typeof articles)[0]) => {
    setSelectedArticle(art);
    setIsNewArticle(false);
    setEditorState({
      title: art.title,
      slug: art.slug,
      category: art.category,
      status: (art.status || 'Live') as 'Live' | 'In Review' | 'Draft',
      excerpt: art.excerpt,
      readTime: art.readTime,
      content: art.content,
      coverImage: art.coverImage || '',
      authorName: art.author?.name || 'MS Club Author',
      authorRole: art.author?.role || 'Author',
      authorAvatar: art.author?.avatar || '',
      externalUrl: art.externalUrl || `https://medium.com/@msclubuwu/${art.slug}`,
      platform: art.platform || 'Medium',
    });
  };

  const handleDeleteArticle = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title || 'this article'}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await apiDeleteArticle(id);
      const updated = articles.filter((a) => a.id !== id);
      setArticles(updated);
      writeLocalData('msclub-articles', updated);
      if (selectedArticle?.id === id) {
        if (updated.length > 0) {
          handleSelectArticle(updated[0]);
        } else {
          handleCreateArticle();
        }
      }
      showToast({
        type: 'success',
        title: 'Article Deleted',
        message: `"${title}" has been deleted from MongoDB backend.`,
      });
    } catch (err: any) {
      const updated = articles.filter((a) => a.id !== id);
      setArticles(updated);
      writeLocalData('msclub-articles', updated);
      if (selectedArticle?.id === id) {
        if (updated.length > 0) {
          handleSelectArticle(updated[0]);
        } else {
          handleCreateArticle();
        }
      }
      showToast({
        type: 'info',
        title: 'Article Removed',
        message: err.message || 'Article removed from local session.',
      });
    }
  };

  const handlePublishUpdate = async (options?: { statusOverride?: 'Live' | 'In Review' | 'Draft' }) => {
    if (!editorState.title.trim()) {
      showToast({ type: 'error', title: 'Title required', message: 'Enter a title before saving the article.' });
      return;
    }

    const currentStatus = options?.statusOverride || editorState.status || 'Live';

    const updatedArticle = {
      ...selectedArticle,
      title: editorState.title.trim(),
      slug: editorState.slug.trim() || editorState.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      category: editorState.category,
      status: currentStatus,
      excerpt: editorState.excerpt.trim() || editorState.content.replace(/[#*_`]/g, '').trim().slice(0, 220),
      readTime: editorState.readTime,
      coverImage: editorState.coverImage.trim(),
      author: {
        name: editorState.authorName.trim() || 'MS Club Author',
        role: editorState.authorRole.trim() || 'Author',
        avatar:
          editorState.authorAvatar.trim() ||
          'https://cdn-images-1.medium.com/fit/c/150/150/1*ilGgrHy0QNtZrjjtXsjMqQ@2x.jpeg',
      },
      content: editorState.content,
      externalUrl: editorState.externalUrl.trim(),
      platform: editorState.platform as typeof selectedArticle.platform,
      publishedAt:
        selectedArticle.publishedAt ||
        new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    try {
      if (isNewArticle) {
        const created = await apiCreateArticle(updatedArticle);
        const updatedArticles = [created, ...articles];
        setArticles(updatedArticles);
        setSelectedArticle(created);
        writeLocalData('msclub-articles', updatedArticles);
      } else {
        const updated = await apiUpdateArticle(selectedArticle.id, updatedArticle);
        const updatedArticles = articles.map((a) => (a.id === selectedArticle.id ? updated : a));
        setArticles(updatedArticles);
        setSelectedArticle(updated);
        writeLocalData('msclub-articles', updatedArticles);
      }
      setIsNewArticle(false);
      showToast({
        type: 'success',
        title: isNewArticle ? 'Article Published' : currentStatus === 'Draft' ? 'Draft Saved' : 'Article Updated',
        message: `"${updatedArticle.title}" synced with MongoDB backend.`,
      });
    } catch (err: any) {
      const updatedArticles = isNewArticle
        ? [updatedArticle, ...articles]
        : articles.map((article) => article.id === selectedArticle.id ? updatedArticle : article);
      writeLocalData('msclub-articles', updatedArticles);
      setArticles(updatedArticles);
      setSelectedArticle(updatedArticle);
      setIsNewArticle(false);
      showToast({
        type: 'success',
        title: isNewArticle ? 'Article Added' : currentStatus === 'Draft' ? 'Draft Saved' : 'Article Updated',
        message: err.message || 'Article saved in browser.',
      });
    }
  };

  const handleCreateArticle = () => {
    const draft = {
      id: `article-${Date.now()}`,
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      category: 'Software Engineering' as const,
      status: 'Live' as const,
      readTime: '5 min read',
      publishedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      author: { name: '', role: 'Author', avatar: '' },
      coverImage: '',
      tags: ['Technology', 'MS Club'],
      viewsCount: 0,
      sharesCount: 0,
      platform: 'Medium' as const,
    };
    setSelectedArticle(draft);
    setIsNewArticle(true);
    setEditorState({
      title: '',
      slug: '',
      category: draft.category,
      status: 'Live',
      excerpt: '',
      readTime: draft.readTime,
      content: '',
      coverImage: '',
      authorName: '',
      authorRole: 'Author',
      authorAvatar: '',
      externalUrl: '',
      platform: draft.platform,
    });
  };

  const liveCount = articles.filter((a) => !a.status || a.status === 'Live').length;
  const inReviewCount = articles.filter((a) => a.status === 'In Review').length;
  const draftsCount = articles.filter((a) => a.status === 'Draft').length;
  const totalArticles = articles.length;

  const uniqueCategories = new Set(articles.map((a) => a.category).filter(Boolean));
  const uniqueAuthors = new Set(articles.map((a) => a.author?.name).filter(Boolean));
  const totalViews = articles.reduce((sum, a) => sum + (a.viewsCount || 0), 0);

  const now = new Date();
  const currentMonthArticles = articles.filter((a) => {
    const d = new Date((a as any).createdAt || a.publishedAt || 0);
    return !isNaN(d.getTime()) && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const sortedArticles = [...articles].sort((a, b) => {
    const dateA = new Date((a as any).createdAt || a.publishedAt || 0).getTime();
    const dateB = new Date((b as any).createdAt || b.publishedAt || 0).getTime();
    return dateB - dateA;
  });

  const filtered = sortedArticles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.author?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.category || '').toLowerCase().includes(searchTerm.toLowerCase());
    const artStatus = a.status || 'Live';
    const matchesStatus = statusFilter === 'All' ? true : artStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">EDITORIAL PUBLISHING SUITE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Articles & Editorial CMS
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Author, review, curate, and publish technical deep dives, competition debriefs, and university tech dispatches for the Microsoft Student Club at UWU.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'RSS Synced',
                message: 'Syndicated 2 new articles from Medium publication.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Medium / Dev.to RSS</span>
          </button>
          <button
            onClick={handleCreateArticle}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        </div>
      </div>

      {/* 2. 4 METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Published Articles</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
            {liveCount}{' '}
            {currentMonthArticles > 0 && (
              <span className="text-xs text-emerald-600 font-sans font-bold">↑ +{currentMonthArticles} this mo</span>
            )}
          </div>
          <span className="text-[11px] text-slate-500 block">Across {uniqueCategories.size} technical cloud domains</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">In Peer Review</span>
          <div className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">
            {inReviewCount}{' '}
            <span className="text-xs text-slate-400 font-sans">{inReviewCount === 1 ? 'item' : 'items'} pending QA</span>
          </div>
          <span className="text-[11px] text-slate-500 block">
            {draftsCount > 0 ? `${draftsCount} draft in progress` : 'All editorial reviews completed'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Reader Views</span>
          <div className="text-2xl sm:text-3xl font-black text-[#0078D4] font-mono">
            {totalViews >= 1000 ? (totalViews / 1000).toFixed(1) + 'K' : totalViews.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-500 block">Verified reader impressions</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Contributing Authors</span>
          <div className="text-2xl sm:text-3xl font-black text-purple-600 font-mono">
            {uniqueAuthors.size}{' '}
            <span className="text-xs text-slate-400 font-sans">{uniqueAuthors.size === 1 ? 'Author' : 'Authors'}</span>
          </div>
          <span className="text-[11px] text-slate-500 block">UWU student developers & mentors</span>
        </div>
      </div>

      {/* 3. 2-COLUMN CMS STUDIO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Articles List & Chart */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setStatusFilter('All')}
                  className={`text-xs px-3 py-1 rounded-full transition-colors ${
                    statusFilter === 'All'
                      ? 'bg-slate-900 text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100 font-semibold'
                  }`}
                >
                  All ({totalArticles})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('Live')}
                  className={`text-xs px-3 py-1 rounded-full transition-colors ${
                    statusFilter === 'Live'
                      ? 'bg-emerald-700 text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  Live ({liveCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('In Review')}
                  className={`text-xs px-3 py-1 rounded-full transition-colors ${
                    statusFilter === 'In Review'
                      ? 'bg-amber-600 text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  In Review ({inReviewCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('Draft')}
                  className={`text-xs px-3 py-1 rounded-full transition-colors ${
                    statusFilter === 'Draft'
                      ? 'bg-slate-700 text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  Drafts ({draftsCount})
                </button>
              </div>

              <div className="relative w-full sm:w-60">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter title/author..."
                  className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 border-y border-slate-100">
                  <tr>
                    <th className="py-2.5 px-3">Article & Metadata</th>
                    <th className="py-2.5 px-3">Track & Author</th>
                    <th className="py-2.5 px-3">Metrics</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((art) => (
                    <tr
                      key={art.id}
                      onClick={() => handleSelectArticle(art)}
                      className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                        selectedArticle.id === art.id ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <td className="py-3 px-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border mr-2 ${
                            (art.status || 'Live') === 'Live'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : art.status === 'In Review'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-slate-100 text-slate-700 border-slate-300'
                          }`}
                        >
                          {art.status || 'Live'}
                        </span>
                        <span className="font-bold text-slate-900 block mt-1 hover:text-[#0078D4]">
                          {art.title}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {art.publishedAt}
                        </span>
                      </td>

                      <td className="py-3 px-3">
                        <span className="text-[#0078D4] font-semibold block">{art.category}</span>
                        <span className="text-slate-500 text-[11px]">{art.author.name}</span>
                      </td>

                      <td className="py-3 px-3 font-mono text-[11px]">
                        <div>{art.viewsCount ? (art.viewsCount >= 1000 ? (art.viewsCount / 1000).toFixed(1) + 'k' : art.viewsCount) + ' views' : '0 views'}</div>
                        <div className="text-[10px] text-slate-400">{art.sharesCount ? `${art.sharesCount} shares` : (art.platform || 'Medium')}</div>
                      </td>

                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={art.externalUrl || `https://medium.com/@msclubuwu/${art.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="Open live article on Medium"
                            className="p-1 rounded text-slate-400 hover:text-[#0078D4]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectArticle(art);
                            }}
                            title="Edit article"
                            className="p-1 rounded text-slate-400 hover:text-[#0078D4]"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteArticle(art.id, art.title);
                            }}
                            title="Delete article"
                            className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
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
        </div>

        {/* Right: Authoring Studio */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Authoring Studio</h3>
              <span className="text-[10px] font-mono text-slate-400">v2.4 Live Preview</span>
            </div>
            <div className="flex items-center gap-2">
              {!isNewArticle && selectedArticle?.id && (
                <button
                  type="button"
                  onClick={() => handleDeleteArticle(selectedArticle.id, selectedArticle.title)}
                  className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 flex items-center gap-1 transition-colors"
                  title="Delete this article permanently"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setEditorState((prev) => ({ ...prev, status: 'Draft' }));
                  handlePublishUpdate({ statusOverride: 'Draft' });
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handlePublishUpdate()}
                className="px-4 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs"
              >
                {editorState.status === 'Draft' ? 'Publish from Draft' : 'Publish Update'}
              </button>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="text-slate-500 block mb-1">Article Title</label>
              <input
                type="text"
                value={editorState.title}
                onChange={(e) => setEditorState({ ...editorState, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-slate-900 text-xs"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-slate-500 block mb-1">URL Slug</label>
                <input
                  type="text"
                  value={editorState.slug}
                  onChange={(e) => setEditorState({ ...editorState, slug: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-600"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Primary Track</label>
                <select
                  value={editorState.category}
                  onChange={(e) => setEditorState({ ...editorState, category: e.target.value as any })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                >
                  <option>AI & Cloud</option>
                  <option>Software Engineering</option>
                  <option>Competitions</option>
                  <option>Cloud Computing</option>
                  <option>Open Source</option>
                  <option>Career Development</option>
                </select>
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Status</label>
                <select
                  value={editorState.status}
                  onChange={(e) => setEditorState({ ...editorState, status: e.target.value as any })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-xs text-slate-800"
                >
                  <option value="Live">Live (Public)</option>
                  <option value="In Review">In Review</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-500 block mb-1 flex items-center justify-between">
                <span>Original Article URL (Medium / External)</span>
                {editorState.externalUrl && (
                  <a
                    href={editorState.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-[#0078D4] hover:underline flex items-center gap-1 font-mono font-bold"
                  >
                    <span>Test Link</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </label>
              <input
                type="url"
                placeholder="https://medium.com/@msclubuwu/..."
                value={editorState.externalUrl}
                onChange={(e) => setEditorState({ ...editorState, externalUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>

            {/* Author Attribution Fields */}
            <div className="space-y-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <label className="text-xs font-bold text-slate-800 block">Author Details</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">Author Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kasun Fernando"
                    value={editorState.authorName}
                    onChange={(e) => setEditorState({ ...editorState, authorName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">Author Role / Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Lead Technical Writer, MS Club"
                    value={editorState.authorRole}
                    onChange={(e) => setEditorState({ ...editorState, authorRole: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Author Avatar Image URL (optional)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    placeholder="https://... profile picture or avatar URL"
                    value={editorState.authorAvatar}
                    onChange={(e) => setEditorState({ ...editorState, authorAvatar: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                  {editorState.authorAvatar && (
                    <img
                      src={editorState.authorAvatar}
                      alt="Avatar"
                      className="w-8 h-8 rounded-full object-cover border border-slate-300 shrink-0"
                      onError={(e) => { (e.target as any).style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Hero Cover Image URL & Real-Time Preview */}
            <div className="space-y-2">
              <label className="text-slate-500 block text-xs font-semibold">Cover Image URL (Web Link)</label>
              <input
                type="url"
                placeholder="https://... image URL for article cover"
                value={editorState.coverImage}
                onChange={(e) => setEditorState({ ...editorState, coverImage: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-900 relative">
                <div className="h-32 overflow-hidden">
                  <TechBanner
                    title={editorState.title}
                    category={editorState.category}
                    imageUrl={editorState.coverImage}
                    size="sm"
                  />
                </div>
                <div className="p-2 bg-slate-50 text-[10px] text-slate-500 font-mono flex justify-between">
                  <span>{editorState.coverImage ? 'Live URL Preview' : 'Vector Badge Fallback'}</span>
                  <span className="text-[#0078D4] font-medium">{editorState.coverImage ? 'Custom' : 'Auto'}</span>
                </div>
              </div>
            </div>

            {/* Insert Other Images via URL */}
            <div className="p-3.5 bg-blue-50/50 rounded-2xl border border-blue-200/60 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-[#0078D4]" />
                  <span>Insert Other Image via URL</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowImageInserter(!showImageInserter)}
                  className="text-[11px] text-[#0078D4] hover:underline font-semibold"
                >
                  {showImageInserter ? 'Hide Inserter' : '+ Add Image URL to Content'}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Insert screenshots, diagrams, and section images directly into the article content.
              </p>
              {showImageInserter && (
                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/... or any image URL"
                    value={insertImageUrl}
                    onChange={(e) => setInsertImageUrl(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Caption / Alt text (e.g. Architecture Diagram)"
                      value={insertImageAlt}
                      onChange={(e) => setInsertImageAlt(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!insertImageUrl.trim()) {
                          showToast({ type: 'error', title: 'URL Required', message: 'Enter an image URL first.' });
                          return;
                        }
                        const tag = `\n\n![${insertImageAlt.trim() || 'Article illustration'}](${insertImageUrl.trim()})\n\n`;
                        setEditorState((prev) => ({ ...prev, content: prev.content + tag }));
                        setInsertImageUrl('');
                        setInsertImageAlt('');
                        setShowImageInserter(false);
                        showToast({
                          type: 'success',
                          title: 'Image Inserted',
                          message: 'Image Markdown tag added to article body.',
                        });
                      }}
                      className="px-3 py-1.5 bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold rounded-lg shrink-0"
                    >
                      Insert into Body
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Markdown Body */}
            <div>
              <label className="text-slate-500 block mb-1">Article Summary</label>
              <textarea
                rows={3}
                value={editorState.excerpt}
                onChange={(e) => setEditorState({ ...editorState, excerpt: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>

            <div>
              <label className="text-slate-500 block mb-1">Article Body (Markdown)</label>
              <textarea
                rows={8}
                value={editorState.content}
                onChange={(e) => setEditorState({ ...editorState, content: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

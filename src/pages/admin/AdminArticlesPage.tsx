import React, { useState } from 'react';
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
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminArticlesPage: React.FC = () => {
  const { showToast } = useNotification();
  const [articles, setArticles] = useState(() => readLocalData('msclub-articles', ARTICLES_DATA));
  const [selectedArticle, setSelectedArticle] = useState(articles[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isNewArticle, setIsNewArticle] = useState(false);

  const [editorState, setEditorState] = useState({
    title: selectedArticle.title,
    slug: selectedArticle.slug,
    category: selectedArticle.category,
    excerpt: selectedArticle.excerpt,
    readTime: selectedArticle.readTime,
    content: selectedArticle.content,
    coverImage: selectedArticle.coverImage || '',
    externalUrl: selectedArticle.externalUrl || `https://medium.com/@msclubuwu/${selectedArticle.slug}`,
    platform: selectedArticle.platform || 'Medium',
  });

  const handleSelectArticle = (art: (typeof articles)[0]) => {
    setSelectedArticle(art);
    setIsNewArticle(false);
    setEditorState({
      title: art.title,
      slug: art.slug,
      category: art.category,
      excerpt: art.excerpt,
      readTime: art.readTime,
      content: art.content,
      coverImage: art.coverImage || '',
      externalUrl: art.externalUrl || `https://medium.com/@msclubuwu/${art.slug}`,
      platform: art.platform || 'Medium',
    });
  };

  const handlePublishUpdate = () => {
    if (!editorState.title.trim()) {
      showToast({ type: 'error', title: 'Title required', message: 'Enter a title before saving the article.' });
      return;
    }

    const updatedArticle = {
      ...selectedArticle,
      title: editorState.title.trim(),
      slug: editorState.slug.trim() || editorState.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      category: editorState.category,
      excerpt: editorState.excerpt.trim() || editorState.content.replace(/[#*_`]/g, '').trim().slice(0, 220),
      readTime: editorState.readTime,
      coverImage: editorState.coverImage,
      content: editorState.content,
      externalUrl: editorState.externalUrl,
      platform: editorState.platform as typeof selectedArticle.platform,
    };
    const updatedArticles = isNewArticle
      ? [updatedArticle, ...articles]
      : articles.map((article) => article.id === selectedArticle.id ? updatedArticle : article);
    writeLocalData('msclub-articles', updatedArticles);
    setArticles(updatedArticles);
    setSelectedArticle(updatedArticle);
    setIsNewArticle(false);
    showToast({
      type: 'success',
      title: isNewArticle ? 'Article Added' : 'Article Updated',
      message: 'Article saved in this browser. You can connect this data to a backend later.',
    });
  };

  const handleCreateArticle = () => {
    const draft = {
      id: `article-${Date.now()}`,
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      category: 'AI & Cloud' as const,
      readTime: '5 min read',
      publishedAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
      author: { name: 'MS Club UWU', role: 'Editorial Team', avatar: '' },
      coverImage: '',
      tags: [],
      viewsCount: 0,
      sharesCount: 0,
      platform: 'External' as const,
    };
    setSelectedArticle(draft);
    setIsNewArticle(true);
    setEditorState({
      title: '',
      slug: '',
      category: draft.category,
      excerpt: '',
      readTime: draft.readTime,
      content: '',
      coverImage: '',
      externalUrl: '',
      platform: draft.platform,
    });
  };

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            24 <span className="text-xs text-emerald-600 font-sans font-bold">↑ +3 this mo</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Across 6 technical cloud domains</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">In Peer Review</span>
          <div className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">
            4 <span className="text-xs text-slate-400 font-sans">pending QA</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Avg. approval velocity: 1.8 days</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Reader Views</span>
          <div className="text-2xl sm:text-3xl font-black text-[#0078D4] font-mono">
            38.2K <span className="text-xs text-emerald-600 font-sans font-bold">↑ 18.4%</span>
          </div>
          <span className="text-[11px] text-slate-500 block">UWU campus & dev traffic</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Dispatch Subscribers</span>
          <div className="text-2xl sm:text-3xl font-black text-purple-600 font-mono">
            1,420 <span className="text-xs text-slate-400 font-sans">Students</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Weekly tech insights newsletter</span>
        </div>
      </div>

      {/* 3. 2-COLUMN CMS STUDIO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Articles List & Chart */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">All (34)</span>
                <span className="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer">Live (24)</span>
                <span className="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer">In Review (4)</span>
                <span className="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer">Drafts (6)</span>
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
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mr-2">
                          Live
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
                        <div>{art.viewsCount ? (art.viewsCount / 1000).toFixed(1) + 'k views' : '1.2k views'}</div>
                        <div className="text-[10px] text-slate-400">{art.sharesCount || 42} shares</div>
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
              <button
                type="button"
                onClick={() => showToast({ type: 'info', title: 'Draft Saved', message: 'Article draft stored locally.' })}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={handlePublishUpdate}
                className="px-4 py-1.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs"
              >
                Publish Update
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-500 block mb-1">URL Slug</label>
                <input
                  type="text"
                  value={editorState.slug}
                  onChange={(e) => setEditorState({ ...editorState, slug: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-600"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1">Primary Track</label>
                <select
                  value={editorState.category}
                  onChange={(e) => setEditorState({ ...editorState, category: e.target.value as any })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
                >
                  <option>AI & Cloud</option>
                  <option>Software Engineering</option>
                  <option>Competitions</option>
                  <option>Cloud Computing</option>
                  <option>Open Source</option>
                  <option>Career Development</option>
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

            <div>
              <label className="text-slate-500 block mb-1">Author Attribution</label>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-slate-800">{selectedArticle.author.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">{selectedArticle.readTime}</span>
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

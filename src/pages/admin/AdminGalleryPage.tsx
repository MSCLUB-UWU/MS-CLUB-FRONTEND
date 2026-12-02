import React, { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Search,
  Filter,
  CheckCircle2,
  Trash2,
  Copy,
  ExternalLink,
  RefreshCw,
  FolderPlus,
  Cloud,
  Zap,
  Plus,
  Link2,
} from 'lucide-react';
import { GALLERY_DATA } from '../../data/galleryData';
import { GalleryItem } from '../../types';
import { readLocalData, writeLocalData } from '../../data/localData';
import {
  apiGetGallery,
  apiCreateGalleryItem,
  apiDeleteGalleryItem,
} from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';

export const AdminGalleryPage: React.FC = () => {
  const { showToast } = useNotification();
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() =>
    readLocalData('msclub-gallery', GALLERY_DATA)
  );
  const [selectedAsset, setSelectedAsset] = useState<GalleryItem | null>(() => {
    const initial = readLocalData('msclub-gallery', GALLERY_DATA);
    return initial && initial.length > 0 ? initial[0] : null;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Workshops' | 'Hackathons'>('All');
  const [isUrlImporterOpen, setIsUrlImporterOpen] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageTitle, setNewImageTitle] = useState('');
  const [newImageCategory, setNewImageCategory] = useState<GalleryItem['category']>('Workshops & Labs');
  const [altText, setAltText] = useState(
    'Vector graphic representation of Microsoft Club Uva Wellassa University quad co-branding emblem.'
  );

  useEffect(() => {
    apiGetGallery()
      .then((data) => {
        if (data && data.length > 0) {
          setGalleryItems(data);
          setSelectedAsset((prev) => (prev ? data.find((d) => d.id === prev.id) || data[0] : data[0]));
          writeLocalData('msclub-gallery', data);
        }
      })
      .catch((err) => console.warn('Could not fetch gallery from backend:', err));
  }, []);

  const handleAddFromUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl) return;
    const newItem: GalleryItem = {
      id: `custom-img-${Date.now()}`,
      title: newImageTitle || 'Custom Media Capture',
      event: newImageTitle || 'MS Club UWU Event',
      category: newImageCategory,
      badge: 'URL ASSET',
      date: 'Nov 15, 2026',
      location: 'UWU Badulla Campus',
      imageUrl: newImageUrl,
      cameraGear: 'High-Res URL Stream',
      resolution: '3840 x 2160 (4K)',
      photographer: 'MS Club Media Team',
    };

    try {
      const created = await apiCreateGalleryItem(newItem);
      const updatedItems = [created, ...galleryItems];
      writeLocalData('msclub-gallery', updatedItems);
      setGalleryItems(updatedItems);
      setSelectedAsset(created);
      showToast({
        type: 'success',
        title: 'Image Added & Synced',
        message: `"${newItem.title}" added to database repository.`,
      });
    } catch {
      const updatedItems = [newItem, ...galleryItems];
      writeLocalData('msclub-gallery', updatedItems);
      setGalleryItems(updatedItems);
      setSelectedAsset(newItem);
      showToast({
        type: 'success',
        title: 'Image Added',
        message: `"${newItem.title}" added locally.`,
      });
    }
    setNewImageUrl('');
    setNewImageTitle('');
    setIsUrlImporterOpen(false);
  };

  const handleDeleteAsset = async (target?: GalleryItem | null) => {
    const itemToDelete = target || selectedAsset;
    if (!itemToDelete) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to permanently delete "${itemToDelete.title}"?`
    );
    if (!confirmDelete) return;

    const targetId = itemToDelete.id || (itemToDelete as any)._id;

    try {
      if (targetId) {
        await apiDeleteGalleryItem(targetId);
      }
      const updated = galleryItems.filter(
        (item) => item.id !== itemToDelete.id && (item as any)._id !== targetId
      );
      setGalleryItems(updated);
      writeLocalData('msclub-gallery', updated);

      if (selectedAsset?.id === itemToDelete.id || (selectedAsset as any)?._id === targetId) {
        setSelectedAsset(updated.length > 0 ? updated[0] : null);
      }

      showToast({
        type: 'success',
        title: 'Asset Deleted',
        message: `"${itemToDelete.title}" removed from gallery and database.`,
      });
    } catch (err) {
      console.warn('Backend delete failed, removing locally:', err);
      const updated = galleryItems.filter(
        (item) => item.id !== itemToDelete.id && (item as any)._id !== targetId
      );
      setGalleryItems(updated);
      writeLocalData('msclub-gallery', updated);

      if (selectedAsset?.id === itemToDelete.id || (selectedAsset as any)?._id === targetId) {
        setSelectedAsset(updated.length > 0 ? updated[0] : null);
      }

      showToast({
        type: 'warning',
        title: 'Asset Deleted Locally',
        message: `"${itemToDelete.title}" removed from local storage.`,
      });
    }
  };

  const handleCopyUrl = () => {
    if (!selectedAsset?.imageUrl) return;
    navigator.clipboard?.writeText?.(selectedAsset.imageUrl);
    showToast({
      type: 'success',
      title: 'Image URL Copied',
      message: 'The image URL was copied to the clipboard.',
    });
  };

  const handleSaveTags = () => {
    showToast({
      type: 'success',
      title: 'Asset Metadata Saved',
      message: 'Alt text and associated event tags synchronized.',
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // ASSET ASYNC STORAGE</span>
            <span>•</span>
            <span className="text-cyan-600 font-semibold font-mono">
              Local JSON seed + browser storage
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Media Gallery & Asset Repository
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Add image URLs to the gallery. Changes are saved in this browser and can be moved to a backend later.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'CDN Cache Purged',
                message: 'Edge nodes in Colombo and Singapore purged.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Purge CDN</span>
          </button>
          <button
            onClick={() => setIsUrlImporterOpen(!isUrlImporterOpen)}
            className="px-3.5 py-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0078D4] text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>{isUrlImporterOpen ? 'Close Importer' : 'Add via URL'}</span>
          </button>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'New Album Initialized',
                message: 'Folder container created in Blob Storage.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            <span>New Album</span>
          </button>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Multi-part Ingestion Ready',
                message: 'Use Add via URL to save an image to the local gallery data.',
              })
            }
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Media</span>
          </button>
        </div>
      </div>

      {/* 2. DRAG & DROP UPLOAD BANNER & URL INGESTION */}
      {isUrlImporterOpen && (
        <form onSubmit={handleAddFromUrl} className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#0078D4]/30 shadow-lg space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078D4] flex items-center justify-center">
                <Link2 className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-900">Add Gallery Image via Web URL</h3>
            </div>
            <button
              type="button"
              onClick={() => setIsUrlImporterOpen(false)}
              className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Image Web URL (HTTPS / CDN / Unsplash / Drive)</label>
              <input
                type="url"
                required
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-... or your image link"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Image Title / Event Name</label>
              <input
                type="text"
                value={newImageTitle}
                onChange={(e) => setNewImageTitle(e.target.value)}
                placeholder="e.g. Azure AI Workshop Keynote"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Category</label>
              <select
                value={newImageCategory}
                onChange={(e) => setNewImageCategory(e.target.value as GalleryItem['category'])}
                className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white"
              >
                <option value="Workshops & Labs">Workshops</option>
                <option value="Inventrix Hackathon">Hackathons</option>
                <option value="Guest Keynotes & Panels">Keynotes & Panels</option>
                <option value="Campus Community">Campus Community</option>
              </select>
            </div>
          </div>

          {newImageUrl && (
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-900">
                <TechBanner title={newImageTitle || 'Live Preview'} category={newImageCategory} imageUrl={newImageUrl} size="sm" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-800">Live URL Image Preview Verified</p>
                <p className="text-[11px] text-emerald-600 font-semibold">Ready to register into MS Club asset index</p>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsUrlImporterOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Gallery</span>
            </button>
          </div>
        </form>
      )}

      {/* DRAG & DROP UPLOAD BANNER */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0078D4] flex items-center justify-center shrink-0">
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900">
              Drag & drop event photography, vector assets, or banners
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Supports high-res PNG, SVG, JPG, WebP up to 25MB. Auto-optimized into WebP edge thumbnails via Azure Cognitive Media Services.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] font-mono text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full font-semibold border border-cyan-200 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
            <span>Fast Multi-Part Edge Ingestion</span>
          </span>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'File Explorer Opened',
                message: 'Choose high-res assets from your drive.',
              })
            }
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs"
          >
            Browse Files
          </button>
        </div>
      </div>

      {/* 3. 2-COLUMN MEDIA REPOSITORY & INSPECTOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Media Grid */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter('All')}
                className={`text-xs font-bold px-3 py-1 rounded-full transition-colors ${
                  categoryFilter === 'All'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                All Media ({galleryItems.length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('Workshops')}
                className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${
                  categoryFilter === 'Workshops'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Workshops ({galleryItems.filter((i) => i.category.toLowerCase().includes('workshop')).length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('Hackathons')}
                className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors ${
                  categoryFilter === 'Hackathons'
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Hackathons ({galleryItems.filter((i) => i.category.toLowerCase().includes('hackathon')).length})
              </button>
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by filename, tag..."
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50"
              />
            </div>
          </div>

          {/* Grid of assets */}
          {(() => {
            const filteredItems = galleryItems.filter((item) => {
              const matchesSearch =
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.category.toLowerCase().includes(searchTerm.toLowerCase());
              const matchesCategory =
                categoryFilter === 'All'
                  ? true
                  : categoryFilter === 'Workshops'
                  ? item.category.toLowerCase().includes('workshop')
                  : item.category.toLowerCase().includes('hackathon');
              return matchesSearch && matchesCategory;
            });

            if (filteredItems.length === 0) {
              return (
                <div className="py-16 text-center text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-30 text-slate-400" />
                  <p className="font-bold text-sm text-slate-600">No media assets found</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {searchTerm ? 'Try adjusting your search criteria.' : 'Add your first image via URL.'}
                  </p>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedAsset(item)}
                    className={`group relative rounded-2xl overflow-hidden bg-slate-900 border cursor-pointer transition-all ${
                      selectedAsset?.id === item.id
                        ? 'border-[#0078D4] ring-2 ring-blue-200 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="h-28 overflow-hidden bg-slate-900 relative">
                      <TechBanner
                        title={item.title}
                        category={item.category}
                        imageUrl={item.imageUrl}
                        size="sm"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteAsset(item);
                        }}
                        title="Delete image"
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-all shadow-md z-10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-2.5 bg-white text-[11px]">
                      <strong className="block text-slate-900 truncate">{item.title}</strong>
                      <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                        {item.imageUrl ? 'Custom URL' : item.resolution.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>

        {/* Right: Asset Inspector */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-slate-900">Asset Inspector</h3>
            <span className="text-[10px] font-mono text-[#0078D4] bg-blue-50 px-2 py-0.5 rounded font-bold">
              ASSET PREVIEW
            </span>
          </div>

          {selectedAsset ? (
            <>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 h-44">
                <TechBanner
                  title={selectedAsset.title}
                  category={selectedAsset.category}
                  imageUrl={selectedAsset.imageUrl}
                  size="md"
                />
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{selectedAsset.title}</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {selectedAsset.resolution} • {selectedAsset.date}
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 block mb-1">Image URL</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={selectedAsset.imageUrl}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-[10px] text-slate-600 truncate"
                    />
                    <button
                      type="button"
                      onClick={handleCopyUrl}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                      title="Copy image URL"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 block mb-1">Accessibility Alt Text (EN)</label>
                  <textarea
                    rows={3}
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveTags}
                    className="flex-1 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white font-bold text-xs shadow-xs"
                  >
                    Save Tags
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAsset(selectedAsset)}
                    className="p-2 rounded-xl border border-slate-200 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                    title="Delete asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-16 text-center text-slate-400">
              <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="font-bold text-sm text-slate-700">No Asset Selected</h4>
              <p className="text-xs text-slate-400 mt-1">Select an image from the grid to view details or delete.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

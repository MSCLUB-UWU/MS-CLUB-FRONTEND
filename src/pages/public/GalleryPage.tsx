import React, { useState, useEffect } from 'react';
import {
  Camera,
  Maximize2,
  Calendar,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GALLERY_DATA } from '../../data/galleryData';
import { readLocalData, writeLocalData } from '../../data/localData';
import { apiGetGallery } from '../../services/api';
import { LightboxModal } from '../../components/gallery/LightboxModal';
import { GalleryItem } from '../../types';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  ScaleIn,
} from '../../components/common/MotionWrapper';
import { DotPattern } from '@/registry/magicui/dot-pattern';
import { cn } from '@/lib/utils';

export const GalleryPage: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => readLocalData('msclub-gallery', GALLERY_DATA));
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    apiGetGallery()
      .then((data) => {
        if (data && data.length > 0) {
          setGalleryItems(data);
          writeLocalData('msclub-gallery', data);
        }
      })
      .catch((err) => console.warn('Could not fetch gallery from backend:', err));
  }, []);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const categories = [
    { label: 'All moments', count: galleryItems.length, key: 'All' },
    ...Array.from(new Set(galleryItems.map((item) => item.category))).map((category) => ({
      label: category,
      count: galleryItems.filter((item) => item.category === category).length,
      key: category,
    })),
  ];
  const imageHeights = [
    'h-72 sm:h-64',
    'h-[26rem] sm:h-[25rem]',
    'h-80 sm:h-[19rem]',
    'h-72 sm:h-[22rem]',
    'h-[25rem] sm:h-[26rem]',
    'h-80 sm:h-[21rem]',
    'h-[23rem] sm:h-[19rem]',
    'h-72 sm:h-[24rem]',
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
      />

      {/* 1. HERO HEADER */}
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-[#FAFAFC] py-12 sm:py-16">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(450px_circle_at_center,white,transparent)] sm:[mask-image:radial-gradient(650px_circle_at_center,white,transparent)]"
          )}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-200/45 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#0078D4] shadow-sm backdrop-blur">
                  <Camera className="h-3.5 w-3.5" />
                  <span>MS Club UWU · Campus memories</span>
                </div>
                <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  Little moments.
                  <br className="hidden sm:inline" />
                  <span className="text-[#0078D4]"> Big memories.</span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  From late-night builds to shared wins, here’s a little of what club life looks like. Pick a photo to take a closer look.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur md:self-auto">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0078D4]">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-extrabold leading-none text-slate-900">
                    <AnimatedCounter target={galleryItems.length} />
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    moments to explore
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Category filters */}
          <FadeIn direction="up" delay={0.15}>
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      aria-pressed={isActive}
                      className={`relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'border border-slate-200 bg-white/80 text-slate-600 hover:bg-white'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="gallery-cat-pill"
                          className="absolute inset-0 bg-slate-900 rounded-full shadow-xs -z-10"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">
                        {cat.label} <span className={isActive ? 'text-white/70' : 'text-slate-400'}>{cat.count}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="shrink-0 text-xs text-slate-500" aria-live="polite">
                Showing <span className="font-bold text-slate-800">{filteredItems.length}</span> {filteredItems.length === 1 ? 'moment' : 'moments'}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. GALLERY GRID */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <StaggerContainer className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, index) => (
            <StaggerItem key={item.id} className="mb-5 break-inside-avoid">
              <motion.button
                type="button"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                onClick={() => setActiveLightboxItem(item)}
                aria-label={`Open photo: ${item.title}`}
                className={`group relative block w-full overflow-hidden rounded-2xl border border-white bg-slate-900 text-left shadow-md shadow-slate-900/10 outline-none transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-900/20 focus-visible:ring-4 focus-visible:ring-[#0078D4]/50 ${
                  imageHeights[index % imageHeights.length]
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt=""
                  loading={index === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/5 to-slate-950/15 opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute left-3 top-3 z-10 max-w-[calc(100%-3.5rem)] truncate rounded-full border border-white/15 bg-slate-950/55 px-3 py-1 text-[10px] font-semibold text-white shadow-sm backdrop-blur-md">
                  {item.category}
                </span>
                <span className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white opacity-0 shadow-sm backdrop-blur-md transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>

                <span className="absolute inset-x-0 bottom-0 z-10 block bg-slate-950/65 px-4 py-3 text-white backdrop-blur-sm sm:px-5 sm:py-4">
                  <span className="mb-1 block truncate text-[10px] font-semibold uppercase tracking-wide text-cyan-200">
                    {item.event}
                  </span>
                  <span className="line-clamp-2 block text-sm font-bold leading-snug sm:text-base">
                    {item.title}
                  </span>
                  <span className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-slate-300">
                    <Calendar className="h-3 w-3 shrink-0" />
                    {item.date}
                  </span>
                </span>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </section>

      {/* 3. COMMUNITY SUBMISSIONS CALLOUT */}
      

      {/* Interactive Lightbox Modal (Only Image and Title) */}
      {activeLightboxItem && (
        <LightboxModal
          isOpen={!!activeLightboxItem}
          item={activeLightboxItem}
          items={filteredItems}
          onClose={() => setActiveLightboxItem(null)}
          onSelectIndex={(idx) => setActiveLightboxItem(filteredItems[idx])}
        />
      )}
    </div>
  );
};

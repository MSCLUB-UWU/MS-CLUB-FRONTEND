import React, { useState } from 'react';
import {
  Camera,
  Maximize2,
  Filter,
  LayoutGrid,
  Calendar,
  MapPin,
  Upload,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { GALLERY_DATA } from '../../data/galleryData';
import { LightboxModal } from '../../components/gallery/LightboxModal';
import { GalleryItem } from '../../types';
import { useNotification } from '../../context/NotificationContext';
import { TechBanner } from '../../components/common/TechVisual';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  ScaleIn,
} from '../../components/common/MotionWrapper';

export const GalleryPage: React.FC = () => {
  const { showToast } = useNotification();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { label: 'All Highlights', count: 48, key: 'All' },
    { label: 'Workshops & Labs', count: 18, key: 'Workshops & Labs' },
    { label: 'Inventrix Hackathon', count: 14, key: 'Inventrix Hackathon' },
    { label: 'Guest Keynotes & Panels', count: 8, key: 'Guest Keynotes & Panels' },
    { label: 'Campus Community', count: 8, key: 'Campus Community' },
  ];

  const filteredItems = GALLERY_DATA.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] overflow-x-hidden">
      {/* 1. HERO HEADER */}
      <section className="pt-12 sm:pt-16 pb-10 border-b border-slate-200 bg-gradient-to-b from-blue-50/40 via-white to-[#FAFAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <FadeIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="text-xs text-slate-500 font-mono">
                  <span className="text-[#0078D4] font-semibold">• OFFICIAL ARCHIVE</span> / Uva Wellassa University / Visual Chronicle
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0078D4]">
                  -VISUAL LEGACY &amp; MILESTONES-
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Moments That Define <br className="hidden sm:inline" />
                  <span className="text-emerald-600">Our Journey</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Glimpses into our vibrant hackathon sprints, Azure workshops, tech conferences, and student achievements at Uva Wellassa University.
                </p>
              </div>

              {/* Right Metric Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4 self-start md:self-auto">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#0078D4] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    UW
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    MS
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    26
                  </div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 font-mono leading-none">
                    <AnimatedCounter target={1240} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Frames Captured in 2024–2026
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Category Tabs with Animated Pill */}
          <FadeIn direction="up" delay={0.15}>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`relative text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-600 border border-slate-200 hover:bg-slate-50'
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
                        {cat.label} ({cat.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-400 hidden sm:flex items-center gap-2">
                <span>DISPLAY:</span>
                <button className="p-1.5 rounded-lg bg-slate-100 text-slate-800">
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. GALLERY GRID */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={{ scale: 1.025, y: -4 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveLightboxItem(item)}
                className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-card-hover border border-slate-200 cursor-pointer flex flex-col justify-end min-h-[300px]"
              >
                <TechBanner
                  title={item.title}
                  category={item.category}
                  imageUrl={item.imageUrl}
                  size="lg"
                  className="absolute inset-0 w-full h-full"
                />

                {/* Gradient Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent group-hover:from-slate-950 transition-colors duration-300" />

                {/* Top Badge & Expand Icon */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-white backdrop-blur-xs border border-white/10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {item.badge || item.category}
                  </span>

                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Content at Bottom */}
                <div className="relative p-5 space-y-1.5 text-white z-20">
                  <div className="text-[11px] text-cyan-300 font-medium flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-xs text-slate-300 flex items-center gap-1.5 pt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Load more records indicator */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200">
          <span className="text-xs text-slate-500">
            Showing <strong>{filteredItems.length}</strong> of <strong>48</strong> highlighted records
          </span>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Loading Archives',
                message: 'All highlighted photos for current season loaded.',
              })
            }
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>Load More Archives</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 3. COMMUNITY SUBMISSIONS CALLOUT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScaleIn delay={0.1}>
          <div className="bg-[#061324] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                COMMUNITY SUBMISSIONS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Captured moments at an MS Club UWU event?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Submit your high-resolution photos and stage captures to the official club media and documentation team. Help us preserve the spirit of student tech excellence.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Raw &amp; JPEG Accepted
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Photographer Credits Guaranteed
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Featured on UWU Tech Portals
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                showToast({
                  type: 'info',
                  title: 'Media Drive Upload Portal',
                  message: 'Opening direct UWU Club OneDrive upload repository...',
                })
              }
              className="px-6 py-3.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
            >
              <Upload className="w-4 h-4" />
              <span>Submit Photos to Media Team</span>
            </motion.button>
          </div>
        </ScaleIn>
      </section>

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

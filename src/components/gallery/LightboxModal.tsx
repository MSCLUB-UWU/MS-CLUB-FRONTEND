import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GalleryItem } from '../../types';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  isOpen: boolean;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  isOpen,
  onClose,
  onSelectIndex,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || !item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelectIndex(prevIndex);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIndex = (currentIndex + 1) % items.length;
    onSelectIndex(nextIndex);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/90 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Top Control Bar: Title & Close Button */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
          <div className="pointer-events-auto bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-white shadow-lg max-w-[70vw] sm:max-w-xl">
            <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight truncate">
              {item.title}
            </h3>
            {items.length > 1 && (
              <span className="text-[11px] font-mono text-cyan-400 block mt-0.5">
                Photo {String(currentIndex + 1).padStart(2, '0')} of {items.length}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="pointer-events-auto w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 shadow-lg transition-transform active:scale-95"
            aria-label="Close image viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Arrows */}
        {items.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 shadow-xl transition-all active:scale-95 hover:scale-105"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-white/10 shadow-xl transition-all active:scale-95 hover:scale-105"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Centered Image Showcase (Only Image and Title) */}
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative max-w-5xl max-h-[80vh] flex flex-col items-center justify-center z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-slate-950">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="max-h-[72vh] sm:max-h-[76vh] w-auto max-w-full object-contain block select-none"
            />
          </div>

          {/* Bottom Title Bar (Clean & Elegant) */}
          <div className="mt-3 text-center px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-md">
            <span className="text-xs sm:text-sm font-semibold text-white">
              {item.title}
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          key="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Anteprima immagine: ${activeItem.caption}`}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#1C130C]/95 backdrop-blur-md p-4 sm:p-8 text-[#F6F1E7]"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C8A56C]">
              <span>
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="h-px w-6 bg-[#B08A4F]/50" aria-hidden="true" />
              <span>{activeItem.category}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi anteprima (ESC)"
              className="inline-flex items-center gap-2 rounded-full border border-[#B08A4F]/50 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
            >
              <span>Chiudi</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Image stage */}
          <div
            className="relative my-4 flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Immagine precedente"
              className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B08A4F]/40 bg-[#1C130C]/70 text-[#F6F1E7] hover:border-[#B08A4F] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors mr-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[75vh] max-w-4xl flex items-center justify-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain border border-[#B08A4F]/25 shadow-2xl"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Immagine successiva"
              className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B08A4F]/40 bg-[#1C130C]/70 text-[#F6F1E7] hover:border-[#B08A4F] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors ml-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption + mobile nav */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#B08A4F]/20 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-editorial italic text-xl sm:text-2xl text-[#FDFBF7]">
              {activeItem.caption}
            </p>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#B08A4F]/40 py-2.5 text-xs uppercase tracking-[0.18em]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Precedente</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#B08A4F]/40 py-2.5 text-xs uppercase tracking-[0.18em]"
              >
                <span>Successiva</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

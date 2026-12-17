import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Camera } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { MEDIA } from '../data/media';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { usePageSEO } from '../utils/seo';
import {
  EditorialEyebrow,
  MaskedReveal,
  ParallaxOutlineWord,
  VerticalEdgeLabel,
  VideoReelPanel,
} from '../components/MotionPrimitives';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { FinalCta } from '../components/FinalCta';

type FilterType = 'Tutte' | GalleryCategory;

const FILTERS: FilterType[] = ['Tutte', 'Sposa', 'Acconciature', 'NV Collection'];

export function GalleriaPage() {
  const route = NAV_ROUTES[5];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/galleria',
  });

  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterType>('Tutte');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Tutte') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      {/* 1. HERO TIPOGRAFICO */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden border-b border-[#B08A4F]/25">
        <VerticalEdgeLabel text="PORTFOLIO EDITORIALE" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="GALLERIA" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-4xl space-y-6">
            <EditorialEyebrow>GALLERIA</EditorialEyebrow>
            <MaskedReveal>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                Tutto su Nicole Vinti
              </h1>
            </MaskedReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#46382B] max-w-2xl">
              Scatti autentici tra acconciature sposa, tagli sartoriali, effetti luce, prima e dopo
              e proposte dalla boutique NV Collection a Gallarate.
            </p>

            {/* 3 Instagram Links */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.handle}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B08A4F]/50 bg-[#FDFBF7] px-4 py-2 text-xs font-medium text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <Camera className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                  <span>{s.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTRI + MASONRY EDITORIALE SFALSATA */}
      <section className="py-14 sm:py-20 bg-[#FDFBF7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filtra galleria fotografica"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveFilter(filter);
                      setLightboxIndex(null);
                    }}
                    className={`relative rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                      active
                        ? 'text-[#F6F1E7]'
                        : 'border border-[#B08A4F]/40 bg-[#F6F1E7] text-[#1C130C] hover:border-[#1C130C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[#1C130C]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#76624E]">
              {filteredItems.length} fotografie
            </p>
          </div>

          {/* Staggered editorial CSS columns masonry */}
          <motion.div
            layout={!prefersReduced}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const clipVariants = [
                  'inset(14% 0% 0% 0%)',
                  'inset(0% 12% 0% 0%)',
                  'inset(0% 0% 14% 0%)',
                ];
                return (
                  <motion.figure
                    key={item.id}
                    layout={!prefersReduced}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0.3, clipPath: clipVariants[idx % clipVariants.length] }
                    }
                    whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, amount: 'some' }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.65,
                      delay: (idx % 3) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="break-inside-avoid group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Apri immagine in anteprima: ${item.caption}`}
                      className="relative block w-full overflow-hidden border border-[#B08A4F]/30 bg-[#E9DFCE] text-left"
                    >
                      <motion.img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        initial={prefersReduced ? false : { scale: 1.07 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Hover VEDI badge */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center bg-[#1C130C]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <span className="rounded-full bg-[#F6F1E7] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#1C130C] shadow-lg">
                          Vedi
                        </span>
                      </div>
                    </button>
                    <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                      <span className="font-editorial italic text-lg text-[#1C130C]">
                        {item.caption}
                      </span>
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#8F6C35]">
                        {item.category}
                      </span>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. I PRIMA & DOPO (4 Reel ufficiali dalla Galleria) */}
      <section className="py-20 sm:py-24 bg-[#F3ECDF] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <EditorialEyebrow>TRASFORMAZIONI REALI</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                I prima & dopo
              </h2>
              <p className="text-base leading-relaxed text-[#46382B]">
                Dalla diagnosi iniziale al risultato finito: taglio sartoriale a capello asciutto,
                effetti luce personalizzati, extension e rigenerazione della fibra catturati in
                salone.
              </p>
            </div>
            <a
              href="https://www.instagram.com/nicole.vinti_official/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors self-start lg:self-auto"
            >
              <Camera className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
              <span>Segui @nicole.vinti_official</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDIA.reels.galleria.map((reel) => (
              <VideoReelPanel
                key={reel.id}
                posterSrc={reel.poster}
                posterAlt={reel.posterAlt}
                durationLabel={reel.durationLabel}
                badgeLabel="PRIMA & DOPO"
                videoSrc={reel.videoSrc}
                caption={reel.title}
                credit="@nicole.vinti_official • Gallarate"
                aspectClassName="aspect-[9/15]"
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        eyebrow="PRENOTA IL TUO LOOK"
        title="Porta la tua idea in salone."
        description="Condividi con noi le ispirazioni dalla galleria e costruiamo insieme un risultato su misura."
      />

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}

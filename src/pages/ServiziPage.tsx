import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight, Clock, Info } from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/services';
import { MEDIA } from '../data/media';
import { SERVICES_FAQS } from '../data/faqs';
import { NAV_ROUTES } from '../data/site';
import { createFaqJsonLd, usePageSEO } from '../utils/seo';
import {
  EditorialEyebrow,
  FaqAccordion,
  MarqueeBanner,
  MaskedReveal,
  ParallaxOutlineWord,
  TransitionLink,
  VerticalEdgeLabel,
  VideoReelPanel,
} from '../components/MotionPrimitives';
import { AppointmentBuilder } from '../components/AppointmentBuilder';
import { FinalCta } from '../components/FinalCta';

export function ServiziPage() {
  const route = NAV_ROUTES[2];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/servizi',
    jsonLd: createFaqJsonLd(SERVICES_FAQS),
  });

  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'Tutte' | ServiceCategory>('Tutte');
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);
  const [canHover] = useState<boolean>(() =>
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: fine)').matches)
  );

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const springX = useSpring(cursorX, { stiffness: 260, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 28 });

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'Tutte') return SERVICES;
    return SERVICES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const categories: ('Tutte' | ServiceCategory)[] = ['Tutte', ...SERVICE_CATEGORIES];

  return (
    <>
      {/* 1. HERO */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden">
        <VerticalEdgeLabel text="MENU RITUEL • GALLARATE" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="RITUEL" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-4xl space-y-6">
            <EditorialEyebrow>RITUALI SARTORIALI · HAIR SANCTUARY</EditorialEyebrow>
            <MaskedReveal>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                I Nostri Servizi & Hair SPA
              </h1>
            </MaskedReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#46382B] max-w-xl">
              Rituali sensoriali e alta moda capillare con trasparenza su prezzi indicativi e
              tempi.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#componi-appuntamento"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
              >
                <span>Componi il tuo appuntamento</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <TransitionLink
                to="/matrimoni"
                className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
              >
                <span>Servizio Sposa</span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE */}
      <MarqueeBanner />

      {/* 3. REEL IN MOVIMENTO DAL SALONE + NOTA ORGANIZZAZIONE */}
      <section className="py-12 sm:py-16 bg-[#FDFBF7] border-b border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <VideoReelPanel
              posterSrc={MEDIA.chiSono.analisiFisionomica}
              posterAlt="Trasformazione colore da mora a bionda a Gallarate"
              durationLabel="COLORE & LUCE"
              badgeLabel="IN SALONE"
              videoSrc={MEDIA.videos.daMoraABionda}
              caption="Da mora a bionda"
              credit="Balayage & Shatush"
              aspectClassName="aspect-[9/14]"
            />
            <VideoReelPanel
              posterSrc={MEDIA.hairSpa}
              posterAlt="Trattamento alla cheratina e Hair SPA al lavatesta"
              durationLabel="HAIR SPA"
              badgeLabel="RITUALE"
              videoSrc={MEDIA.videos.trattamentoCheratina}
              caption="Trattamento alla cheratina"
              credit="Olaplex, Collagene & Hair SPA"
              aspectClassName="aspect-[9/14]"
            />
            <VideoReelPanel
              posterSrc={MEDIA.copertina}
              posterAlt="Taglio e acconciatura Nicole Vinti"
              durationLabel="STYLING"
              badgeLabel="ATELIER"
              videoSrc={MEDIA.videos.acconciatura}
              caption="Taglio & Acconciatura"
              credit="Scolpitura & Piega"
              aspectClassName="aspect-[9/14]"
            />
            <VideoReelPanel
              posterSrc={MEDIA.chiSono.risultati}
              posterAlt="Extension professionali e infoltimento a Gallarate"
              durationLabel="EXTENSION"
              badgeLabel="CONSULENZA"
              videoSrc={MEDIA.videos.reelExtension}
              caption="Extension & Infoltimento"
              credit="Cheratina, Trimmer & Microlinea"
              aspectClassName="aspect-[9/14]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 border border-[#B08A4F]/40 bg-[#F3ECDF] p-5 sm:p-6">
            <Info className="h-5 w-5 text-[#B08A4F] shrink-0" aria-hidden="true" />
            <div className="text-sm text-[#2F2318] leading-relaxed">
              <strong className="uppercase tracking-[0.16em] text-xs text-[#8F6C35] mr-2">
                Nota organizzazione:
              </strong>
              Durate variabili in base ai capelli; la durata totale si calcola sommando i singoli
              servizi. Extension & Infoltimento sempre su preventivo e consulenza dedicata.
            </div>
          </div>
        </div>
      </section>

      {/* 4. LISTINO COMPLETO CON FILTRI & CURSOR PREVIEW */}
      <section
        className="relative py-16 sm:py-24 bg-[#F6F1E7]"
        onMouseMove={(e) => {
          if (!canHover || prefersReduced) return;
          cursorX.set(e.clientX + 24);
          cursorY.set(e.clientY - 90);
        }}
        onMouseLeave={() => setHoveredService(null)}
      >
        {/* Floating hover preview (desktop fine pointer only) */}
        <AnimatePresence>
          {canHover && !prefersReduced && hoveredService?.image && (
            <motion.div
              key="service-hover-preview"
              aria-hidden="true"
              style={{ left: springX, top: springY }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none fixed z-40 hidden lg:block w-52 aspect-[4/5] overflow-hidden border border-[#B08A4F] bg-[#1C130C] shadow-2xl"
            >
              <img
                src={hoveredService.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C130C]/90 to-transparent p-3">
                <p className="font-editorial italic text-base text-[#FDFBF7]">
                  {hoveredService.name}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          {/* Category Filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <EditorialEyebrow>LISTINO COMPLETO</EditorialEyebrow>
              <h2 className="mt-3 font-editorial text-3xl sm:text-5xl text-[#1C130C]">
                Esplora i Trattamenti
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtra servizi per categoria"
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? 'text-[#F6F1E7]'
                        : 'border border-[#B08A4F]/40 bg-[#FDFBF7] text-[#1C130C] hover:border-[#1C130C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-filter-pill"
                        transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[#1C130C]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial rows */}
          <motion.div
            layout={!prefersReduced}
            className="divide-y divide-[#B08A4F]/30 border-y border-[#B08A4F]/30 bg-[#FDFBF7]"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.article
                  key={service.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  onMouseEnter={() => setHoveredService(service)}
                  onMouseLeave={() => setHoveredService(null)}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 px-5 sm:px-8 py-6 sm:py-7 items-center hover:bg-[#F3ECDF] transition-colors"
                >
                  <div className="md:col-span-7 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                        {service.category}
                      </span>
                      {service.id === 'acconciatura-sposa' && (
                        <TransitionLink
                          to="/matrimoni"
                          className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C130C] underline hover:text-[#8F6C35]"
                        >
                          Dettagli Sposa <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </TransitionLink>
                      )}
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C130C] group-hover:text-[#8F6C35] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#46382B] max-w-2xl">
                      {service.description}
                    </p>
                  </div>

                  <div className="md:col-span-5 flex md:flex-col items-baseline md:items-end justify-between gap-2 md:text-right">
                    <span className="font-editorial text-2xl sm:text-3xl text-[#1C130C] tabular-nums">
                      {service.priceDisplay}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#5C4B3B]">
                      <Clock className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                      <span>{service.durationDisplay}</span>
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. STRUMENTO INTERATTIVO "COMPONI IL TUO APPUNTAMENTO" */}
      <AppointmentBuilder />

      {/* 6. FAQ SERVIZI */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <EditorialEyebrow>CHIAREZZA & TRASPARENZA</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Domande sul Listino Servizi
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={SERVICES_FAQS} idPrefix="servizi-faq" />
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

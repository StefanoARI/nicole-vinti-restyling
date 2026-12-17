import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'Tutte' | ServiceCategory>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(['taglio-donna', 'piega']);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchesCat = selectedCategory === 'Tutte' || s.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const categories: ('Tutte' | ServiceCategory)[] = ['Tutte', ...SERVICE_CATEGORIES];

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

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

      {/* 3. REEL IN MOVIMENTO DAL SALONE */}
      <section className="py-12 sm:py-16 bg-[#FDFBF7] border-b border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-8">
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
        </div>
      </section>

      {/* 4. ESPLORA I SERVIZI IN SCORRIMENTO + RICERCA */}
      <section className="py-16 sm:py-24 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <EditorialEyebrow>LISTINO INTERATTIVO</EditorialEyebrow>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Cerca e scorri i servizi
              </h2>
            </div>

            {/* Search + Carousel Arrows */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search
                  className="h-4 w-4 text-[#8F6C35] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cerca servizio, es. balayage..."
                  aria-label="Cerca servizio nel listino"
                  className="w-full rounded-full border border-[#B08A4F]/45 bg-[#FDFBF7] pl-11 pr-10 py-2.5 text-sm text-[#1C130C] placeholder:text-[#8E7B67]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Cancella ricerca"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#76624E] hover:text-[#1C130C] p-1"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack('left')}
                  aria-label="Scorri servizi a sinistra"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C130C]/35 bg-[#FDFBF7] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scorri servizi a destra"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C130C]/35 bg-[#FDFBF7] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Filters + Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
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
                    onClick={() => {
                      setSelectedCategory(cat);
                      trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
                    }}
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

            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#76624E]">
              <span>{filteredServices.length} servizi</span>
              {selectedIds.length > 0 && (
                <a
                  href="#componi-appuntamento"
                  className="font-semibold text-[#8F6C35] underline hover:text-[#1C130C]"
                >
                  Stima ({selectedIds.length}) ↓
                </a>
              )}
            </div>
          </div>

          {/* Horizontal Scrollable Service Cards */}
          {filteredServices.length === 0 ? (
            <div className="border border-[#B08A4F]/35 bg-[#FDFBF7] p-10 text-center space-y-3">
              <p className="font-editorial italic text-2xl text-[#1C130C]">
                Nessun servizio trovato per “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tutte');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
              >
                Mostra tutti i servizi
              </button>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory"
            >
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => {
                  const isSelected = selectedIds.includes(service.id);
                  return (
                    <motion.article
                      key={service.id}
                      layout={!prefersReduced}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.25 }}
                      className={`snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[29%] flex flex-col justify-between border bg-[#FDFBF7] transition-colors ${
                        isSelected ? 'border-[#1C130C] shadow-md' : 'border-[#B08A4F]/35'
                      }`}
                    >
                      <div>
                        {/* Visual Top */}
                        {service.image ? (
                          <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCE]">
                            <img
                              src={service.image}
                              alt={service.imageAlt ?? service.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="aspect-[4/3] bg-[#1C130C] text-[#F6F1E7] flex flex-col items-center justify-center p-6 text-center">
                            <img
                              src={MEDIA.logoGoldSvg}
                              alt=""
                              aria-hidden="true"
                              className="h-10 w-auto mb-3 opacity-85"
                            />
                            <span className="text-[10px] uppercase tracking-[0.26em] text-[#C8A56C]">
                              {service.category}
                            </span>
                            <span className="mt-1 font-editorial italic text-2xl">
                              {service.name}
                            </span>
                          </div>
                        )}

                        <div className="p-6 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                              {service.category}
                            </span>
                            {service.id === 'acconciatura-sposa' && (
                              <TransitionLink
                                to="/matrimoni"
                                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C130C] underline"
                              >
                                Dettagli <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </TransitionLink>
                            )}
                          </div>

                          <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C130C]">
                            {service.name}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#46382B]">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* Price, Duration & Quick Add */}
                      <div className="px-6 pb-6 pt-4 border-t border-[#E9DFCE] space-y-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-editorial text-2xl sm:text-3xl text-[#1C130C] tabular-nums">
                            {service.priceDisplay}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#5C4B3B]">
                            <Clock className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                            <span>{service.durationDisplay}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-pressed={isSelected}
                          className={`w-full inline-flex items-center justify-center gap-2 rounded-full border py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                            isSelected
                              ? 'bg-[#1C130C] border-[#1C130C] text-[#F6F1E7]'
                              : 'border-[#1C130C]/40 text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#C8A56C]" aria-hidden="true" />
                              <span>Nella tua stima</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Aggiungi alla stima</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Concise Organization Note */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 border border-[#B08A4F]/35 bg-[#FDFBF7] px-5 py-4 text-xs sm:text-sm text-[#46382B]">
            <Info className="h-4 w-4 text-[#B08A4F] shrink-0" aria-hidden="true" />
            <span>
              <strong className="uppercase tracking-[0.16em] text-[11px] text-[#8F6C35] mr-2">
                Nota organizzazione:
              </strong>
              Durate variabili in base ai capelli; il tempo totale si calcola sommando i singoli
              servizi. Extension & Infoltimento su preventivo e consulenza dedicata.
            </span>
          </div>
        </div>
      </section>

      {/* 5. STRUMENTO INTERATTIVO "COMPONI IL TUO APPUNTAMENTO" */}
      <AppointmentBuilder
        selectedIds={selectedIds}
        onToggleService={toggleService}
        onReset={() => setSelectedIds([])}
      />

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

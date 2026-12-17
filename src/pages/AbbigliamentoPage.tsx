import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Camera, MapPin } from 'lucide-react';
import { NV_LOOKBOOK_ITEMS } from '../data/gallery';
import { MEDIA } from '../data/media';
import { BOUTIQUE_FAQS } from '../data/faqs';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { createFaqJsonLd, usePageSEO } from '../utils/seo';
import {
  ClipRevealImage,
  EditorialEyebrow,
  FaqAccordion,
  MagneticWrap,
  MaskedReveal,
  ParallaxOutlineWord,
  TransitionLink,
  VerticalEdgeLabel,
  VideoReelPanel,
} from '../components/MotionPrimitives';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { FinalCta } from '../components/FinalCta';

const BOUTIQUE_PILLARS = [
  {
    num: '01',
    title: 'Capi Unici & Sartorialità',
    text: 'Capsule collection di atelier indipendenti e tessitori italiani ed europei: sete pure, cashmere pettinato e lini naturali in esemplari numerati.',
  },
  {
    num: '02',
    title: 'Consulenza Privata',
    text: 'Seduta riservata dedicata allo studio di colori e proporzioni per abbinare con coerenza taglio capelli, trucco e caduta del tessuto.',
  },
  {
    num: '03',
    title: 'Prova Riservata in Atelier',
    text: 'Tempo disteso, calma e privacy assoluta sotto luci calibrate sui colori reali e davanti a specchi a figura intera.',
  },
];

const PROVA_PHASES = [
  {
    step: '01',
    title: 'Colloquio Iniziale',
    text: 'Ascoltiamo l’occasione d’uso, i colori che ti illuminano e il modo in cui desideri sentirti nel tuo abito.',
  },
  {
    step: '02',
    title: 'Selezione Capi Dedicata',
    text: 'La selezione viene preparata prima del tuo arrivo, con la sala prove riservata in esclusiva.',
  },
  {
    step: '03',
    title: 'Prova Privata in Sala',
    text: 'Ti accompagnano consulente d’immagine, hairstylist e sarta per verificare caduta, proporzioni e dettagli sartoriali.',
  },
  {
    step: '04',
    title: 'Total Look Completo',
    text: 'Completiamo l’insieme coordinando accessori, calzature e acconciatura in piena armonia.',
  },
];

export function AbbigliamentoPage() {
  const route = NAV_ROUTES[4];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/abbigliamento',
    jsonLd: createFaqJsonLd(BOUTIQUE_FAQS),
  });

  const prefersReduced = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      {/* 1. HERO BOUTIQUE */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden">
        <VerticalEdgeLabel text="NV COLLECTION • GALLARATE" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="BOUTIQUE" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialEyebrow>BOUTIQUE & CONCEPT STORE GALLARATE</EditorialEyebrow>
              <MaskedReveal>
                <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                  Boutique Abbigliamento Sartoriale a Gallarate
                </h1>
              </MaskedReveal>
              <p className="text-base sm:text-lg leading-relaxed text-[#46382B] max-w-xl">
                Una selezione curata personalmente da Nicole Vinti di abiti sartoriali donna,
                tessuti nobili e capi in edizione limitata, lontano dalla moda in serie. I capi si
                provano esclusivamente in atelier su appuntamento.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <MagneticWrap>
                  <TransitionLink
                    to="/contatti"
                    state={{
                      preselectedService: 'Consulenza Boutique NV Collection',
                      prefilledNotes: 'Richiesta appuntamento per prova riservata NV Collection in atelier.',
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                  >
                    <span>Prenota la tua prova</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </TransitionLink>
                </MagneticWrap>

                <a
                  href="https://www.instagram.com/nvfashioncollection/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <Camera className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                  <span>@nvfashioncollection</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClipRevealImage
                src={NV_LOOKBOOK_ITEMS[0].src}
                alt={NV_LOOKBOOK_ITEMS[0].alt}
                aspectClassName="aspect-[3/4]"
                revealStyle="wipe-left"
                parallax
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DALL'ACCONCIATURA ALL'ABITO + VIDEO REEL PREDISPOSTO */}
      <section className="py-20 sm:py-28 bg-[#FDFBF7] border-y border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <EditorialEyebrow>CONSULENZA D’IMMAGINE E STILE</EditorialEyebrow>
                <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                  Dall’Acconciatura all’Abito: Consulenza d’Immagine e Stile a Gallarate
                </h2>
              </div>

              <div className="space-y-6">
                {BOUTIQUE_PILLARS.map((item) => (
                  <div
                    key={item.num}
                    className="flex items-baseline gap-6 border-b border-[#B08A4F]/25 pb-6 last:border-b-0"
                  >
                    <span className="font-editorial text-4xl text-[#B08A4F]">{item.num}</span>
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C130C]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#46382B]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <VideoReelPanel
                posterSrc={NV_LOOKBOOK_ITEMS[3].src}
                posterAlt={NV_LOOKBOOK_ITEMS[3].alt}
                durationLabel="ATELIER"
                badgeLabel="NV COLLECTION"
                videoSrc={MEDIA.videos.nvCollection}
                caption="Tessuti naturali, tagli sartoriali e prova privata nel concept store"
                credit="@nvfashioncollection • Via E. Ferrario 24, Gallarate"
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COME FUNZIONA LA PROVA (4 FASI) */}
      <section className="py-20 sm:py-24 bg-[#F3ECDF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <EditorialEyebrow>ESPERIENZA SU APPUNTAMENTO</EditorialEyebrow>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Come Funziona la Prova in Atelier
              </h2>
            </div>
            <TransitionLink
              to="/contatti"
              state={{
                preselectedService: 'Consulenza Boutique NV Collection',
                prefilledNotes: 'Vorrei prenotare una prova riservata nella boutique NV Collection.',
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors self-start lg:self-auto"
            >
              <span>Prenota la tua prova</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROVA_PHASES.map((phase) => (
              <article
                key={phase.step}
                className="border border-[#B08A4F]/35 bg-[#FDFBF7] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-editorial text-4xl text-[#B08A4F]">{phase.step}</span>
                  <h3 className="mt-3 font-editorial text-2xl text-[#1C130C]">{phase.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#46382B]">{phase.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOOKBOOK ORIZZONTALE NV COLLECTION */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <EditorialEyebrow>SOLO PROVA IN ATELIER · NESSUN E-COMMERCE</EditorialEyebrow>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Lookbook NV Collection
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#76624E]">
              Scorri orizzontalmente o clicca per ingrandire
            </p>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory">
            {NV_LOOKBOOK_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={
                  prefersReduced
                    ? false
                    : {
                        opacity: 0.4,
                        clipPath:
                          idx % 2 === 0
                            ? 'inset(18% 0% 0% 0%)'
                            : 'inset(0% 0% 18% 0%)',
                      }
                }
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, delay: (idx % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`group snap-start shrink-0 w-[72vw] sm:w-[40vw] lg:w-[24%] text-left focus-visible:outline-2 ${
                  idx % 2 === 1 ? 'sm:mt-6' : ''
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden border border-[#B08A4F]/30 bg-[#E9DFCE]">
                  <motion.img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    initial={prefersReduced ? false : { scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#1C130C]/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F6F1E7] opacity-0 group-hover:opacity-100 transition-opacity">
                    Vedi
                  </span>
                </div>
                <p className="mt-3 font-editorial italic text-lg text-[#1C130C] line-clamp-1">
                  {item.caption}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CITAZIONE NICOLE + SEDE */}
      <section className="py-16 sm:py-20 bg-[#1C130C] text-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <blockquote className="max-w-3xl border-l-2 border-[#B08A4F] pl-6">
            <p className="font-editorial italic text-2xl sm:text-4xl leading-snug text-[#FDFBF7]">
              “Il vero lusso non è accumulare abiti, ma essere osservati con attenzione e
              valorizzati con naturalezza.”
            </p>
            <footer className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#C8A56C]">
              — Nicole Vinti
            </footer>
          </blockquote>

          <div className="border border-[#B08A4F]/35 bg-[#FDFBF7]/[0.04] p-6 shrink-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8A56C]">
              Concept Store & Boutique
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#FDFBF7]">
              <MapPin className="h-4 w-4 text-[#B08A4F]" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 6. FAQ BOUTIQUE */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <EditorialEyebrow>FAQ BOUTIQUE</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Domande su NV Collection
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={BOUTIQUE_FAQS} idPrefix="boutique-faq" />
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        eyebrow="PROVA RISERVATA • GALLARATE"
        title="Prenota la tua sala prove in esclusiva."
        description="Scopri la collezione dal vivo nel concept store di Via E. Ferrario 24, coordinando abito e acconciatura."
      />

      <GalleryLightbox
        items={NV_LOOKBOOK_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}

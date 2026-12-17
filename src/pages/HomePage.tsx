import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Camera, Check, Play, X } from 'lucide-react';
import { MEDIA, mediaUrl } from '../data/media';
import { HOME_FAQS } from '../data/faqs';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { createFaqJsonLd, HAIR_SALON_JSON_LD, usePageSEO } from '../utils/seo';
import {
  AnimatedCounter,
  ClipRevealImage,
  EditorialCollage,
  EditorialEyebrow,
  FaqAccordion,
  MagneticWrap,
  MarqueeBanner,
  MaskedReveal,
  ParallaxOutlineWord,
  TransitionLink,
  VerticalEdgeLabel,
  VideoReelPanel,
} from '../components/MotionPrimitives';
import { FinalCta } from '../components/FinalCta';

const PASSAGGI = [
  {
    num: '01',
    title: 'DIAGNOSI E MAPPATURA FISIONOMICA',
    text: 'Prima di qualsiasi detersione o trattamento, osserviamo l’ovale del viso, la postura e la caduta naturale delle ciocche per comprendere proporzioni ed equilibrio personale.',
  },
  {
    num: '02',
    title: 'RITUALE OLISTICO HAIR SPA AL LAVATESTA',
    text: 'Un momento rigenerante al lavatesta con fitocosmesi olistica e manovre distensive per riequilibrare cuoio capelluto e fibra capillare nel silenzio del sanctum.',
  },
  {
    num: '03',
    title: 'TAGLIO SARTORIALE A CAPELLO NATURALE',
    text: 'Scolpitura millimetrica a forbice a capello asciutto per rispettare i volumi reali della chioma e assicurare una gestione spontanea e naturale anche a casa.',
  },
];

const PALMARES_TEASER = [
  { place: 'ROMA', title: 'Italian Hairdressing Award', detail: 'Avant-Garde, Villa Miani' },
  {
    place: 'LONDRA',
    title: 'Premio Internazionale',
    detail: '1° Classificato Global Hair Design',
  },
  { place: 'PARIGI', title: 'ICD Intercoiffure Mondial', detail: 'Membro selezionato' },
  {
    place: 'MILANO / PARIGI',
    title: 'Runway Backstage Haute Couture',
    detail: 'Balmain, Philipp Plein, Costume National',
  },
  { place: 'ITALIA', title: 'Festival di Sanremo', detail: 'Stylist per cantanti e celebrities' },
  { place: 'SKY ITALIA', title: 'X-Factor & Talent Show', detail: 'Live show makeover' },
];

const SERVIZI_CARDS = [
  {
    title: 'Beauty & Hair SPA',
    subtitle: 'Olaplex, collagene, cheratina e rituali rigeneranti al lavatesta.',
    image: mediaUrl('Galleria09.jpg'),
    alt: 'Rituale Beauty e Hair SPA con Olaplex e collagene a Gallarate',
    youtubeId: MEDIA.reels.trattamentoCheratina,
  },
  {
    title: 'Extension e Infoltimento',
    subtitle: 'Cheratina, Trimmer e Microlinea su misura per volume e lunghezza.',
    image: mediaUrl('Galleria05.jpg'),
    alt: 'Extension professionali e infoltimento naturale Nicole Vinti',
    youtubeId: MEDIA.reels.extensionInfoltimento,
  },
  {
    title: 'Tagli, Balayage ed Effetti Luce',
    subtitle: 'Taglio sartoriale donna, shatush a mano libera, balayage e gloss.',
    image: mediaUrl('Galleria08.jpg'),
    alt: 'Taglio sartoriale e balayage luminoso nel salone Nicole Vinti',
    youtubeId: MEDIA.reels.acconciatura,
  },
  {
    title: 'Parrucchiera Sposa & Haute Couture',
    subtitle: 'Consulenza bridal, prove dedicate e acconciature per il giorno del sì.',
    image: mediaUrl('Galleria02.jpg'),
    alt: 'Acconciatura sposa Haute Couture firmata Nicole Vinti',
    youtubeId: MEDIA.reels.sposaCouture,
  },
];

export function HomePage() {
  const route = NAV_ROUTES[0];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/',
    jsonLd: [HAIR_SALON_JSON_LD, createFaqJsonLd(HOME_FAQS)],
  });

  const [activeServiceReel, setActiveServiceReel] = useState<{
    title: string;
    youtubeId?: string;
    videoSrc?: string;
    aspectClass?: string;
  } | null>(null);

  useEffect(() => {
    if (!activeServiceReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveServiceReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeServiceReel]);

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yCol1 = useTransform(heroScroll, [0, 1], ['0%', '-10%']);
  const yCol2 = useTransform(heroScroll, [0, 1], ['0%', '8%']);
  const yCol3 = useTransform(heroScroll, [0, 1], ['0%', '-14%']);

  return (
    <>
      {/* 1. HERO FULLSCREEN EDITORIALE CON TRITTICO PARALLAX */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100vh-72px)] flex items-end pb-14 sm:pb-20 pt-10 overflow-hidden bg-[#F6F1E7]"
      >
        <VerticalEdgeLabel text="GALLARATE — MILANO — PARIGI" side="left" />

        {/* Triptych background grid with staggered entrance & differential parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 px-2 sm:px-6 pt-3 pb-3 opacity-85"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: yCol1 }}
            initial={prefersReduced ? false : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full min-h-[75vh] overflow-hidden"
          >
            <motion.img
              src={MEDIA.nicolePortrait}
              alt="Ritratto editoriale di Nicole Vinti Hair Stylist a Gallarate"
              loading="eager"
              fetchPriority="high"
              initial={prefersReduced ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-top"
            />
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: yCol2 }}
            initial={prefersReduced ? false : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block relative h-full min-h-[75vh] overflow-hidden"
          >
            <motion.img
              src={MEDIA.hairSpa}
              alt="Zona Hair SPA e rituali rigeneranti Nicole Vinti"
              loading="eager"
              fetchPriority="high"
              initial={prefersReduced ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.25, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover editorial-bw"
            />
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: yCol3 }}
            initial={prefersReduced ? false : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block relative h-full min-h-[75vh] overflow-hidden"
          >
            <motion.img
              src={MEDIA.brides[3].src}
              alt={MEDIA.brides[3].alt}
              loading="eager"
              fetchPriority="high"
              initial={prefersReduced ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.3, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </div>

        {/* Cream gradient veil for editorial legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#F6F1E7] via-[#F6F1E7]/78 to-[#F6F1E7]/25"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-5xl">
            <EditorialEyebrow>HAIR STYLIST & CONSULENTE D’IMMAGINE</EditorialEyebrow>

            <h1 className="mt-5 text-[#1C130C]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-editorial italic font-normal text-5xl sm:text-7xl lg:text-[6.2rem] leading-[0.94] tracking-[-0.01em]"
                >
                  Nicole Vinti{' '}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.82, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-magazine font-extrabold uppercase text-4xl sm:text-6xl lg:text-[5.2rem] leading-[0.95] tracking-[-0.03em] mt-1"
                >
                  Hair Stylist
                </motion.span>
              </span>
            </h1>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <p className="lg:col-span-6 text-sm sm:text-base leading-relaxed text-[#2F2318] max-w-xl">
                Consulenza d’immagine, taglio sartoriale e rituali Hair SPA nel concept store di
                Gallarate: oltre 35 anni di esperienza tra passerelle e backstage a Milano e Parigi.
              </p>

              <div className="lg:col-span-6 flex flex-wrap items-center gap-3.5 lg:justify-end">
                <MagneticWrap>
                  <TransitionLink
                    to="/contatti"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                  >
                    <span>Prenota</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </TransitionLink>
                </MagneticWrap>

                <TransitionLink
                  to="/servizi"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] bg-[#FDFBF7]/80 backdrop-blur-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <span>Esplora i Servizi</span>
                </TransitionLink>
              </div>
            </div>

            {/* Instagram Pills */}
            <div className="mt-8 pt-6 border-t border-[#B08A4F]/30 flex flex-wrap items-center gap-2.5">
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.handle}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B08A4F]/45 bg-[#FDFBF7]/75 px-3.5 py-1.5 text-[11px] font-medium text-[#1C130C] hover:border-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <Camera className="h-3 w-3 text-[#B08A4F]" aria-hidden="true" />
                  <span>{s.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE */}
      <MarqueeBanner />

      {/* 3. LA VISIONE (Teaser Chi Sono) */}
      <section className="relative py-20 sm:py-28 bg-[#F6F1E7] overflow-hidden">
        <div className="pointer-events-none absolute -top-6 right-0 opacity-50">
          <ParallaxOutlineWord word="VINTI" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Portrait */}
            <div className="lg:col-span-5">
              <ClipRevealImage
                src={MEDIA.nicolePortrait}
                alt="Nicole Vinti — Fondatrice e Creative Director del concept store di Gallarate"
                aspectClassName="aspect-[3/4]"
                revealStyle="wipe-right"
                parallax
                bwToColor
                caption="Nicole Vinti — Fondatrice & Creative Director"
              />
            </div>

            {/* Editorial Text */}
            <div className="lg:col-span-7 space-y-6">
              <EditorialEyebrow>LA VISIONE ESTETICA DI NICOLE VINTI</EditorialEyebrow>

              <MaskedReveal>
                <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-[#1C130C]">
                  Parrucchieri Professionisti e Consulenza d’Immagine: L’Arte del Taglio Capelli
                  Donna
                </h2>
              </MaskedReveal>

              <p className="text-base leading-relaxed text-[#46382B]">
                Con oltre 35 anni tra passerelle e backstage a Milano e Parigi, Nicole Vinti ha
                sviluppato un metodo esclusivo che supera le mode passeggere per rivelare
                l’identità autentica di ogni persona. Tagli su misura — corti di carattere, medi
                dinamici, ricci naturali e lunghi fluidi — dialogano con effetti luce, balayage,
                shatush e gloss hair.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#B08A4F]/25">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B08A4F] text-[#8F6C35]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C130C]">
                      ASCOLTO
                    </h3>
                    <p className="mt-1 text-sm text-[#46382B]">
                      Colloquio preventivo senza fretta per comprendere stile di vita, desideri e
                      gestione quotidiana.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B08A4F] text-[#8F6C35]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C130C]">
                      MATERIA VIVA
                    </h3>
                    <p className="mt-1 text-sm text-[#46382B]">
                      Rispetto rigoroso della fibra biologica e selezione di ingredienti biodinamici
                      ad alta affinità.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-5">
                <MagneticWrap>
                  <TransitionLink
                    to="/contatti"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                  >
                    <span>Richiedi una consulenza diretta con Nicole</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TransitionLink>
                </MagneticWrap>
                <TransitionLink
                  to="/chi-sono"
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] border-b border-[#B08A4F] pb-1 hover:text-[#8F6C35] transition-colors"
                >
                  Scopri la sua storia
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ESPERIENZA IN SALONE (Pannello Reel Cinematografico) */}
      <section className="py-20 sm:py-24 bg-[#F3ECDF] border-y border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialEyebrow>DIETRO LE QUINTE DELL’ARTE</EditorialEyebrow>
              <MaskedReveal>
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1C130C]">
                  L’Esperienza in Salone
                </h2>
              </MaskedReveal>
              <p className="text-base leading-relaxed text-[#46382B] max-w-xl">
                Ogni gesto in atelier segue un ritmo misurato: dall’analisi iniziale al lavatesta
                multisensoriale, fino alla scolpitura finale davanti allo specchio. Un tempo
                dedicato interamente al piacere di piacersi.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#B08A4F]/30 max-w-lg">
                <div>
                  <p className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                    <AnimatedCounter to={35} suffix="+" />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Anni di mestiere
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                    <AnimatedCounter to={1987} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Primo atelier
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                    <AnimatedCounter to={100} suffix="%" />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Su misura
                  </p>
                </div>
              </div>
            </div>

            {/* Functional Vertical Reel Panel */}
            <div className="lg:col-span-6 lg:pl-10">
              <div className="relative max-w-md mx-auto lg:ml-auto">
                <VideoReelPanel
                  posterSrc={MEDIA.hairSpa}
                  posterAlt="Rituale Hair SPA al lavatesta nel concept store di Gallarate"
                  durationLabel="00:16 min"
                  badgeLabel="REEL"
                  youtubeId={MEDIA.reels.esperienzaSalone}
                  caption="Dalla consulenza d’immagine al taglio di capelli donna con Nicole Vinti"
                  credit="@nicole.vinti_official • Concept Store Gallarate (VA)"
                  aspectClassName="aspect-[9/13]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. I PASSAGGI CHIAVE DEL SALONE */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <EditorialEyebrow>I PASSAGGI CHIAVE DEL SALONE</EditorialEyebrow>
              <MaskedReveal>
                <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.04] text-[#1C130C]">
                  La danza della forma: come prende vita un total look che si distingue.
                </h2>
              </MaskedReveal>
              <div className="pt-2 flex flex-wrap gap-3">
                <TransitionLink
                  to="/contatti"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                >
                  <span>Contattaci</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TransitionLink>
                <TransitionLink
                  to="/galleria"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <span>Scopri la nostra gallery</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TransitionLink>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {PASSAGGI.map((step, index) => (
                <motion.article
                  key={step.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:sticky border border-[#B08A4F]/35 bg-[#FDFBF7] p-7 sm:p-10 shadow-[0_12px_36px_rgba(28,19,12,0.04)]"
                  style={{ top: `${7 + index * 1.4}rem` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8">
                    <span className="font-editorial text-5xl sm:text-6xl text-[#B08A4F] leading-none">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#1C130C]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#46382B]">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FILOSOFIA DELLO SPAZIO & METODO TOTAL EMOTION (Sezione Scura) */}
      <section className="relative bg-[#1C130C] text-[#F6F1E7] py-20 sm:py-28 overflow-hidden">
        <VerticalEdgeLabel text="TOTAL EMOTION" side="right" light />
        <div className="pointer-events-none absolute top-10 left-0 opacity-60">
          <ParallaxOutlineWord word="EMOTION" darkSection />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialEyebrow light>FILOSOFIA DELLO SPAZIO</EditorialEyebrow>
              <MaskedReveal>
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#FDFBF7]">
                  Architettura dell’accoglienza, alchimia dello sguardo.
                </h2>
              </MaskedReveal>
              <p className="text-base leading-relaxed text-[#DCCDB4]">
                Il concept store nasce come percorso sensoriale progettato dall’architetto Barbara
                Rigolio: luce naturale modulata, acustica ovattata, materiali organici e
                profumazioni su misura accompagnano ogni fase della permanenza.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#B08A4F]/25">
                <blockquote className="space-y-2">
                  <p className="font-editorial italic text-xl text-[#FDFBF7]">
                    “La moda non è qualcosa che esiste solo negli abiti: vive nelle idee e nel modo
                    di vivere.”
                  </p>
                  <footer className="text-[11px] uppercase tracking-[0.2em] text-[#C8A56C]">
                    — Coco Chanel
                  </footer>
                </blockquote>
                <blockquote className="space-y-2">
                  <p className="font-editorial italic text-xl text-[#FDFBF7]">
                    “La forma è tutto. È il segreto della vita.”
                  </p>
                  <footer className="text-[11px] uppercase tracking-[0.2em] text-[#C8A56C]">
                    — Oscar Wilde
                  </footer>
                </blockquote>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialCollage
                primarySrc={MEDIA.hairSpa}
                primaryAlt="Spazio rigenerativo Hair SPA nel concept store di Gallarate"
                secondarySrc={mediaUrl('Galleria15.jpg')}
                secondaryAlt="Styling e luce naturale nel concept store Total Emotion"
                label="SPAZIO RIGENERATIVO • GALLARATE"
              />
            </div>
          </div>

          {/* Metodo Total Emotion */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-12 border-t border-[#B08A4F]/25">
            <div className="lg:col-span-7 space-y-4">
              <EditorialEyebrow light>METODO TOTAL EMOTION</EditorialEyebrow>
              <h3 className="font-editorial text-3xl sm:text-5xl text-[#FDFBF7]">
                Dalla diagnosi fisionomica alla quiete interiore.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCCDB4] max-w-2xl">
                Un’analisi armocromatica e morfologica rigorosa, lontana dalle mode fugaci, unita a
                protocolli botanici e ricostruttivi per rispettare l’identità della chioma.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-6">
              <div className="border border-[#B08A4F]/35 p-6 bg-[#FDFBF7]/[0.03]">
                <p className="font-editorial text-4xl sm:text-5xl text-[#C8A56C]">
                  <AnimatedCounter to={100} suffix="%" />
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#DCCDB4]">
                  Approccio Personalizzato
                </p>
              </div>
              <div className="border border-[#B08A4F]/35 p-6 bg-[#FDFBF7]/[0.03]">
                <p className="font-editorial italic text-4xl sm:text-5xl text-[#C8A56C]">Bio</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#DCCDB4]">
                  Fitocosmesi Olistica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PALMARÈS TEASER */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <EditorialEyebrow>UNA STORIA DI SUCCESSI INTERNAZIONALI</EditorialEyebrow>
              <MaskedReveal className="mt-4">
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C130C]">
                  Palmarès & Collaborazioni d’Alta Moda
                </h2>
              </MaskedReveal>
            </div>
            <TransitionLink
              to="/chi-sono"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] border-b border-[#B08A4F] pb-1 hover:text-[#8F6C35] self-start lg:self-auto"
            >
              <span>Vedi la biografia completa</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="divide-y divide-[#B08A4F]/30 border-y border-[#B08A4F]/30">
            {PALMARES_TEASER.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 items-baseline hover:bg-[#F3ECDF]/70 px-2 transition-colors"
              >
                <div className="md:col-span-2 flex items-baseline gap-4">
                  <span className="font-editorial text-2xl text-[#B08A4F]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8F6C35]">
                    {item.place}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C130C]">{item.title}</h3>
                </div>
                <div className="md:col-span-5 md:text-right">
                  <p className="text-sm text-[#46382B]">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SERVIZI TEASER CON PREZZI REALI */}
      <section className="py-20 sm:py-28 bg-[#F3ECDF] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <EditorialEyebrow>MENU RITUEL • HAUTE BEAUTÉ</EditorialEyebrow>
            <MaskedReveal className="mt-4">
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#1C130C]">
                Trattamenti Capelli Esclusivi: Balayage, Keratin Treatment, Gloss Hair & Hair SPA
              </h2>
            </MaskedReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVIZI_CARDS.map((card, idx) => {
              const styles = ['curtain-up', 'wipe-left', 'curtain-down', 'wipe-right'] as const;
              return (
                <div
                  key={card.title}
                  className="group relative border border-[#B08A4F]/30 bg-[#FDFBF7] overflow-hidden hover:border-[#1C130C] transition-colors flex flex-col"
                >
                  <div className="relative">
                    <TransitionLink to="/servizi" className="block">
                      <ClipRevealImage
                        src={card.image}
                        alt={card.alt}
                        aspectClassName="aspect-[3/4]"
                        revealStyle={styles[idx % styles.length]}
                        delay={idx * 0.08}
                        parallax={idx % 2 === 1}
                      />
                    </TransitionLink>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveServiceReel({ title: card.title, youtubeId: card.youtubeId })
                      }
                      aria-label={`Guarda il reel ${card.title}`}
                      className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#1C130C]/85 backdrop-blur-sm border border-[#B08A4F]/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>Reel</span>
                    </button>
                  </div>
                  <TransitionLink to="/servizi" className="p-5 flex-1 block">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#8F6C35]">
                      <span>0{idx + 1}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-editorial text-2xl text-[#1C130C]">{card.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C4B3B]">{card.subtitle}</p>
                  </TransitionLink>
                </div>
              );
            })}
          </div>

          <AnimatePresence>
            {activeServiceReel && (
              <motion.div
                key="service-reel-modal"
                role="dialog"
                aria-modal="true"
                aria-label={`Reel: ${activeServiceReel.title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveServiceReel(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1C130C]/90 backdrop-blur-md p-4 sm:p-8"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`relative w-full border border-[#B08A4F]/50 bg-[#1C130C] shadow-2xl ${
                    activeServiceReel.videoSrc && activeServiceReel.aspectClass === 'aspect-video'
                      ? 'max-w-4xl'
                      : 'max-w-sm sm:max-w-md'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#B08A4F]/30 px-4 py-3 text-[#F6F1E7]">
                    <span className="font-editorial italic text-xl">
                      {activeServiceReel.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveServiceReel(null)}
                      aria-label="Chiudi reel"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B08A4F]/50 hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className={`${activeServiceReel.aspectClass ?? 'aspect-[9/16]'} w-full bg-black`}>
                    {activeServiceReel.videoSrc ? (
                      <video
                        src={activeServiceReel.videoSrc}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <iframe
                        src={`https://www.youtube.com/embed/${activeServiceReel.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                        title={activeServiceReel.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Real price transparency strip */}
          <div className="mt-10 border border-[#B08A4F]/40 bg-[#FDFBF7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1C130C]">
              <span>
                Colore <strong className="font-editorial text-xl ml-1">da €39</strong>
              </span>
              <span className="text-[#B08A4F]" aria-hidden="true">
                ·
              </span>
              <span>
                Shatush <strong className="font-editorial text-xl ml-1">da €100</strong>
              </span>
              <span className="text-[#B08A4F]" aria-hidden="true">
                ·
              </span>
              <span>
                Balayage <strong className="font-editorial text-xl ml-1">da €120</strong>
              </span>
              <span className="text-[#B08A4F]" aria-hidden="true">
                ·
              </span>
              <span>
                Taglio donna <strong className="font-editorial text-xl ml-1">€45</strong>
              </span>
              <span className="text-[#B08A4F]" aria-hidden="true">
                ·
              </span>
              <span>
                Piega <strong className="font-editorial text-xl ml-1">da €28</strong>
              </span>
            </div>

            <MagneticWrap>
              <TransitionLink
                to="/servizi"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors whitespace-nowrap"
              >
                <span>Vedi tutti i servizi e componi l’appuntamento</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* 9. SPOSA TEASER */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7] overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <EditorialEyebrow>HAUTE COIFFURE MARIAGE</EditorialEyebrow>
              <MaskedReveal className="mt-4">
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#1C130C]">
                  Parrucchiera Sposa e Acconciature Matrimonio d’Autore
                </h2>
              </MaskedReveal>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#46382B]">
                Architettura del velo, equilibrio della luce e proporzione con l’abito: Nicole
                segue personalmente il percorso sposa con prove dedicate e assistenza il giorno del
                matrimonio.
              </p>
              <TransitionLink
                to="/matrimoni"
                className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
              >
                <span>Scopri il percorso sposa</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>

          {/* Horizontal asymmetric spread with 4 real bride photos */}
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {MEDIA.brides.map((bride, idx) => {
              const styles = ['wipe-right', 'curtain-up', 'curtain-down', 'wipe-left'] as const;
              return (
                <div
                  key={bride.src}
                  className={`snap-start shrink-0 w-[76vw] sm:w-[44vw] lg:w-[23.5%] ${
                    idx % 2 === 1 ? 'sm:mt-6' : ''
                  }`}
                >
                  <ClipRevealImage
                    src={bride.src}
                    alt={bride.alt}
                    aspectClassName="aspect-[3/4]"
                    revealStyle={styles[idx % styles.length]}
                    parallax
                    delay={idx * 0.08}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FAQ HOME */}
      <section className="py-20 sm:py-28 bg-[#FDFBF7] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <EditorialEyebrow>DOMANDE FREQUENTI</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Tutto ciò che serve sapere prima di venire in salone
              </h2>
              <p className="text-sm leading-relaxed text-[#5C4B3B]">
                Consulenza, durata dei servizi, listino trasparente, extension e percorso sposa nel
                concept store di Gallarate.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </section>

      {/* 11. CTA FINALE */}
      <FinalCta />
    </>
  );
}

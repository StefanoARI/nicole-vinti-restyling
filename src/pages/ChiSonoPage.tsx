import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { Check } from 'lucide-react';
import { MEDIA } from '../data/media';
import { NAV_ROUTES } from '../data/site';
import { usePageSEO } from '../utils/seo';
import {
  AnimatedCounter,
  ClipRevealImage,
  EditorialCollage,
  EditorialEyebrow,
  MaskedReveal,
  ParallaxOutlineWord,
  VerticalEdgeLabel,
} from '../components/MotionPrimitives';
import { FinalCta } from '../components/FinalCta';

const TIMELINE_EVENTS = [
  {
    year: '1987',
    title: 'Debutto — Busto Arsizio',
    description: 'Primo atelier fondato su ascolto e consulenza su misura.',
  },
  {
    year: 'Habia',
    title: 'Habia Accademia — Trainer & Assessor',
    description: 'Docenze accreditate in Italia e all’estero.',
  },
  {
    year: 'Palchi',
    title: 'Sanremo, X-Factor & Venezia',
    description: 'Dirette televisive e World Wide Hair Tour a Venezia.',
  },
  {
    year: '2000',
    title: 'Gallarate — Vis à Vis & Total Look (2013)',
    description: 'Il primo Concept Total Look italiano: "il piacere di piacersi".',
  },
  {
    year: '2002',
    title: 'Londra — 1° Premio Global Hair Design',
    description: 'Primo premio per l’Italia al Salone Internazionale di Londra.',
  },
  {
    year: '2014',
    title: 'Roma, Parigi & Uzbekistan — Avant Garde',
    description:
      'Italian Hairdressing Award (Villa Miani), Intercoiffure Parigi e masterclass con Carlo Baj.',
  },
];

const THREE_PILLARS = [
  {
    num: '01',
    title: 'La Bellezza Parte da Dentro',
    subtitle: 'Ascolto',
    text: 'Stile di vita e desideri prima delle forbici.',
    image: MEDIA.chiSono.ascoltoConsulenza,
    alt: 'Consulenza iniziale e ascolto della cliente nel salone Nicole Vinti',
  },
  {
    num: '02',
    title: 'Geometrie Auree & Volumi',
    subtitle: 'Fisionomia',
    text: 'Lineamenti, proporzioni, iride e incarnato per taglio e sfumature.',
    image: MEDIA.chiSono.analisiFisionomica,
    alt: 'Analisi fisionomica e studio delle proporzioni di taglio e colore',
  },
  {
    num: '03',
    title: 'Alchimia e Rispetto della Fibra',
    subtitle: 'Rigore tecnico',
    text: 'Protocolli mirati con Olaplex, collagene e cheratina.',
    image: MEDIA.chiSono.risultati,
    alt: 'Risultato di taglio sartoriale e fibra capillare luminosa Nicole Vinti',
  },
];

const METODO_FASI = [
  {
    num: '01',
    title: 'Accoglienza Sensoriale',
    detail: 'Luci calde, acustica ovattata e tempo dedicato senza frenesia.',
  },
  {
    num: '02',
    title: 'Analisi Morfologica & Armocromatica',
    detail: 'Ovale, postura, incarnato, iride e caduta naturale dei capelli.',
  },
  {
    num: '03',
    title: 'Progettazione Sartoriale',
    detail: 'Taglio, volumi, effetti luce e rituali Hair SPA su misura.',
  },
  {
    num: '04',
    title: 'Esecuzione Tecnica',
    detail: 'Scolpitura a forbice, schiariture calibrate e protezione della fibra.',
  },
  {
    num: '05',
    title: 'Mantenimento a Casa',
    detail: 'Gestione semplice di forma, lucentezza e piega quotidiana.',
  },
];

const PALMARES_FULL = [
  {
    place: 'ROMA · VILLA MIANI',
    title: 'Italian Hairdressing Award',
    description: 'Premio Avant-Garde per ricerca stilistica e tecnica sartoriale.',
  },
  {
    place: 'LONDRA',
    title: '1° Classificato Global Hair Design',
    description: 'Primo premio per l’Italia al Salone Internazionale di Londra.',
  },
  {
    place: 'PARIGI',
    title: 'ICD Intercoiffure Mondial',
    description: 'Membro selezionato dell’eccellenza mondiale dell’haute coiffure.',
  },
  {
    place: 'MILANO & PARIGI',
    title: 'Runway Backstage Haute Couture',
    description: 'Balmain (2014), Philipp Plein, Costume National, Mangano e Anton Giulio Grande.',
  },
  {
    place: 'ITALIA',
    title: 'Festival di Sanremo',
    description: 'Stylist per cantanti e celebrities tra prove, red carpet e dirette.',
  },
  {
    place: 'SKY ITALIA',
    title: 'X-Factor & Talent Show',
    description: 'Live show makeover e styling televisivo dal vivo.',
  },
];

export function ChiSonoPage() {
  const route = NAV_ROUTES[1];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/chi-sono',
  });

  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.75'],
  });
  const [activePhase, setActivePhase] = useState(0);

  return (
    <>
      {/* 1. HERO EDITORIALE */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden">
        <VerticalEdgeLabel text="NICOLE VINTI • DAL 1987" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="ATELIER" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <EditorialEyebrow>NICOLE VINTI • BIOGRAFIA & CONSULENZA D’IMMAGINE</EditorialEyebrow>
              <MaskedReveal>
                <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                  Nicole Vinti: Hair Stylist e Consulente d’Immagine
                </h1>
              </MaskedReveal>
              <p className="text-base sm:text-lg leading-relaxed text-[#46382B] max-w-2xl">
                Oltre 35 anni di passione sartoriale, dagli esordi in Lombardia ai backstage
                dell’alta moda tra Milano e Parigi, fino al concept store di Gallarate.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#B08A4F]/30 max-w-lg">
                <div>
                  <p className="font-editorial text-4xl text-[#1C130C]">
                    <AnimatedCounter to={35} suffix="+" />
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Anni di passione
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-4xl text-[#1C130C]">
                    <AnimatedCounter to={1987} />
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Primo salone
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-4xl text-[#1C130C]">
                    <AnimatedCounter to={2016} />
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4B3B]">
                    Total Emotion
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ClipRevealImage
                src={MEDIA.nicolePortrait}
                alt="Ritratto di Nicole Vinti, Hair Stylist e Consulente d’Immagine"
                aspectClassName="aspect-[3/4]"
                revealStyle="center-split"
                parallax
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STORIA IN PRIMA PERSONA & SCHEDA ESSENZIALE */}
      <section className="py-16 sm:py-20 bg-[#FDFBF7] border-y border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <EditorialEyebrow>IN PRIMA PERSONA</EditorialEyebrow>
              <h2 className="font-editorial italic text-3xl sm:text-5xl leading-tight text-[#1C130C]">
                “I capelli non sono un dettaglio esterno: sono l’estensione naturale di chi sei.”
              </h2>
              <p className="text-base leading-relaxed text-[#46382B] max-w-2xl">
                Dal primo salone nel 1987 a Busto Arsizio a un metodo che unisce geometria del
                taglio, studio dei lineamenti e alchimia cosmetica.
              </p>
            </div>

            <div className="lg:col-span-5 border border-[#B08A4F]/40 bg-[#F3ECDF] p-6 sm:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B08A4F] text-[#8F6C35]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8F6C35]">
                    Ruolo
                  </p>
                  <p className="font-editorial text-2xl text-[#1C130C]">
                    Fondatrice, Hairstylist & Consulente d’Immagine
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#B08A4F]/25" />
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B08A4F] text-[#8F6C35]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8F6C35]">
                    Filosofia
                  </p>
                  <p className="text-sm text-[#46382B]">
                    Ogni volto racchiude un equilibrio unico da ascoltare e rivelare.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TIMELINE CON LINEA ORO ANIMATA */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-16">
            <EditorialEyebrow>PERCORSO & TAPPE</EditorialEyebrow>
            <MaskedReveal className="mt-4">
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C130C]">
                Dalla Formazione alle Passerelle di Milano e Parigi
              </h2>
            </MaskedReveal>
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-14">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-[#B08A4F]/25"
            />
            {/* Scroll-drawn gold line */}
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? undefined : { scaleY: timelineProgress }}
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-[#B08A4F]"
            />

            <div className="space-y-12">
              {TIMELINE_EVENTS.map((ev, idx) => (
                <motion.div
                  key={ev.title}
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.04 }}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline pb-10 border-b border-[#B08A4F]/20 last:border-b-0"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[45px] top-3 h-3 w-3 rounded-full border-2 border-[#B08A4F] bg-[#F6F1E7]"
                  />

                  <div className="md:col-span-3">
                    <span className="font-editorial italic text-5xl sm:text-6xl text-[#B08A4F] leading-none">
                      {ev.year}
                    </span>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-[0.14em] text-[#1C130C]">
                      {ev.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#46382B] max-w-2xl">
                      {ev.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COLLABORAZIONI D'ALTA MODA + LOGHI REALI */}
      <section className="py-16 sm:py-24 bg-[#1C130C] text-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <EditorialEyebrow light>BACKSTAGE MILANO & PARIGI</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#FDFBF7]">
                Collaborazioni d’Alta Moda
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCCDB4]">
                Dalle passerelle di Milano e Parigi al lavoro nel backstage per Balmain (Primavera
                2014), Philipp Plein, Costume National, Mangano e Anton Giulio Grande, portando in
                salone la precisione delle sfilate couture.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              {MEDIA.chiSono.logos.map((logo, idx) => (
                <motion.div
                  key={logo.name}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="flex h-24 items-center justify-center border border-[#B08A4F]/30 bg-[#FDFBF7] px-5 py-4"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    className="max-h-10 w-auto object-contain grayscale contrast-125"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TOTAL EMOTION 2016 */}
      <section className="py-20 bg-[#F3ECDF] border-b border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <EditorialCollage
                primarySrc={MEDIA.hairSpa}
                primaryAlt="Salone multisensoriale Total Emotion 2016 a Gallarate progettato da Barbara Rigolio"
                secondarySrc={MEDIA.copertina}
                secondaryAlt="Consulenza e lavoro artigianale di Nicole Vinti in salone"
                secondaryVideoSrc={MEDIA.videos.nicoleConsulenza}
                label="ARCHITETTURA BARBARA RIGOLIO • 2016"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <EditorialEyebrow>TOTAL EMOTION 2016</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Il Salone Multisensoriale a Gallarate
              </h2>
              <p className="text-base leading-relaxed text-[#46382B]">
                Progettato dall’architetto Barbara Rigolio, il salone Total Emotion nasce nel 2016
                come spazio di rigenerazione: geometrie pulite, luci calde, acustica ovattata,
                zone privacy dedicate, cromoterapia e aromaterapia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRE PILASTRI CON FOTO REALI */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-14">
            <EditorialEyebrow>I TRE PILASTRI</EditorialEyebrow>
            <MaskedReveal className="mt-4">
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Ascolto, Geometria e Rispetto della Materia
              </h2>
            </MaskedReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {THREE_PILLARS.map((pillar, idx) => {
              const styles = ['wipe-right', 'curtain-up', 'wipe-left'] as const;
              return (
                <article
                  key={pillar.num}
                  className="border border-[#B08A4F]/30 bg-[#FDFBF7] flex flex-col"
                >
                  <ClipRevealImage
                    src={pillar.image}
                    alt={pillar.alt}
                    aspectClassName="aspect-[4/3]"
                    revealStyle={styles[idx % styles.length]}
                    parallax
                    delay={idx * 0.08}
                    bwToColor
                  />
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between">
                      <span className="font-editorial text-4xl text-[#B08A4F]">{pillar.num}</span>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#8F6C35]">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-3 font-editorial text-2xl sm:text-3xl text-[#1C130C]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#46382B]">{pillar.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. IL METODO VINTI (SELETTORE CINETICO IN 5 FASI) */}
      <section className="py-20 sm:py-24 bg-[#E9DFCE] border-y border-[#B08A4F]/30">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <EditorialEyebrow>IL METODO VINTI</EditorialEyebrow>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Il Percorso in 5 Fasi
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {METODO_FASI.map((fase, idx) => {
                const active = activePhase === idx;
                return (
                  <button
                    key={fase.num}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'text-[#F6F1E7]'
                        : 'border border-[#B08A4F]/45 bg-[#FDFBF7] text-[#1C130C] hover:border-[#1C130C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="metodo-vinti-pill"
                        transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[#1C130C]"
                      />
                    )}
                    <span className="relative z-10">
                      {fase.num} · {fase.title.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border border-[#B08A4F]/45 bg-[#FDFBF7] p-8 sm:p-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={METODO_FASI[activePhase].num}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
              >
                <span className="lg:col-span-2 font-editorial italic text-6xl sm:text-7xl text-[#B08A4F] leading-none">
                  {METODO_FASI[activePhase].num}
                </span>
                <div className="lg:col-span-10 space-y-3">
                  <h3 className="font-editorial text-3xl sm:text-5xl text-[#1C130C]">
                    {METODO_FASI[activePhase].title}
                  </h3>
                  <p className="text-base sm:text-lg text-[#46382B] max-w-2xl">
                    {METODO_FASI[activePhase].detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex gap-1.5">
              {METODO_FASI.map((f, i) => (
                <button
                  key={f.num}
                  type="button"
                  aria-label={`Vai alla fase ${f.num}: ${f.title}`}
                  onClick={() => setActivePhase(i)}
                  className={`h-1.5 flex-1 transition-colors ${
                    i <= activePhase ? 'bg-[#B08A4F]' : 'bg-[#E9DFCE]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PALMARÈS COMPLETO */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <EditorialEyebrow>RICONOSCIMENTI</EditorialEyebrow>
            <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
              Palmarès Completo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PALMARES_FULL.map((card, idx) => (
              <article
                key={card.title}
                className="border border-[#B08A4F]/35 bg-[#FDFBF7] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                    <span>{card.place}</span>
                    <span className="font-editorial text-lg text-[#B08A4F]">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl sm:text-3xl text-[#1C130C]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#46382B]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title="Prenota la tua consulenza con Nicole."
        description="Porta la tua immagine al suo equilibrio naturale nel concept store di Gallarate."
      />
    </>
  );
}

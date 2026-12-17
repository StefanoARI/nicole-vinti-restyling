import { useState } from 'react';
import { ArrowUpRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { MEDIA, mediaUrl } from '../data/media';
import { WEDDING_FAQS } from '../data/faqs';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { usePageTransition } from '../context/usePageTransition';
import { createFaqJsonLd, usePageSEO } from '../utils/seo';
import {
  ClipRevealImage,
  EditorialEyebrow,
  FaqAccordion,
  MagneticWrap,
  MaskedReveal,
  ParallaxOutlineWord,
  VerticalEdgeLabel,
  VideoReelPanel,
} from '../components/MotionPrimitives';
import { FinalCta } from '../components/FinalCta';

const BRIDAL_JOURNEY = [
  {
    step: '01',
    title: 'Analisi del Viso',
    description:
      'Studio attento dei lineamenti, del taglio dell’abito, della scollatura, della silhouette e del posizionamento del velo.',
  },
  {
    step: '02',
    title: 'Prove Sposa',
    description:
      'Prova dedicata di acconciatura e trucco in salone per verificare insieme tenuta, resa fotografica e comodità.',
  },
  {
    step: '03',
    title: 'Cura dei Capelli',
    description:
      'Trattamenti preparatori nei mesi che precedono le nozze: pulizia cute, cheratina e idratazione profonda della fibra.',
  },
  {
    step: '04',
    title: 'Il Giorno delle Nozze',
    description:
      'Assistenza dedicata a domicilio in location oppure nei saloni di Gallarate e Busto Arsizio per vivere la mattina del sì in serenità.',
  },
];

const THREE_BRIDAL_STEPS = [
  {
    num: '01',
    title: 'Analisi di Abito, Scollatura e Viso',
    text: 'Ogni dettaglio della pettinatura nasce in dialogo con la linea dell’abito e i punti luce del volto.',
  },
  {
    num: '02',
    title: 'Prove Acconciatura e Accessori (velo, fermagli)',
    text: 'Testiamo fissaggio, equilibrio dei volumi e inserimento di velo o fermagli gioiello in ogni angolazione.',
  },
  {
    num: '03',
    title: 'Serenità la Mattina del Sì',
    text: 'Tempi calibrati, tenuta duratura e presenza attenta fino agli ultimi ritocchi prima dell’uscita.',
  },
];

const BRIDAL_SERVICES = [
  {
    name: 'Acconciatura Sposa',
    price: 'Su preventivo',
    duration: 'Consulenza & prove dedicate',
    description:
      'Stile personalizzato sui lineamenti e sull’abito, prove incluse e tenuta fino a fine festa.',
  },
  {
    name: 'Trucco Sposa / Maquillage',
    price: 'da €50',
    duration: '60 minuti',
    description:
      'Palette personalizzata su incarnato, abito e orario della cerimonia, ad alta tenuta. Disponibile anche per invitate e testimoni.',
  },
  {
    name: 'Acconciatura Cerimonia',
    price: 'da €50',
    duration: '60 minuti',
    description:
      'Raccolti sartoriali, intrecci, semiraccolti e onde morbide per testimoni, damigelle e invitate.',
  },
  {
    name: 'Trattamento Clodè Anti-crespo',
    price: 'da €180',
    duration: 'circa 3 ore',
    description:
      'Disciplina la chioma senza alterarne struttura e movimento naturale, proteggendola anche dall’umidità.',
  },
  {
    name: 'Trattamento Lisciante Clode',
    price: 'Su preventivo',
    duration: 'circa 3 ore',
    description:
      'Effetto liscio naturale e setoso che dimezza i tempi di piega quotidiana, ideale anche in vista del viaggio di nozze.',
  },
];

export function MatrimoniPage() {
  const route = NAV_ROUTES[3];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/matrimoni',
    jsonLd: createFaqJsonLd(WEDDING_FAQS),
  });

  const { navigateTo } = usePageTransition();
  const [weddingDate, setWeddingDate] = useState('');

  const handleDateInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const notes = weddingDate
      ? `Richiesta verifica disponibilità Sposa per la data: ${weddingDate}`
      : 'Richiesta verifica disponibilità e consulenza percorso Sposa';

    navigateTo('/contatti', {
      state: {
        preselectedService: 'Acconciatura Sposa',
        prefilledNotes: notes,
      },
    });
  };

  return (
    <>
      {/* 1. HERO SPOSA */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden">
        <VerticalEdgeLabel text="HAUTE COIFFURE MARIAGE" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="SPOSA" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialEyebrow>PARRUCCHIERA SPOSA GALLARATE • AWARD</EditorialEyebrow>
              <MaskedReveal>
                <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                  Sposa a Gallarate / Milano
                </h1>
              </MaskedReveal>
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#8F6C35]">
                Acconciature matrimonio su misura per il tuo giorno.
              </p>
              <p className="text-base leading-relaxed text-[#46382B] max-w-xl">
                Ogni acconciatura sposa è studiata con attenzione sui lineamenti del volto e sulle
                linee dell’abito, unendo sensibilità estetica e tecnica sartoriale premiata
                all’Italian Hairdressing Award Avant-Garde.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <MagneticWrap>
                  <a
                    href="#verifica-data"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                  >
                    <span>Verifica la data</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </MagneticWrap>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                >
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClipRevealImage
                src={MEDIA.brides[0].src}
                alt={MEDIA.brides[0].alt}
                aspectClassName="aspect-[4/5]"
                revealStyle="wipe-left"
                parallax
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. IL PERCORSO SPOSA IN SALONE (4 PASSAGGI + REEL 00:45) */}
      <section className="py-20 sm:py-28 bg-[#FDFBF7] border-y border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <EditorialEyebrow>IL PERCORSO SPOSA IN SALONE</EditorialEyebrow>
                <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                  Quattro tappe dedicate, dalla prima analisi al sì
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {BRIDAL_JOURNEY.map((item) => (
                  <article
                    key={item.step}
                    className="border border-[#B08A4F]/35 bg-[#F6F1E7] p-6 space-y-2.5"
                  >
                    <span className="font-editorial text-3xl text-[#B08A4F]">{item.step}</span>
                    <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#1C130C]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#46382B]">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <VideoReelPanel
                posterSrc={MEDIA.brides[1].src}
                posterAlt={MEDIA.brides[1].alt}
                durationLabel="00:45 min"
                badgeLabel="BRIDAL REEL"
                youtubeId={MEDIA.reels.percorsoSposa}
                caption="L’arte dell’acconciatura sposa: prove, velo e luce con Nicole Vinti"
                credit="@nicole_vinti_bridalhairstylist • Gallarate & Milano"
                aspectClassName="aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRE STEP NUMERATI + GALLERY SPOSA */}
      <section className="py-20 bg-[#F3ECDF] border-b border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_BRIDAL_STEPS.map((st) => (
              <div key={st.num} className="border-t-2 border-[#B08A4F] pt-5">
                <span className="font-editorial text-4xl text-[#B08A4F]">{st.num}</span>
                <h3 className="mt-2 font-editorial text-2xl text-[#1C130C]">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46382B]">{st.text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <VideoReelPanel
                posterSrc={MEDIA.brides[2].src}
                posterAlt={MEDIA.brides[2].alt}
                durationLabel="HAUTE COUTURE"
                badgeLabel="ATELIER SPOSA"
                videoSrc={MEDIA.videos.sposaHauteCouture}
                caption="Parrucchiera Sposa & Haute Couture: dettagli dal backstage bridal"
                credit="@nicole_vinti_bridalhairstylist • Gallarate"
                aspectClassName="aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-5">
              {[
                {
                  src: mediaUrl('Galleria01.jpg'),
                  alt: 'Acconciatura sposa con chignon morbido e ciocche sul viso',
                  style: 'wipe-right' as const,
                },
                {
                  src: mediaUrl('Galleria02.jpg'),
                  alt: 'Raccolto cerimonia con intreccio sartoriale',
                  style: 'curtain-up' as const,
                },
                {
                  src: mediaUrl('Galleria07.jpg'),
                  alt: 'Raccolto sposa classico rivisitato in chiave contemporanea',
                  style: 'curtain-down' as const,
                },
                {
                  src: mediaUrl('Galleria10.jpg'),
                  alt: 'Acconciatura sposa con onde vintage glamour a lunga tenuta',
                  style: 'wipe-left' as const,
                },
              ].map((b, i) => (
                <div key={b.src} className={i % 2 === 1 ? 'sm:mt-6' : ''}>
                  <ClipRevealImage
                    src={b.src}
                    alt={b.alt}
                    aspectClassName="aspect-[3/4]"
                    revealStyle={b.style}
                    parallax
                    delay={i * 0.08}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVIZI SPOSA CON PREZZI REALI */}
      <section className="py-20 sm:py-28 bg-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <EditorialEyebrow>LISTINO DEDICATO</EditorialEyebrow>
            <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
              Servizi Sposa & Cerimonia
            </h2>
          </div>

          <div className="divide-y divide-[#B08A4F]/30 border-y border-[#B08A4F]/30 bg-[#FDFBF7]">
            {BRIDAL_SERVICES.map((srv) => (
              <div
                key={srv.name}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 px-5 sm:px-8 py-6 items-center"
              >
                <div className="md:col-span-7">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C130C]">{srv.name}</h3>
                  <p className="mt-1 text-sm text-[#46382B]">{srv.description}</p>
                </div>
                <div className="md:col-span-5 flex md:flex-col items-baseline md:items-end justify-between gap-1 md:text-right">
                  <span className="font-editorial text-2xl sm:text-3xl text-[#1C130C]">
                    {srv.price}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#5C4B3B]">
                    <Clock className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                    <span>{srv.duration}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VERIFICA DATA & CONSULENZA + CITAZIONE NICOLE */}
      <section id="verifica-data" className="py-20 bg-[#1C130C] text-[#F6F1E7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialEyebrow light>VERIFICA DATA & CONSULENZA</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#FDFBF7]">
                Un numero limitato di matrimoni per stagione
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#DCCDB4]">
                Per garantire presenza personale, calma e massima attenzione in ogni fase,
                seguiamo un numero limitato di spose ogni stagione. Consigliamo di verificare la
                disponibilità con <strong>6–12 mesi di anticipo</strong>: riceverai un riscontro
                entro 24 ore lavorative dalla nostra sede di {SITE_INFO.address}.
              </p>

              <blockquote className="border-l-2 border-[#B08A4F] pl-5 py-1">
                <p className="font-editorial italic text-2xl text-[#FDFBF7]">
                  “Nel giorno del tuo matrimonio non devi trasformarti in qualcun altro: devi
                  riconoscerti allo specchio e sentirti davvero te stessa, con naturalezza e luce.”
                </p>
                <footer className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#C8A56C]">
                  — Nicole Vinti
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleDateInquiry}
                className="border border-[#B08A4F]/40 bg-[#FDFBF7] text-[#1C130C] p-7 sm:p-9 space-y-5"
              >
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                  <Sparkles className="h-4 w-4 text-[#B08A4F]" aria-hidden="true" />
                  <span>Verifica disponibilità per la tua data</span>
                </div>

                <div>
                  <label
                    htmlFor="wedding-date-input"
                    className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5C4B3B] mb-2"
                  >
                    Data indicativa del matrimonio
                  </label>
                  <div className="relative">
                    <Calendar
                      className="h-4 w-4 text-[#B08A4F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="wedding-date-input"
                      type="date"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      className="w-full border border-[#B08A4F]/45 bg-[#F6F1E7] pl-11 pr-4 py-3.5 text-sm text-[#1C130C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1C130C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                >
                  <span>Prosegui alla richiesta consulenza</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SPOSA */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7] border-t border-[#B08A4F]/25">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <EditorialEyebrow>FAQ SPOSA</EditorialEyebrow>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Domande sul Percorso Matrimonio
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={WEDDING_FAQS} idPrefix="sposa-faq" />
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        eyebrow="PRIVÉ SPOSA • GALLARATE & MILANO"
        title="Raccontaci il tuo abito e la tua data."
        description="Fissa un primo colloquio in sede in Via E. Ferrario 24 a Gallarate o richiedi una verifica di disponibilità."
      />
    </>
  );
}

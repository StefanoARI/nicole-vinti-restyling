import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { usePageSEO } from '../utils/seo';
import {
  EditorialEyebrow,
  MagneticWrap,
  MaskedReveal,
  ParallaxOutlineWord,
  TransitionLink,
  VerticalEdgeLabel,
} from '../components/MotionPrimitives';

interface ContactLocationState {
  preselectedService?: string;
  prefilledNotes?: string;
}

const EXTRA_SERVICE_OPTIONS = [
  'Consulenza d’Immagine',
  'Consulenza Boutique NV Collection',
  'Corsi / Formazione',
  'Altro / Informazioni generali',
];

export function ContattiPage() {
  const route = NAV_ROUTES[6];
  usePageSEO({
    title: route.seoTitle,
    description: route.seoDescription,
    canonicalPath: '/contatti',
  });

  const location = useLocation();
  const navState = (location.state as ContactLocationState | null) ?? null;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(() => navState?.preselectedService ?? '');
  const [notes, setNotes] = useState(() => navState?.prefilledNotes ?? '');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = [
    ...SERVICES.map((s) => s.name),
    ...EXTRA_SERVICE_OPTIONS,
  ];

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Inserisci il tuo nome e cognome.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 6) {
      nextErrors.phone = 'Inserisci un recapito telefonico valido.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Controlla il formato dell’indirizzo email.';
    }
    if (!privacyAccepted) {
      nextErrors.privacy = 'È necessario accettare i termini e la privacy policy per proseguire.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // TODO: Collegare qui l'endpoint reale del backend / CRM (es. WordPress REST / webhook / form handler)
    // per inviare effettivamente i dati raccolti: { fullName, phone, email, service, notes, privacyAccepted }.
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. HERO CONTATTI */}
      <section className="relative py-16 sm:py-24 bg-[#F6F1E7] overflow-hidden border-b border-[#B08A4F]/25">
        <VerticalEdgeLabel text="GALLARATE • VIA E. FERRARIO 24" side="left" />
        <div className="pointer-events-none absolute top-4 right-0 opacity-45">
          <ParallaxOutlineWord word="CONTATTI" direction="right" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-4xl space-y-5">
            <EditorialEyebrow>CONTATTI</EditorialEyebrow>
            <MaskedReveal>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
                Il Nostro Salone di Parrucchieri a Gallarate
              </h1>
            </MaskedReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[#46382B] max-w-2xl">
              Atelier facilmente raggiungibile da Milano e Varese per tagli sartoriali donna,
              balayage, extension, rituali Hair SPA, percorso sposa e consulenza d’immagine.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SALON CARD + FORM RICHIEDI INFORMAZIONI */}
      <section className="py-16 sm:py-24 bg-[#FDFBF7]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Salon Info Card */}
            <aside className="lg:col-span-5 space-y-8 border border-[#B08A4F]/40 bg-[#F3ECDF] p-7 sm:p-10">
              <div className="space-y-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8F6C35]">
                  Concept Store Gallarate
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C130C]">
                  Nicole Vinti Hairstylist & Concept
                </h2>
              </div>

              {/* Indirizzo */}
              <div className="space-y-2 border-t border-[#B08A4F]/25 pt-5">
                <p className="flex items-start gap-3 text-sm sm:text-base text-[#1C130C]">
                  <MapPin className="h-4 w-4 text-[#B08A4F] shrink-0 mt-1" aria-hidden="true" />
                  <span>{SITE_INFO.address}</span>
                </p>
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 pl-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F6C35] hover:text-[#1C130C] transition-colors"
                >
                  <span>Apri in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Telefono */}
              <div className="space-y-3 border-t border-[#B08A4F]/25 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#5C4B3B]">
                      Telefono diretto
                    </p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-editorial text-3xl text-[#1C130C] hover:text-[#8F6C35] transition-colors"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C130C] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chiama</span>
                  </a>
                </div>
              </div>

              {/* Orari */}
              <div className="space-y-3 border-t border-[#B08A4F]/25 pt-5">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                  <Clock className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                  <span>Orari di apertura</span>
                </div>
                <dl className="space-y-2 text-sm">
                  {SITE_INFO.hours.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-baseline justify-between border-b border-[#B08A4F]/15 pb-1.5 last:border-b-0"
                    >
                      <dt className="text-[#5C4B3B]">{row.day}</dt>
                      <dd className="font-medium text-[#1C130C] tabular-nums">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Instagram */}
              <div className="space-y-3 border-t border-[#B08A4F]/25 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                  Profili Instagram Ufficiali
                </p>
                <div className="flex flex-col gap-2.5">
                  {SITE_INFO.socials.map((s) => (
                    <a
                      key={s.handle}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between border border-[#B08A4F]/30 bg-[#FDFBF7] px-4 py-2.5 text-xs text-[#1C130C] hover:border-[#1C130C] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <Camera className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                        <span>{s.handle}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#76624E]">
                        {s.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right: Request Form */}
            <div className="lg:col-span-7 border border-[#B08A4F]/35 bg-[#F6F1E7] p-7 sm:p-10 lg:p-12">
              <EditorialEyebrow>MODULO DI RICHIESTA</EditorialEyebrow>
              <h2 className="mt-4 font-editorial text-4xl sm:text-5xl text-[#1C130C]">
                Richiedi Informazioni
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#46382B] max-w-xl">
                Scrivici per informazioni su servizi, corsi, prenotazioni o consulenze dedicate.
              </p>

              {submitted ? (
                <div className="mt-8 border border-[#B08A4F] bg-[#FDFBF7] p-8 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-6 w-6 text-[#8F6C35] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-editorial text-3xl text-[#1C130C]">
                        Richiesta pronta per l’invio in salone
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#46382B]">
                        Grazie {fullName}. I dati della tua richiesta sono stati validati sul
                        dispositivo. In questa anteprima statica il modulo non è ancora collegato a
                        un server di posta: per conferma immediata dell’appuntamento ti invitiamo a
                        chiamarci al{' '}
                        <a href={SITE_INFO.phoneHref} className="underline font-semibold">
                          {SITE_INFO.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#B08A4F]/25 pt-4 text-xs text-[#5C4B3B] space-y-1">
                    <p>
                      <strong>Recapito:</strong> {phone}
                      {email ? ` · ${email}` : ''}
                    </p>
                    {service && (
                      <p>
                        <strong>Servizio:</strong> {service}
                      </p>
                    )}
                    {notes && (
                      <p className="whitespace-pre-line">
                        <strong>Note:</strong> {notes}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
                  >
                    Modifica richiesta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Nome & Cognome */}
                    <div>
                      <label
                        htmlFor="contact-fullname"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C4B3B] mb-2"
                      >
                        Nome & Cognome *
                      </label>
                      <input
                        id="contact-fullname"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Es. Giulia Rossi"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full border border-[#B08A4F]/45 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#1C130C] placeholder:text-[#9A8874]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#8C2D19]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Telefono */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C4B3B] mb-2"
                      >
                        Recapito Telefono *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Es. +39 333 000 0000"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full border border-[#B08A4F]/45 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#1C130C] placeholder:text-[#9A8874]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#8C2D19]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C4B3B] mb-2"
                      >
                        Indirizzo Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@esempio.it"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full border border-[#B08A4F]/45 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#1C130C] placeholder:text-[#9A8874]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-[#8C2D19]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Servizio di interesse */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C4B3B] mb-2"
                      >
                        Servizio di interesse
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full border border-[#B08A4F]/45 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#1C130C]"
                      >
                        <option value="">Seleziona un servizio...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Note */}
                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5C4B3B] mb-2"
                    >
                      Note Particolari o Desideri Specifici
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={5}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Indica preferenze di giorno/orario, esigenze particolari o dettagli sul servizio..."
                      className="w-full border border-[#B08A4F]/45 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#1C130C] placeholder:text-[#9A8874]"
                    />
                  </div>

                  {/* Privacy checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#1C130C]"
                      />
                      <span className="text-xs leading-relaxed text-[#46382B]">
                        Accetto i termini e condizioni e la{' '}
                        <TransitionLink
                          to="/privacy-policy"
                          className="underline font-semibold text-[#1C130C]"
                        >
                          privacy policy
                        </TransitionLink>{' '}
                        ai sensi del Regolamento (UE) 2016/679. *
                      </span>
                    </label>
                    {errors.privacy && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#8C2D19]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.privacy}</span>
                      </p>
                    )}
                  </div>

                  <MagneticWrap>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#1C130C] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Invia Richiesta</span>
                    </button>
                  </MagneticWrap>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

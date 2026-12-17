import { SITE_INFO } from '../data/site';
import { usePageSEO } from '../utils/seo';
import { EditorialEyebrow, TransitionLink } from '../components/MotionPrimitives';

export function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy - Nicole Vinti',
    description: 'Informativa sul trattamento dei dati personali per il sito Nicole Vinti — Vinkap S.r.l.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <section className="py-16 sm:py-24 bg-[#F6F1E7]">
      <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-8">
        <div>
          <EditorialEyebrow>INFORMATIVA LEGALE</EditorialEyebrow>
          <h1 className="mt-4 font-editorial text-4xl sm:text-6xl text-[#1C130C]">
            Privacy Policy
          </h1>
        </div>

        <div className="border border-[#B08A4F]/35 bg-[#FDFBF7] p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#46382B]">
          <div>
            <h2 className="font-editorial text-2xl text-[#1C130C]">Titolare del Trattamento</h2>
            <p className="mt-2">
              {SITE_INFO.legal.company} — {SITE_INFO.legal.address} — REA: {SITE_INFO.legal.rea} —
              PEC: {SITE_INFO.legal.pec} — Capitale Sociale: {SITE_INFO.legal.capital}. Telefono:{' '}
              <a href={SITE_INFO.phoneHref} className="underline">
                {SITE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl text-[#1C130C]">
              Finalità e Base Giuridica del Trattamento
            </h2>
            <p className="mt-2">
              I dati personali eventualmente conferiti tramite il modulo di contatto (nome, cognome,
              recapito telefonico, indirizzo email e preferenze sui servizi) sono trattati
              esclusivamente per rispondere alle richieste di informazioni, consulenza e
              prenotazione presso il salone di Gallarate, ai sensi dell’art. 6 par. 1 lett. b) e a)
              del Regolamento (UE) 2016/679 (GDPR).
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl text-[#1C130C]">
              Conservazione e Diritti dell’Interessato
            </h2>
            <p className="mt-2">
              I dati sono conservati per il tempo strettamente necessario alla gestione della
              richiesta. Gli interessati possono esercitare in qualsiasi momento i diritti di
              accesso, rettifica, cancellazione, limitazione e opposizione scrivendo alla PEC{' '}
              {SITE_INFO.legal.pec}.
            </p>
          </div>

          <div className="pt-4 border-t border-[#B08A4F]/25">
            <TransitionLink
              to="/contatti"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F6C35] underline"
            >
              Torna ai Contatti
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CookiePolicyPage() {
  usePageSEO({
    title: 'Cookie Policy - Nicole Vinti',
    description: 'Informativa sull’utilizzo dei cookie per il sito Nicole Vinti — Vinkap S.r.l.',
    canonicalPath: '/cookie-policy',
  });

  return (
    <section className="py-16 sm:py-24 bg-[#F6F1E7]">
      <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-8">
        <div>
          <EditorialEyebrow>INFORMATIVA COOKIE</EditorialEyebrow>
          <h1 className="mt-4 font-editorial text-4xl sm:text-6xl text-[#1C130C]">
            Cookie Policy
          </h1>
        </div>

        <div className="border border-[#B08A4F]/35 bg-[#FDFBF7] p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#46382B]">
          <div>
            <h2 className="font-editorial text-2xl text-[#1C130C]">Tipologia di Cookie Utilizzati</h2>
            <p className="mt-2">
              Questo sito utilizza esclusivamente archiviazione tecnica di sessione strettamente
              necessaria al funzionamento dell’interfaccia (es. memorizzazione della chiusura
              dell’introduzione iniziale durante la sessione di navigazione). Non sono attivi cookie
              di profilazione pubblicitaria di terze parti.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl text-[#1C130C]">Titolare e Contatti</h2>
            <p className="mt-2">
              {SITE_INFO.legal.company} — {SITE_INFO.legal.address} — PEC: {SITE_INFO.legal.pec}.
            </p>
          </div>

          <div className="pt-4 border-t border-[#B08A4F]/25">
            <TransitionLink
              to="/"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F6C35] underline"
            >
              Torna alla Home
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

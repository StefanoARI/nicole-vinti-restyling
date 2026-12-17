import { ArrowUpRight, Camera, MapPin, Phone } from 'lucide-react';
import { MEDIA } from '../data/media';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { TransitionLink } from './MotionPrimitives';

export function Footer() {
  return (
    <footer className="bg-[#1C130C] text-[#F6F1E7] pt-20 pb-24 md:pb-12 border-t border-[#B08A4F]/30">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Top editorial brand block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#B08A4F]/20">
          <div className="lg:col-span-4 space-y-5">
            <TransitionLink to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src={MEDIA.logoGoldSvg}
                alt="Logo Nicole Vinti oro"
                className="h-12 w-auto"
                loading="lazy"
              />
              <div>
                <p className="font-editorial text-2xl tracking-wide text-[#FDFBF7]">
                  {SITE_INFO.brandName}
                </p>
                <p className="text-[9px] uppercase tracking-[0.26em] text-[#C8A56C]">
                  {SITE_INFO.subtitle}
                </p>
              </div>
            </TransitionLink>
            <p className="text-sm leading-relaxed text-[#DCCDB4]/85 max-w-sm">
              Il piacere di piacersi. Oltre 35 anni di alta moda tra Milano e Parigi nel nostro
              concept store di Gallarate: taglio sartoriale donna, effetti luce, rituali Olaplex e
              Hair SPA.
            </p>
          </div>

          {/* Esplora */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8A56C] mb-4">
              Esplora
            </p>
            <ul className="space-y-2.5 text-sm text-[#DCCDB4]">
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <TransitionLink
                    to={route.path}
                    className="inline-flex items-center gap-1 hover:text-[#FDFBF7] transition-colors"
                  >
                    <span>{route.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Servizi Principali */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8A56C] mb-4">
              Servizi Principali
            </p>
            <ul className="space-y-2.5 text-sm text-[#DCCDB4]">
              <li>
                <TransitionLink to="/servizi" className="hover:text-[#FDFBF7] transition-colors">
                  Colore, Shatush & Balayage
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/servizi" className="hover:text-[#FDFBF7] transition-colors">
                  Rituali Hair SPA & Olaplex
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/servizi" className="hover:text-[#FDFBF7] transition-colors">
                  Taglio Sartoriale & Piega
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/servizi" className="hover:text-[#FDFBF7] transition-colors">
                  Extension & Microlinea
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/matrimoni" className="hover:text-[#FDFBF7] transition-colors">
                  Parrucchiera Sposa
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8A56C] mb-4">
              Social
            </p>
            <ul className="space-y-3 text-sm text-[#DCCDB4]">
              {SITE_INFO.socials.map((s) => (
                <li key={s.handle}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-start gap-2 hover:text-[#FDFBF7] transition-colors"
                  >
                    <Camera
                      className="h-4 w-4 mt-0.5 text-[#B08A4F] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-tight">
                      <span className="block text-xs font-medium text-[#FDFBF7] group-hover:text-[#C8A56C] transition-colors">
                        {s.handle}
                      </span>
                      <span className="block text-[11px] text-[#DCCDB4]/70">{s.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8A56C] mb-4">
              Contatti
            </p>
            <div className="space-y-3 text-sm text-[#DCCDB4]">
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 hover:text-[#FDFBF7] transition-colors"
              >
                <MapPin className="h-4 w-4 mt-0.5 text-[#B08A4F] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2 text-[#FDFBF7] hover:text-[#C8A56C] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#B08A4F] shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <div className="pt-1 text-xs leading-relaxed text-[#DCCDB4]/80">
                <p>Mar & Gio: 09:00–18:00</p>
                <p>Mer: 12:00–21:00 · Ven: 09:00–19:00</p>
                <p>Sab: 08:00–18:00 · Dom/Lun: Chiuso</p>
              </div>
              <TransitionLink
                to="/contatti"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#C8A56C] hover:text-[#FDFBF7] pt-1"
              >
                <span>Richiedi appuntamento</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </div>

        {/* Legal & Credits */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#DCCDB4]/75">
          <p>
            © {SITE_INFO.legal.company} - {SITE_INFO.legal.address} - REA: {SITE_INFO.legal.rea} -
            PEC: {SITE_INFO.legal.pec} - Capitale Sociale: {SITE_INFO.legal.capital}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <TransitionLink to="/privacy-policy" className="hover:text-[#FDFBF7] transition-colors">
              Privacy Policy
            </TransitionLink>
            <TransitionLink to="/cookie-policy" className="hover:text-[#FDFBF7] transition-colors">
              Cookie Policy
            </TransitionLink>
            <a
              href="https://www.arimediagroup.it/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FDFBF7] transition-colors"
            >
              Handcrafted from the 🤎 by ARI Media Group
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

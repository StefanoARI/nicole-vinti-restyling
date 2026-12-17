import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/site';
import {
  EditorialEyebrow,
  MagneticWrap,
  MaskedReveal,
  ParallaxOutlineWord,
  TransitionLink,
} from './MotionPrimitives';

export function FinalCta({
  eyebrow = 'CONCEPT STORE GALLARATE',
  title = 'Il tuo percorso inizia dall’ascolto.',
  description = 'Prenota una consulenza d’immagine, un rituale Hair SPA o una prova riservata nel nostro salone in Via E. Ferrario 24 a Gallarate.',
  primaryLabel = 'Prenota un appuntamento',
  primaryTo = '/contatti',
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#E9DFCE] py-20 sm:py-28 border-t border-[#B08A4F]/30">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-60">
        <ParallaxOutlineWord word="EMOTION" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="max-w-3xl">
          <EditorialEyebrow>{eyebrow}</EditorialEyebrow>
          <MaskedReveal className="mt-5">
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#1C130C]">
              {title}
            </h2>
          </MaskedReveal>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#46382B] max-w-xl">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticWrap>
              <TransitionLink
                to={primaryTo}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1C130C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </MagneticWrap>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#1C130C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chiama {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { MEDIA } from '../data/media';
import { NAV_ROUTES, SITE_INFO } from '../data/site';
import { TransitionLink, MagneticWrap } from './MotionPrimitives';

export function Header() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === location.pathname;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 36);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const primaryLinks = NAV_ROUTES.filter((r) => r.path !== '/contatti');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F6F1E7]/88 backdrop-blur-md border-b border-[#B08A4F]/25 py-2.5 shadow-[0_8px_30px_rgba(28,19,12,0.05)]'
            : 'bg-[#F6F1E7]/70 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8">
          {/* Logo */}
          <TransitionLink
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-2"
            aria-label="Nicole Vinti — Torna alla Home"
          >
            <img
              src={MEDIA.logoGoldSvg}
              alt="Logo Nicole Vinti"
              className={`transition-all duration-300 w-auto shrink-0 ${scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'}`}
            />
            <div className="hidden md:flex flex-col leading-none">
              <span className="font-editorial text-xl sm:text-2xl tracking-wide text-[#1C130C] group-hover:text-[#8F6C35] transition-colors">
                {SITE_INFO.brandName}
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.26em] text-[#8F6C35] mt-0.5">
                {SITE_INFO.subtitle}
              </span>
            </div>
          </TransitionLink>

          {/* Desktop Navigation */}
          <nav aria-label="Navigazione principale" className="hidden lg:flex items-center gap-7">
            {primaryLinks.map((route) => {
              const isActive = location.pathname === route.path;
              return (
                <TransitionLink
                  key={route.path}
                  to={route.path}
                  className={`relative py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive ? 'text-[#1C130C]' : 'text-[#5C4B3B] hover:text-[#1C130C]'
                  }`}
                >
                  {route.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B08A4F]"
                    />
                  )}
                </TransitionLink>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_INFO.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#5C4B3B] hover:text-[#1C130C] transition-colors mr-2"
              aria-label={`Chiama il salone al numero ${SITE_INFO.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <MagneticWrap className="inline-block">
              <TransitionLink
                to="/contatti"
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 sm:px-5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300 ${
                  location.pathname === '/contatti'
                    ? 'bg-[#1C130C] border-[#1C130C] text-[#F6F1E7]'
                    : 'border-[#1C130C] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7]'
                }`}
              >
                <span>Contatti</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TransitionLink>
            </MagneticWrap>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setOpenForPath(location.pathname)}
              aria-label="Apri menu di navigazione"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center gap-2 rounded-full border border-[#1C130C]/35 bg-[#FDFBF7] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C130C] shadow-xs hover:border-[#1C130C] transition-colors"
            >
              <Menu className="h-4 w-4 text-[#8F6C35]" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#1C130C] text-[#F6F1E7] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu mobile"
          >
            {/* Veiled background photo */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={MEDIA.nicolePortrait}
                alt=""
                className="h-full w-full object-cover opacity-15 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1C130C]/90 via-[#1C130C]/75 to-[#1C130C]" />
            </div>

            <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-[#B08A4F]/25">
              <div className="flex items-center gap-3">
                <img src={MEDIA.logoGoldSvg} alt="" className="h-9 w-auto" />
                <span className="hidden md:inline font-editorial text-xl tracking-wide text-[#F6F1E7]">
                  {SITE_INFO.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenForPath(null)}
                aria-label="Chiudi menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B08A4F]/50 text-[#F6F1E7] hover:bg-[#B08A4F]/20 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu mobile" className="relative z-10 flex flex-col gap-2 px-6 py-8">
              {NAV_ROUTES.map((route, index) => {
                const isActive = location.pathname === route.path;
                return (
                  <motion.div
                    key={route.path}
                    initial={prefersReduced ? false : { opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.35,
                      delay: prefersReduced ? 0 : index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TransitionLink
                      to={route.path}
                      onClick={() => setOpenForPath(null)}
                      className={`group flex items-baseline justify-between border-b border-[#B08A4F]/15 py-3 ${
                        isActive ? 'text-[#C8A56C]' : 'text-[#F6F1E7]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-editorial text-sm text-[#B08A4F]">
                          0{index + 1}
                        </span>
                        <span className="font-editorial italic text-4xl sm:text-5xl tracking-tight group-hover:translate-x-2 transition-transform">
                          {route.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#B08A4F]" aria-hidden="true" />
                    </TransitionLink>
                  </motion.div>
                );
              })}
            </nav>

            <div className="relative z-10 px-6 pb-8 pt-4 border-t border-[#B08A4F]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#DCCDB4]">
              <div>
                <p className="uppercase tracking-[0.2em] text-[#B08A4F] mb-1">Concept Store</p>
                <p>{SITE_INFO.address}</p>
                <a href={SITE_INFO.phoneHref} className="mt-1 inline-block text-[#F6F1E7] underline">
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                {SITE_INFO.socials.map((s) => (
                  <a
                    key={s.handle}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#B08A4F]/35 px-3 py-1.5 text-[11px] text-[#F6F1E7] hover:border-[#B08A4F]"
                  >
                    {s.handle}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Mobile Bottom Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden border-t border-[#B08A4F]/35 bg-[#1C130C]/95 backdrop-blur-md text-[#F6F1E7]">
        <a
          href={SITE_INFO.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] border-r border-[#B08A4F]/25 active:bg-[#B08A4F]/20"
        >
          <Phone className="h-3.5 w-3.5 text-[#C8A56C]" aria-hidden="true" />
          <span>Chiama</span>
        </a>
        <TransitionLink
          to="/contatti"
          className="flex flex-1 items-center justify-center gap-2 py-3.5 bg-[#B08A4F] text-[#1C130C] text-[11px] font-bold uppercase tracking-[0.2em] active:opacity-90"
        >
          <span>Prenota</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </TransitionLink>
      </div>
    </>
  );
}

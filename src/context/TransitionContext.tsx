import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, type NavigateOptions } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';
import { MEDIA } from '../data/media';
import { NAV_ROUTES } from '../data/site';
import { TransitionContext } from './usePageTransition';

function getRouteLabel(pathname: string): string {
  const cleanPath = pathname.split('?')[0].split('#')[0];
  const matched = NAV_ROUTES.find((r) => r.path === cleanPath);
  if (matched) return matched.title;
  if (cleanPath === '/privacy-policy') return 'Privacy Policy';
  if (cleanPath === '/cookie-policy') return 'Cookie Policy';
  return 'Nicole Vinti';
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const systemReducedMotion = useReducedMotion() ?? false;
  const lenisRef = useRef<Lenis | null>(null);

  const [curtainPhase, setCurtainPhase] = useState<'idle' | 'entering' | 'exiting'>('idle');
  const [targetLabel, setTargetLabel] = useState<string>('Nicole Vinti');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Initialize Lenis smooth scroll when reduced motion is not active
  useEffect(() => {
    if (systemReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [systemReducedMotion]);

  const scrollToTopImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Ensure browser Back/Forward always resets scroll to top cleanly
  useEffect(() => {
    if (curtainPhase === 'idle') {
      scrollToTopImmediate();
    }
  }, [location.pathname, curtainPhase, scrollToTopImmediate]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const navigateTo = useCallback(
    (to: string, options?: NavigateOptions) => {
      const currentFull = `${location.pathname}${location.search}`;
      if (to === currentFull || to === location.pathname && !to.includes('?')) {
        if (!options?.state) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: systemReducedMotion ? 'auto' : 'smooth' });
          }
          return;
        }
      }

      if (systemReducedMotion) {
        navigate(to, options);
        scrollToTopImmediate();
        return;
      }

      clearTimers();
      setTargetLabel(getRouteLabel(to));
      setCurtainPhase('entering');

      const t1 = window.setTimeout(() => {
        navigate(to, options);
        scrollToTopImmediate();
        setCurtainPhase('exiting');

        const t2 = window.setTimeout(() => {
          setCurtainPhase('idle');
        }, 420);
        timersRef.current.push(t2);
      }, 360);

      timersRef.current.push(t1);
    },
    [location.pathname, location.search, navigate, scrollToTopImmediate, systemReducedMotion]
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateTo,
        isTransitioning: curtainPhase !== 'idle',
        prefersReducedMotion: systemReducedMotion,
      }}
    >
      {children}

      {/* Cinematic Route Curtain */}
      <AnimatePresence>
        {curtainPhase !== 'idle' && !systemReducedMotion && (
          <motion.div
            key="page-curtain"
            aria-hidden="true"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={
              curtainPhase === 'entering'
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{
              duration: curtainPhase === 'entering' ? 0.34 : 0.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#F3ECDF] border-t-2 border-b-2 border-[#B08A4F] pointer-events-none select-none"
          >
            <div className="flex flex-col items-center gap-4 px-6 text-center">
              <motion.img
                src={MEDIA.logoGoldSvg}
                alt=""
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="h-12 w-auto"
              />
              <div className="h-px w-16 bg-[#B08A4F]/60" />
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.05 }}
                className="font-editorial italic text-3xl sm:text-4xl text-[#1C130C] tracking-wide"
              >
                {targetLabel}
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

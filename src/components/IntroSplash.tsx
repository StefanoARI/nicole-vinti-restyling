import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MEDIA } from '../data/media';

const SESSION_KEY = 'nv_intro_seen_v1';

export function IntroSplash() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const shouldRender = visible && !prefersReduced;

  useEffect(() => {
    if (!shouldRender) return;

    const timer = window.setTimeout(() => {
      dismiss();
    }, 1050);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [shouldRender]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          key="nv-intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1C130C] text-[#F6F1E7] cursor-pointer"
          role="dialog"
          aria-label="Introduzione Nicole Vinti"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            <img
              src={MEDIA.logoGoldSvg}
              alt="Monogramma Nicole Vinti"
              className="h-16 sm:h-20 w-auto"
            />
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, letterSpacing: '0.26em' }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-[11px] uppercase text-[#B08A4F] font-medium"
            >
              Gallarate · Milano · Parigi
            </motion.p>
          </motion.div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="mt-10 text-[10px] uppercase tracking-[0.25em] text-[#DCCDB4]/70 hover:text-[#B08A4F] transition-colors px-4 py-2"
          >
            Salta intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

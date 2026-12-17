import React, { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, type LinkProps } from 'react-router-dom';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Plus, Play } from 'lucide-react';
import { usePageTransition } from '../context/usePageTransition';
import type { FaqItem } from '../data/faqs';
import { SITE_INFO } from '../data/site';

/** Transition-aware internal link */
export function TransitionLink({ to, onClick, children, ...rest }: LinkProps) {
  const { navigateTo } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      (rest.target && rest.target !== '_self')
    ) {
      return;
    }
    if (typeof to === 'string') {
      e.preventDefault();
      navigateTo(to, { state: rest.state });
    }
  };

  return (
    <RouterLink to={to} onClick={handleClick} {...rest}>
      {children}
    </RouterLink>
  );
}

/** Eyebrow with subtle gold hairline */
export function EditorialEyebrow({
  children,
  light = false,
  className = '',
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="h-px w-7 bg-[#B08A4F] shrink-0" aria-hidden="true" />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.26em] ${
          light ? 'text-[#C8A56C]' : 'text-[#8F6C35]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

/** Masked line/block text reveal */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.15 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Clip-path reveal + internal zoom-out for editorial photography */
export function ClipRevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/5]',
  bwToColor = false,
  priority = false,
  delay = 0,
  caption,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  bwToColor?: boolean;
  priority?: boolean;
  delay?: number;
  caption?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <figure className={`group relative overflow-hidden bg-[#E9DFCE] ${className}`}>
      <motion.div
        initial={prefersReduced ? false : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.4 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full overflow-hidden ${aspectClassName}`}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          initial={prefersReduced ? false : { scale: 1.09 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full w-full object-cover ${
            bwToColor ? 'editorial-bw' : 'transition-transform duration-700 group-hover:scale-[1.03]'
          } ${imgClassName}`}
        />
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[#5C4B3B] font-editorial italic text-base">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Giant background outline word moving opposite to scroll */
export function ParallaxOutlineWord({
  word,
  darkSection = false,
  className = '',
  direction = 'left',
}: {
  word: string;
  darkSection?: boolean;
  className?: string;
  direction?: 'left' | 'right';
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const xRange = direction === 'left' ? ['6%', '-12%'] : ['-12%', '6%'];
  const x = useTransform(scrollYProgress, [0, 1], xRange);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden whitespace-nowrap ${className}`}
    >
      <motion.span
        style={prefersReduced ? undefined : { x }}
        className={`inline-block font-magazine font-extrabold uppercase tracking-[-0.04em] leading-none text-[20vw] sm:text-[15vw] ${
          darkSection ? 'text-outline-light' : 'text-outline-dark'
        }`}
      >
        {word}
      </motion.span>
    </div>
  );
}

/** Vertical edge editorial label */
export function VerticalEdgeLabel({
  text,
  side = 'left',
  light = false,
}: {
  text: string;
  side?: 'left' | 'right';
  light?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`hidden xl:flex items-center gap-3 pointer-events-none select-none absolute top-1/2 -translate-y-1/2 z-10 ${
        side === 'left' ? 'left-4' : 'right-4'
      }`}
    >
      <span
        className={`writing-vertical text-[10px] uppercase tracking-[0.32em] font-medium ${
          light ? 'text-[#DCCDB4]/55' : 'text-[#1C130C]/45'
        }`}
      >
        {text}
      </span>
    </div>
  );
}

/** Magnetic button wrapper for desktop fine-pointer devices */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [canHover] = useState<boolean>(() =>
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(pointer: fine)').matches)
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  if (prefersReduced || !canHover) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        x.set(relX * strength);
        y.set(relY * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Animated counter on viewport enter */
export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
  duration = 1200,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [value, setValue] = useState(prefersReduced ? to : 0);

  useEffect(() => {
    if (prefersReduced || !inView) return;

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, duration, prefersReduced]);

  const displayValue = prefersReduced ? to : value;

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

/** Infinite editorial serif marquee */
export function MarqueeBanner({ dark = false }: { dark?: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`border-y py-4 overflow-hidden select-none ${
        dark
          ? 'bg-[#1C130C] border-[#B08A4F]/30 text-[#F6F1E7]'
          : 'bg-[#F3ECDF] border-[#B08A4F]/35 text-[#1C130C]'
      }`}
    >
      {prefersReduced ? (
        <p className="px-6 text-center font-editorial italic text-xl sm:text-2xl tracking-wide">
          {SITE_INFO.marqueeText}
        </p>
      ) : (
        <div className="animate-marquee-track items-center">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="font-editorial italic text-2xl sm:text-3xl tracking-wide px-5 whitespace-nowrap"
            >
              {SITE_INFO.marqueeText}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Predisposed Reel/Video panel with real photographic poster & zero broken player */
export function VideoReelPanel({
  posterSrc,
  posterAlt,
  durationLabel,
  badgeLabel = 'REEL',
  caption,
  credit,
  videoSrc = '', // TODO: Collegare sorgente video MP4/WebM reale quando disponibile
  aspectClassName = 'aspect-[9/14] sm:aspect-[4/5]',
}: {
  posterSrc: string;
  posterAlt: string;
  durationLabel: string;
  badgeLabel?: string;
  caption: string;
  credit: string;
  videoSrc?: string;
  aspectClassName?: string;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border border-[#B08A4F]/35 bg-[#1C130C] text-[#F6F1E7] ${aspectClassName}`}
    >
      {videoSrc ? (
        <video
          src={videoSrc}
          poster={posterSrc}
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <motion.img
          src={posterSrc}
          alt={posterAlt}
          loading="lazy"
          style={prefersReduced ? undefined : { y: yImg, scale: 1.08 }}
          className="h-full w-full object-cover"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1C130C]/90 via-[#1C130C]/20 to-[#1C130C]/35"
      />

      {/* Top badges */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C130C]/75 backdrop-blur-sm border border-[#B08A4F]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F6F1E7]">
          <Play className="h-3 w-3 text-[#B08A4F] fill-[#B08A4F]" aria-hidden="true" />
          {badgeLabel}
        </span>
        <span className="rounded-full bg-[#F6F1E7]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C130C]">
          {durationLabel}
        </span>
      </div>

      {/* Bottom editorial caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
        <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-[#FDFBF7]">
          {caption}
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#DCCDB4]">{credit}</p>
      </div>
    </div>
  );
}

/** Accessible FAQ Accordion */
export function FaqAccordion({
  items,
  idPrefix = 'faq',
}: {
  items: FaqItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-[#B08A4F]/25 border-y border-[#B08A4F]/25">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const btnId = `${idPrefix}-btn-${idx}`;
        const panelId = `${idPrefix}-panel-${idx}`;

        return (
          <div key={item.question} className="py-1">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left group transition-colors"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-editorial text-lg text-[#B08A4F] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base sm:text-lg font-medium text-[#1C130C] group-hover:text-[#8F6C35] transition-colors">
                    {item.question}
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#B08A4F]/40 text-[#1C130C] group-hover:border-[#B08A4F] group-hover:bg-[#B08A4F]/10 transition-colors"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              initial={false}
              animate={{
                height: isOpen ? 'auto' : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                duration: prefersReduced ? 0 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <p className="pb-6 pl-9 pr-4 text-sm sm:text-base leading-relaxed text-[#46382B] max-w-3xl">
                {item.answer}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

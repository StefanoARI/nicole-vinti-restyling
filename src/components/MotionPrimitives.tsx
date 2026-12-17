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
import { Pause, Play, Plus, Volume2, VolumeX, X } from 'lucide-react';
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

export type RevealStyle =
  | 'curtain-up'
  | 'curtain-down'
  | 'wipe-left'
  | 'wipe-right'
  | 'center-split';

const CLIP_INITIAL: Record<RevealStyle, string> = {
  'curtain-up': 'inset(100% 0% 0% 0%)',
  'curtain-down': 'inset(0% 0% 100% 0%)',
  'wipe-left': 'inset(0% 0% 0% 100%)',
  'wipe-right': 'inset(0% 100% 0% 0%)',
  'center-split': 'inset(12% 8% 12% 8%)',
};

/** Clip-path reveal + internal zoom-out + optional scroll parallax for editorial photography */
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
  revealStyle = 'curtain-up',
  parallax = false,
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
  revealStyle?: RevealStyle;
  parallax?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <figure ref={ref} className={`group relative ${className}`}>
      <motion.div
        initial={prefersReduced ? false : { clipPath: CLIP_INITIAL[revealStyle], opacity: 0.45 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full overflow-hidden bg-[#E9DFCE] ${aspectClassName}`}
      >
        <motion.div
          style={prefersReduced || !parallax ? undefined : { y: parallaxY }}
          className="h-full w-full"
        >
          <motion.img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            initial={prefersReduced ? false : { scale: parallax ? 1.14 : 1.09 }}
            whileInView={{ scale: parallax ? 1.08 : 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full w-full object-cover ${
              bwToColor
                ? 'editorial-bw'
                : 'transition-transform duration-700 group-hover:scale-[1.04]'
            } ${imgClassName}`}
          />
        </motion.div>
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[#5C4B3B] font-editorial italic text-base">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Asymmetric overlapping two-photo/video editorial collage with opposing entrance & scroll parallax */
export function EditorialCollage({
  primarySrc,
  primaryAlt,
  secondarySrc,
  secondaryAlt,
  secondaryVideoSrc,
  label,
}: {
  primarySrc: string;
  primaryAlt: string;
  secondarySrc: string;
  secondaryAlt: string;
  secondaryVideoSrc?: string;
  label?: string;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const yPrimary = useTransform(scrollYProgress, [0, 1], ['4%', '-5%']);
  const ySecondary = useTransform(scrollYProgress, [0, 1], ['-6%', '7%']);

  return (
    <div ref={containerRef} className="relative pb-12 sm:pb-16 pr-6 sm:pr-12">
      <motion.div
        style={prefersReduced ? undefined : { y: yPrimary }}
        initial={prefersReduced ? false : { opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="w-[84%]"
      >
        <ClipRevealImage
          src={primarySrc}
          alt={primaryAlt}
          aspectClassName="aspect-[16/11]"
          revealStyle="wipe-right"
        />
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { y: ySecondary }}
        initial={prefersReduced ? false : { opacity: 0, x: 28, y: 18 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative -mt-16 sm:-mt-24 ml-auto w-[54%] border-4 border-[#F3ECDF] shadow-2xl"
      >
        {secondaryVideoSrc ? (
          <MotionVideoFrame
            videoSrc={secondaryVideoSrc}
            posterSrc={secondarySrc}
            alt={secondaryAlt}
            aspectClassName="aspect-[4/5]"
            revealStyle="curtain-up"
            bwToColor
          />
        ) : (
          <ClipRevealImage
            src={secondarySrc}
            alt={secondaryAlt}
            aspectClassName="aspect-[4/5]"
            revealStyle="curtain-up"
            bwToColor
          />
        )}
      </motion.div>

      {label && (
        <span className="mt-2 inline-block text-[10px] uppercase tracking-[0.24em] text-[#8F6C35]">
          {label}
        </span>
      )}
    </div>
  );
}

/** Autoplaying editorial video frame with clip-path entrance & optional B&W-to-color hover */
export function MotionVideoFrame({
  videoSrc,
  posterSrc,
  alt,
  aspectClassName = 'aspect-[3/4]',
  revealStyle = 'curtain-up',
  delay = 0,
  bwToColor = false,
  className = '',
}: {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  aspectClassName?: string;
  revealStyle?: RevealStyle;
  delay?: number;
  bwToColor?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { clipPath: CLIP_INITIAL[revealStyle], opacity: 0.45 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-full overflow-hidden bg-[#1C130C] ${aspectClassName} ${className}`}
    >
      {prefersReduced ? (
        <img
          src={posterSrc}
          alt={alt}
          loading="lazy"
          className={`h-full w-full object-cover ${bwToColor ? 'editorial-bw' : ''}`}
        />
      ) : (
        <video
          src={videoSrc}
          poster={posterSrc}
          aria-label={alt}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className={`h-full w-full object-cover ${
            bwToColor
              ? 'editorial-bw'
              : 'transition-transform duration-700 group-hover:scale-[1.04]'
          }`}
        />
      )}
    </motion.div>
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

/** Functional Reel/Video panel supporting local MP4 files and YouTube Reels */
export function VideoReelPanel({
  posterSrc,
  posterAlt,
  durationLabel,
  badgeLabel = 'REEL',
  caption,
  credit,
  videoSrc = '',
  youtubeId = '',
  aspectClassName = 'aspect-[9/14] sm:aspect-[4/5]',
}: {
  posterSrc: string;
  posterAlt: string;
  durationLabel: string;
  badgeLabel?: string;
  caption: string;
  credit: string;
  videoSrc?: string;
  youtubeId?: string;
  aspectClassName?: string;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ytActive, setYtActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [isMuted, setIsMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const toggleMp4Play = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMp4Mute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = !isMuted;
    vid.muted = next;
    setIsMuted(next);
  };

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReduced ? false : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.5 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden border border-[#B08A4F]/35 bg-[#1C130C] text-[#F6F1E7] ${aspectClassName}`}
    >
      {youtubeId && ytActive ? (
        <div className="relative h-full w-full bg-[#1C130C]">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            title={caption}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
          <button
            type="button"
            onClick={() => setYtActive(false)}
            aria-label="Chiudi riproduzione video"
            className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C130C]/85 border border-[#B08A4F]/60 text-[#F6F1E7] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : videoSrc ? (
        <>
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            autoPlay={!prefersReduced}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C130C]/90 via-[#1C130C]/15 to-[#1C130C]/35"
          />
          {/* Top badges + controls */}
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C130C]/75 backdrop-blur-sm border border-[#B08A4F]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F6F1E7]">
              <Play className="h-3 w-3 text-[#B08A4F] fill-[#B08A4F]" aria-hidden="true" />
              {badgeLabel}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMp4Play}
                aria-label={isPlaying ? 'Metti in pausa video' : 'Riproduci video'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1C130C]/80 border border-[#B08A4F]/50 text-[#F6F1E7] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleMp4Mute}
                aria-label={isMuted ? 'Attiva audio video' : 'Disattiva audio video'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1C130C]/80 border border-[#B08A4F]/50 text-[#F6F1E7] hover:bg-[#B08A4F] hover:text-[#1C130C] transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <span className="rounded-full bg-[#F6F1E7]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C130C]">
                {durationLabel}
              </span>
            </div>
          </div>
          {/* Bottom editorial caption */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-[#FDFBF7]">
              {caption}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#DCCDB4]">{credit}</p>
          </div>
        </>
      ) : (
        <>
          <motion.img
            src={posterSrc}
            alt={posterAlt}
            loading="lazy"
            style={prefersReduced ? undefined : { y: yImg, scale: 1.08 }}
            className="h-full w-full object-cover"
          />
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
          {youtubeId && (
            <button
              type="button"
              onClick={() => setYtActive(true)}
              aria-label={`Riproduci reel: ${caption}`}
              className="absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-2"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B08A4F] bg-[#1C130C]/75 backdrop-blur-md text-[#F6F1E7] shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#B08A4F] group-hover:text-[#1C130C]">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
            </button>
          )}
          {/* Bottom editorial caption */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-[#FDFBF7]">
              {caption}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#DCCDB4]">{credit}</p>
          </div>
        </>
      )}
    </motion.div>
  );
}

/** Accessible FAQ Accordion with compact expandable mode */
export function FaqAccordion({
  items,
  idPrefix = 'faq',
  initialVisibleCount = 4,
}: {
  items: FaqItem[];
  idPrefix?: string;
  initialVisibleCount?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const prefersReduced = useReducedMotion();

  const hasMore = items.length > initialVisibleCount;
  const visibleItems = showAll ? items : items.slice(0, initialVisibleCount);

  return (
    <div>
      <div className="divide-y divide-[#B08A4F]/25 border-y border-[#B08A4F]/25">
        {visibleItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          const btnId = `${idPrefix}-btn-${idx}`;
          const panelId = `${idPrefix}-panel-${idx}`;

          return (
            <div key={item.question} className="py-0.5">
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-6 py-4 text-left group transition-colors"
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
                  duration: prefersReduced ? 0 : 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden"
              >
                <p className="pb-5 pl-9 pr-4 text-sm sm:text-base leading-relaxed text-[#46382B] max-w-3xl">
                  {item.answer}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#1C130C]/40 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C130C] hover:bg-[#1C130C] hover:text-[#F6F1E7] transition-colors"
          >
            <span>
              {showAll
                ? 'Mostra meno domande'
                : `Mostra tutte le ${items.length} domande`}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

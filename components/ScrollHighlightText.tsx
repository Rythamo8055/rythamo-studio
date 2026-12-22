'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type HighlightTone = 'saffron' | 'indigo' | 'khadi';

interface ScrollHighlightTextProps {
  before: React.ReactNode;
  highlight: React.ReactNode;
  after?: React.ReactNode;
  className?: string;
  block?: boolean;
  tone?: HighlightTone;
  externalProgressRef?: React.MutableRefObject<((progress: number) => void) | null>;
  start?: string;
  end?: string;
}

const TONE_COLOR: Record<HighlightTone, string> = {
  saffron: '#FF9B29',
  indigo: '#2329A8',
  khadi: '#F2E7E1',
};

/**
 * Prismic #42 — Highlight text.
 * Scroll-scrubbed underline sweep. Text is always readable; only the underline
 * bar scales (transform only), with a static fallback for reduced motion.
 */
export default function ScrollHighlightText({
  before,
  highlight,
  after,
  className = '',
  block = false,
  tone = 'saffron',
  externalProgressRef,
  start = 'top 84%',
  end = 'bottom 58%',
}: ScrollHighlightTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!externalProgressRef) return;
    const bar = barRef.current;
    if (!bar) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bar.style.transform = 'scaleX(1)';
      return;
    }
    const apply = (progress: number) => {
      const t = Math.max(0, Math.min(1, (progress - 0.08) / 0.62));
      bar.style.transform = `scaleX(${t.toFixed(3)})`;
    };
    externalProgressRef.current = apply;
    return () => {
      if (externalProgressRef.current === apply) externalProgressRef.current = null;
    };
  }, [externalProgressRef]);

  useGSAP(
    () => {
      if (externalProgressRef) return;
      const root = rootRef.current;
      const bar = barRef.current;
      if (!root || !bar) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(bar, { scaleX: 1 });
        return;
      }
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start,
            end,
            scrub: 0.6,
          },
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <span ref={rootRef} className={`${block ? 'block ' : ''}${className}`}>
      {before}
      <span className="relative inline-block">
        {highlight}
        <span
          ref={barRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 -bottom-[0.08em] h-[0.16em] origin-left rounded-full"
          style={{ backgroundColor: TONE_COLOR[tone], transform: 'scaleX(0)' }}
        />
      </span>
      {after}
    </span>
  );
}

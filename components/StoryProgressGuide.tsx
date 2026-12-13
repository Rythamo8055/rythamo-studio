'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StoryProgressGuide() {
  const railRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const line = railRef.current?.querySelector<SVGPathElement>('[data-global-line]');
      if (!line) return;
      const len = line.getTotalLength();

      if (reduced) {
        gsap.set(line, { strokeDashoffset: 0 });
        return;
      }

      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(line, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      });
    },
    { scope: railRef }
  );

  return (
    <aside
      ref={railRef}
      aria-hidden="true"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 pointer-events-none select-none"
    >
      <span className="font-mono text-[10px] font-bold tracking-widest text-[#FF9B29] bg-[#2329A8] px-2 py-0.5 rounded-full">
        STORY
      </span>
      <svg width="20" height="220" viewBox="0 0 20 220" fill="none">
        <path
          d="M 10,6 L 10,214"
          stroke="rgba(35,41,168,0.22)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          data-global-line="1"
          d="M 10,6 Q 17,28 10,50 T 10,94 T 10,138 L 10,214"
          stroke="#FF9B29"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </aside>
  );
}

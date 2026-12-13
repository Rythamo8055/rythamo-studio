'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MascotTraceLoop } from '@/components/MascotTraceLoader';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const state = { val: 1 };
    const tl = gsap.timeline({
      onComplete: () => {
        if (!containerRef.current) {
          onComplete();
          return;
        }
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.4,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.to(state, {
      val: 100,
      duration: 0.72,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.max(1, Math.min(100, Math.round(state.val))));
      },
    }).to({}, { duration: 0.38 });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#161968] text-[#FFFFFF] px-6 select-none overflow-hidden"
      role="status"
      aria-label={`Loading Rythamo Studio ${progress}%`}
    >
      <MascotTraceLoop size={340} progress={progress} />
    </div>
  );
}

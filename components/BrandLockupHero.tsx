'use client';

import React, { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRAND_CENTERLINES, BRAND_LOCKUPS } from '@/lib/brandVectors';

gsap.registerPlugin(useGSAP);

function buildWavyTrackD(w: {
  x: number;
  y: number;
  wTotal: number;
  wWave: number;
  amp: number;
  cycles: number;
}) {
  const steps = 160;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const px = w.x + u * w.wTotal;
    let disp = 0;
    if (px <= w.x + w.wWave) {
      const uw = (px - w.x) / w.wWave;
      let env = 1.0;
      if (uw < 0.08) env = 0.5 - 0.5 * Math.cos((Math.PI * uw) / 0.08);
      else if (uw > 0.88) env = 0.5 + 0.5 * Math.cos((Math.PI * (uw - 0.88)) / 0.12);
      disp = Math.sin(uw * w.cycles * 2 * Math.PI) * w.amp * env;
    }
    pts.push(`${px.toFixed(1)},${(w.y + disp).toFixed(1)}`);
  }
  return `M ${pts.join(' L ')}`;
}

export default function BrandLockupHero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const spec = BRAND_LOCKUPS.V2;
  const wavyD = useMemo(() => buildWavyTrackD(spec.wavy), [spec.wavy]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const root = wrapRef.current;
      if (!root) return;

      const cl = root.querySelectorAll<SVGPathElement>('[data-hero-cl]');
      const thamo = root.querySelectorAll<SVGPathElement>('[data-hero-thamo]');
      const wavy = root.querySelector<SVGPathElement>('[data-hero-wavy]');
      const chev = root.querySelector<SVGPathElement>('[data-hero-role="cli-chevron"]');

      if (reduced) {
        cl.forEach((n) => gsap.set(n, { strokeDashoffset: 0 }));
        thamo.forEach((n) => gsap.set(n, { strokeDashoffset: 0, fillOpacity: 1 }));
        if (wavy) gsap.set(wavy, { strokeDashoffset: 0 });
        gsap.set('[data-hero-fade]', { opacity: 1, y: 0 });
        return;
      }

      cl.forEach((n) => {
        const len = n.getTotalLength();
        gsap.set(n, { strokeDasharray: len, strokeDashoffset: len });
      });
      thamo.forEach((n) => {
        const len = n.getTotalLength();
        gsap.set(n, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
      });
      if (wavy) {
        const wlen = wavy.getTotalLength();
        gsap.set(wavy, { strokeDasharray: wlen, strokeDashoffset: wlen });
      }
      gsap.set('[data-hero-fade]', { opacity: 0, y: 12 });

      const tl = gsap.timeline({ delay: 0.1 });
      tl.to(cl, { strokeDashoffset: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out' }, 0)
        .to(thamo, { strokeDashoffset: 0, duration: 0.52, stagger: 0.08, ease: 'power2.out' }, 0.22)
        .to(thamo, { fillOpacity: 1, strokeOpacity: 0.1, duration: 0.3, stagger: 0.07 }, 0.48);

      if (wavy) {
        tl.to(wavy, { strokeDashoffset: 0, duration: 0.8, ease: 'power3.out' }, 0.62);
      }

      tl.to('[data-hero-fade]', { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 0.72);

      if (chev) {
        const cy = parseFloat(chev.getAttribute('data-cy') || '0');
        gsap.timeline({ repeat: -1, repeatDelay: 4.2, delay: 2.0 })
          .to(chev, { scaleY: 0.14, y: cy * 0.86, duration: 0.12, ease: 'power2.in' })
          .to(chev, { scaleY: 1, y: 0, duration: 0.18, ease: 'back.out(2)' });
      }
    },
    { scope: wrapRef }
  );

  const g = spec.groups;
  const fg = '#F2E7E1';
  const accent = '#FF9B29';

  return (
    <div
      ref={wrapRef}
      className="relative w-[108%] -mx-[4%] sm:mx-auto sm:w-full max-w-[1160px] lg:max-w-[78%] select-none"
    >
      <svg
        viewBox={spec.viewBox}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Rythamo Studio — Software & App Engineering"
      >
        <defs>
          <mask id="hero-ry-mask">
            <rect x="-100" y="-100" width="800" height="800" fill="black" />
            {BRAND_CENTERLINES.map((d, i) => (
              <path
                key={i}
                data-hero-cl={i}
                d={d}
                fill="none"
                stroke="white"
                strokeWidth="40"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </mask>
        </defs>

        <g transform={g['ry-monogram'].transform} mask="url(#hero-ry-mask)">
          {g['ry-monogram'].items.map((it, idx) => (
            <path
              key={idx}
              d={it.d}
              fill={it.hasFill ? fg : 'none'}
              stroke={it.hasStroke ? fg : 'none'}
              strokeWidth={it.sw}
              strokeLinecap={it.lc as 'round' | 'butt' | 'square'}
              strokeLinejoin={it.lj as 'round' | 'miter' | 'bevel'}
            />
          ))}
        </g>

        <g>
          {g['thamo-group'].items.map((it, idx) => (
            <path
              key={idx}
              data-hero-thamo={idx}
              d={it.d}
              fill={fg}
              stroke={fg}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>

        <g data-hero-fade="studio">
          {g['studio-group'].items.map((it, idx) => {
            const col = it.id === 'cli-chevron' || it.id === 'cli-cursor' ? accent : fg;
            return (
              <path
                key={idx}
                data-hero-role={it.id}
                data-cy={it.cy}
                d={it.d}
                fill={it.hasFill ? col : 'none'}
                stroke={it.hasStroke ? col : 'none'}
                strokeWidth={it.sw}
                strokeLinecap={it.lc as 'round' | 'butt' | 'square'}
                strokeLinejoin={it.lj as 'round' | 'miter' | 'bevel'}
              />
            );
          })}
        </g>

        <path
          data-hero-wavy="1"
          d={wavyD}
          fill="none"
          stroke={accent}
          strokeWidth={spec.wavy.stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g data-hero-fade="tier3">
          {g['tier3-group'].items.slice(0, 25).map((it, idx) => (
            <path
              key={idx}
              d={it.d}
              fill={it.hasFill ? fg : 'none'}
              stroke={it.hasStroke ? fg : 'none'}
              strokeWidth={it.sw}
              strokeLinecap={it.lc as 'round' | 'butt' | 'square'}
              strokeLinejoin={it.lj as 'round' | 'miter' | 'bevel'}
            />
          ))}
          <text
            x="780"
            y="198"
            textAnchor="end"
            fill={fg}
            style={{
              fontFamily: 'var(--font-archivo), sans-serif',
              fontSize: '14.6px',
              fontWeight: 700,
              letterSpacing: '0.024em',
              wordSpacing: '0.18em',
            }}
          >
            Global-level software for businesses in India.
          </text>
        </g>
      </svg>
    </div>
  );
}

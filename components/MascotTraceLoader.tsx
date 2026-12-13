'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BRAND_LOCKUPS, MASCOT_GHOST_PATHS } from '@/lib/brandVectors';

interface TraceMascotAndLogoProps {
  size?: number;
  progress?: number;
}

export function MascotTraceLoop({ size = 340, progress }: TraceMascotAndLogoProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const faceRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ringD = MASCOT_GHOST_PATHS[0];
  const pct = typeof progress === 'number' ? Math.max(1, Math.min(100, Math.round(progress))) : 100;
  const isDone = pct >= 100;

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const total = p.getTotalLength();
    p.style.strokeDasharray = `${total}`;
    const frac = Math.max(0.01, Math.min(1, pct / 100));
    p.style.strokeDashoffset = `${total * (1 - frac)}`;
  }, [pct]);

  useEffect(() => {
    const face = faceRef.current;
    if (!face) return;
    if (isDone) {
      gsap.fromTo(
        face,
        { scale: 0.86, rotate: -6 },
        { scale: 1.06, rotate: 0, duration: 0.42, ease: 'back.out(2.2)' }
      );
      if (svgRef.current) {
        gsap.fromTo(
          svgRef.current,
          { scale: 0.96 },
          { scale: 1.04, duration: 0.45, ease: 'back.out(1.8)' }
        );
      }
      return;
    }
    gsap.fromTo(
      face,
      { opacity: 0.5, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }
    );
  }, [isDone]);

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8 select-none">
      {/* Large Progressive Solid White Mascot Loader with 100% Completion Wink */}
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="24 46 272 228"
        width={size}
        height={size}
        data-preloader-complete={isDone ? 'true' : 'false'}
        className="w-[290px] h-[244px] sm:w-[360px] sm:h-[302px] lg:w-[440px] lg:h-[368px] overflow-visible"
        role="img"
        aria-label={`Loading Rythamo Studio ${pct}%`}
      >
        <path
          ref={pathRef}
          d={ringD}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={isDone ? '7.2' : '6.5'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g ref={faceRef} style={{ transformOrigin: '160px 160px' }}>
          <g transform="translate(147.71,164.10) scale(67.5840)">
            {isDone ? (
              <>
                <path
                  d="M -0.500,-0.066 L -0.090,-0.030 L -0.500,0.006"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.135"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 0.090,0.275 Q 0.300,0.370 0.510,0.265"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.135"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <path
                  className="mascot-trace-chev"
                  d="M -0.510,-0.312 L -0.101,-0.107 L -0.468,0.165"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.132"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="0.120" cy="0.285" r="0.058" fill="#FFFFFF">
                  <animate attributeName="opacity" values="0.55;1;0.55" dur="0.9s" begin="0s" repeatCount="indefinite" />
                </circle>
                <circle cx="0.295" cy="0.255" r="0.058" fill="#FFFFFF">
                  <animate attributeName="opacity" values="0.55;1;0.55" dur="0.9s" begin="0.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="0.470" cy="0.285" r="0.058" fill="#FFFFFF">
                  <animate attributeName="opacity" values="0.55;1;0.55" dur="0.9s" begin="0.4s" repeatCount="indefinite" />
                </circle>
              </>
            )}
          </g>
        </g>
      </svg>

      {/* Responsive 1% -> 100% Progress & Crisp Solid White Brand Wordmark */}
      <div className="flex flex-col items-center gap-3">
        <div className="font-mono text-xs sm:text-sm font-bold tracking-[0.28em] text-[#FFFFFF] tabular-nums">
          {String(pct).padStart(3, '0')}%
        </div>
        <CompactFullLogo width={280} />
      </div>
    </div>
  );
}

export function CompactFullLogo({
  width = 260,
  fgColor = '#FFFFFF',
  accentColor = '#FFFFFF',
  className = '',
}: {
  width?: number | string;
  fgColor?: string;
  accentColor?: string;
  className?: string;
}) {
  const spec = BRAND_LOCKUPS.V2;
  const g = spec.groups;
  const fg = fgColor;
  const acc = accentColor;

  return (
    <svg
      viewBox="0 0 860 205"
      style={{ width }}
      className={`h-auto overflow-visible ${className}`}
      role="img"
      aria-label="Rythamo Studio"
    >
      <g transform={g['ry-monogram'].transform}>
        {g['ry-monogram'].items.map((it, idx) => (
          <path
            key={`r-${idx}`}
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
          <path key={`t-${idx}`} d={it.d} fill={fg} />
        ))}
      </g>
      <g>
        {g['studio-group'].items.map((it, idx) => {
          const col = it.id === 'cli-chevron' || it.id === 'cli-cursor' ? acc : fg;
          return (
            <path
              key={`s-${idx}`}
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
    </svg>
  );
}

'use client';

import React from 'react';
import { M3_COHERENT_SHAPES_UNIT } from '@/lib/m3MorphShapes';
import { RY_CENTERED_PATHS } from '@/lib/brandVectors';

interface HeroDiagonalMatrixProps {
  paused?: boolean;
}

const ROW_ITEMS = [
  { kind: 'code', text: '</>' },
  { kind: 'flower' },
  { kind: 'code', text: '{ }' },
  { kind: 'ry' },
  { kind: 'code', text: '>_ ' },
  { kind: 'star' },
  { kind: 'code', text: '( ) =>' },
  { kind: 'clover' },
  { kind: 'code', text: '[ ]' },
  { kind: 'sunny' },
  { kind: 'code', text: '0xFF' },
  { kind: 'cookie' },
] as const;

const TRACK_ROWS = [
  { id: 0, reverse: false, dur: '96s', offset: 0 },
  { id: 1, reverse: true, dur: '112s', offset: 3 },
  { id: 2, reverse: false, dur: '104s', offset: 6 },
  { id: 3, reverse: true, dur: '120s', offset: 9 },
  { id: 4, reverse: false, dur: '98s', offset: 2 },
];

function MatrixGlyph({ item, accent }: { item: (typeof ROW_ITEMS)[number]; accent: boolean }) {
  const strokeColor = accent ? '#FF9B29' : '#F2E7E1';
  if (item.kind === 'code') {
    return (
      <span
        className="font-mono text-base sm:text-xl font-bold tracking-tight select-none"
        style={{ color: strokeColor }}
      >
        {item.text}
      </span>
    );
  }
  if (item.kind === 'ry') {
    return (
      <svg viewBox="0 0 440 440" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
        <use href="#hdm-ry" fill={strokeColor} />
      </svg>
    );
  }
  if (item.kind === 'star') {
    return (
      <svg viewBox="0 0 40 40" className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true">
        <use href="#hdm-star" fill="none" stroke={strokeColor} strokeWidth="2.4" />
      </svg>
    );
  }

  const shapeHref =
    item.kind === 'flower'
      ? '#hdm-flower'
      : item.kind === 'clover'
        ? '#hdm-clover'
        : item.kind === 'sunny'
          ? '#hdm-sunny'
          : '#hdm-cookie';

  return (
    <svg viewBox="0 0 1 1" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
      <use href={shapeHref} fill="none" stroke={strokeColor} strokeWidth="0.065" />
    </svg>
  );
}

export default function HeroDiagonalMatrix({ paused = false }: HeroDiagonalMatrixProps) {
  return (
    <div
      data-hero-diagonal-matrix
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
      style={{
        maskImage:
          'radial-gradient(ellipse 88% 82% at 50% 48%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.96) 66%, rgba(0,0,0,0.52) 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 88% 82% at 50% 48%, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.96) 66%, rgba(0,0,0,0.52) 100%)',
      }}
    >
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <g id="hdm-ry">
            {RY_CENTERED_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <path
            id="hdm-star"
            d="M20 3 L24.5 15.5 L37 20 L24.5 24.5 L20 37 L15.5 24.5 L3 20 L15.5 15.5 Z"
            strokeLinejoin="round"
          />
          <path id="hdm-flower" d={M3_COHERENT_SHAPES_UNIT.Flower} />
          <path id="hdm-clover" d={M3_COHERENT_SHAPES_UNIT.Clover4Leaf} />
          <path id="hdm-sunny" d={M3_COHERENT_SHAPES_UNIT.VerySunny} />
          <path id="hdm-cookie" d={M3_COHERENT_SHAPES_UNIT.Cookie9Sided} />
        </defs>
      </svg>
      <div
        className="hero-diag-plane"
        style={{
          transform: 'translate(-50%, -50%) rotate(-24deg)',
        }}
      >
        {TRACK_ROWS.map((row) => {
          const ordered = ROW_ITEMS.map((_, idx) => ROW_ITEMS[(idx + row.offset) % ROW_ITEMS.length]);
          return (
            <div key={row.id} className="hero-diag-row-wrap">
              <div
                className="hero-diag-track"
                style={{
                  animationDuration: row.dur,
                  animationDirection: row.reverse ? 'reverse' : 'normal',
                  animationPlayState: paused ? 'paused' : 'running',
                }}
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className="hero-diag-strip">
                    {ordered.map((item, idx) => {
                      const isAccent = (idx + row.id) % 4 === 0;
                      const isBright = (idx + row.id) % 5 === 0;
                      return (
                        <div
                          key={`${dup}-${idx}`}
                          className="hero-diag-cell"
                          style={{
                            opacity: isBright ? 0.36 : 0.24,
                            backgroundColor: isAccent
                              ? 'rgba(255, 155, 41, 0.16)'
                              : 'rgba(242, 231, 225, 0.1)',
                            borderColor: isAccent
                              ? 'rgba(255, 155, 41, 0.58)'
                              : 'rgba(242, 231, 225, 0.36)',
                          }}
                        >
                          <MatrixGlyph item={item} accent={isAccent} />
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

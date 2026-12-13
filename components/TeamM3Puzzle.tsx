'use client';

import React, { useState } from 'react';
import { M3_FUSED_POINTS, pointsToCatmullPath, type M3MorphShapeId } from '@/lib/m3MorphShapes';

export interface PuzzleMaker {
  code: string;
  name: string;
  role: string;
  stack: string;
  bio: string;
  shape: M3MorphShapeId;
  tileBg: string;
  tileInk: string;
  avatarBg: string;
  avatarInk: string;
  sparkColor: string;
  gaze: { dx: number; dy: number };
  wink?: boolean;
}

export const TEAM_PUZZLE_MAKERS: PuzzleMaker[] = [
  {
    code: '01',
    name: 'Vishnu Vardhan M',
    role: 'Founder · Architect',
    stack: 'Mobile · AI · Next.js',
    bio: 'Google Play publisher (Rythamo Day, NewsGram), HealthMetro SWE experience, and end-to-end client mobile & web launches.',
    shape: 'Flower',
    tileBg: '#FF9B29',
    tileInk: '#161968',
    avatarBg: '#FFFFFF',
    avatarInk: '#161968',
    sparkColor: '#FFFFFF',
    gaze: { dx: 4, dy: 2 },
  },
  {
    code: '02',
    name: 'Web & UI Bench',
    role: 'Next.js · SEO Systems',
    stack: 'React · Core · GSAP',
    bio: 'Sub-second storytelling builds, semantic SEO structure, and expressive motion with zero bloated templates.',
    shape: 'Cookie9Sided',
    tileBg: '#F2E7E1',
    tileInk: '#161968',
    avatarBg: '#2329A8',
    avatarInk: '#FFFFFF',
    sparkColor: '#FF9B29',
    gaze: { dx: -4, dy: 2 },
    wink: true,
  },
  {
    code: '03',
    name: 'Mobile & Backend',
    role: 'Apps & FastAPI',
    stack: 'Flutter · Kotlin · SQL',
    bio: 'Production Android MVPs, offline-first client utilities, and clean FastAPI + PostgreSQL data pipelines.',
    shape: 'Clover4Leaf',
    tileBg: '#161968',
    tileInk: '#F2E7E1',
    avatarBg: '#FF9B29',
    avatarInk: '#161968',
    sparkColor: '#FF9B29',
    gaze: { dx: 4, dy: -2 },
  },
  {
    code: '04',
    name: 'M3 & Motion',
    role: 'Identity · Video',
    stack: 'Tokens · Rive · Launch',
    bio: 'Coherent Material 3 Expressive component systems, mascot identities, and crisp product launch visuals.',
    shape: 'VerySunny',
    tileBg: '#FFFFFF',
    tileInk: '#161968',
    avatarBg: '#161968',
    avatarInk: '#F2E7E1',
    sparkColor: '#2329A8',
    gaze: { dx: -4, dy: -2 },
    wink: true,
  },
];

// Official M3 Expressive interlocking 2x2 puzzle silhouettes (shared center (400, 260) inside 800x520)
// Matches the 4-way interlocking flow of the team puzzle reference using plush M3 rounded lobe tabs & sockets.
const PUZZLE_QUADRANT_PATHS = [
  // Top-Left: right socket (inward at x=400,y=130) & bottom socket (inward at x=200,y=260)
  'M 28,2 L 400,2 L 400,90 C 392,94 388,100 374,98 C 354,96 346,112 346,130 C 346,148 354,164 374,162 C 388,160 392,166 400,170 L 400,260 L 240,260 C 236,252 230,248 232,234 C 234,214 218,206 200,206 C 182,206 166,214 168,234 C 170,248 164,252 160,260 L 2,260 L 2,28 Q 2,2 28,2 Z',
  // Top-Right: left tab (protrudes left into TL) & bottom socket (inward at x=600,y=260)
  'M 400,2 L 772,2 Q 798,2 798,28 L 798,260 L 640,260 C 636,252 630,248 632,234 C 634,214 618,206 600,206 C 582,206 566,214 568,234 C 570,248 564,252 560,260 L 400,260 L 400,170 C 392,166 388,160 374,162 C 354,164 346,148 346,130 C 346,112 354,96 374,98 C 388,100 392,94 400,90 Z',
  // Bottom-Left: top tab (protrudes up into TL) & right socket (inward at x=400,y=390)
  'M 2,260 L 160,260 C 164,252 170,248 168,234 C 166,214 182,206 200,206 C 218,206 234,214 232,234 C 230,248 236,252 240,260 L 400,260 L 400,350 C 392,354 388,360 374,358 C 354,356 346,372 346,390 C 346,408 354,424 374,422 C 388,420 392,426 400,430 L 400,518 L 28,518 Q 2,518 2,492 Z',
  // Bottom-Right: top tab (protrudes up into TR) & left tab (protrudes left into BL)
  'M 400,260 L 560,260 C 564,252 570,248 568,234 C 566,214 582,206 600,206 C 618,206 634,214 632,234 C 630,248 636,252 640,260 L 798,260 L 798,492 Q 798,518 772,518 L 400,518 L 400,430 C 392,426 388,420 374,422 C 354,424 346,408 346,390 C 346,372 354,356 374,358 C 388,360 392,354 400,350 Z',
];

const PUZZLE_CARD_ANCHORS = [
  { cx: 170, cy: 80 },
  { cx: 610, cy: 80 },
  { cx: 170, cy: 356 },
  { cx: 610, cy: 356 },
];

export default function TeamM3Puzzle({
  activeIndex,
  onSelectMaker,
  compact = false,
}: {
  activeIndex?: number;
  onSelectMaker?: (idx: number, maker: PuzzleMaker) => void;
  compact?: boolean;
}) {
  const [localActive, setLocalActive] = useState(0);
  const currentIdx = activeIndex ?? localActive;

  const choose = (idx: number) => {
    setLocalActive(idx);
    onSelectMaker?.(idx, TEAM_PUZZLE_MAKERS[idx]);
  };

  return (
    <div
      data-team-m3-puzzle
      className={`relative w-full mx-auto select-none ${
        compact ? 'max-w-[600px]' : 'max-w-[660px]'
      }`}
    >
      {/* Unified 2x2 Official M3 Expressive Interlocking Puzzle SVG */}
      <svg
        viewBox="0 0 800 520"
        className="w-full h-auto block drop-shadow-[0_18px_40px_rgba(17,20,87,0.34)]"
        role="img"
        aria-label="Rythamo Studio 4-piece interlocking Material 3 team puzzle"
      >
        {TEAM_PUZZLE_MAKERS.map((maker, idx) => {
          const isSel = idx === currentIdx;
          const anchor = PUZZLE_CARD_ANCHORS[idx];
          const shapePath = pointsToCatmullPath(M3_FUSED_POINTS[maker.shape]);
          const gx = maker.gaze.dx;
          const gy = maker.gaze.dy;

          return (
            <g
              key={maker.code}
              className="cursor-pointer transition-transform duration-300"
              style={{
                transform: isSel ? 'scale(1.015)' : 'scale(1)',
                transformOrigin: `${anchor.cx}px ${anchor.cy}px`,
              }}
              onClick={() => choose(idx)}
            >
              {/* Interlocking Puzzle Quadrant Body */}
              <path
                d={PUZZLE_QUADRANT_PATHS[idx]}
                fill={maker.tileBg}
                stroke="#111457"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />

              {/* Subtle Reference Accent Marks */}
              {idx === 0 && (
                <g stroke={maker.sparkColor} strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
                  <line x1="274" y1="64" x2="294" y2="48" />
                  <line x1="286" y1="78" x2="306" y2="62" />
                </g>
              )}
              {idx === 1 && (
                <circle
                  cx="488"
                  cy="44"
                  r="11"
                  fill="none"
                  stroke={maker.sparkColor}
                  strokeWidth="4"
                  opacity="0.9"
                />
              )}
              {idx === 2 && (
                <circle cx="88" cy="306" r="10" fill="none" stroke={maker.sparkColor} strokeWidth="3.8" />
              )}
              {idx === 3 && (
                <g stroke={maker.sparkColor} strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
                  <line x1="472" y1="300" x2="488" y2="314" />
                  <line x1="484" y1="292" x2="500" y2="306" />
                </g>
              )}

              {/* Official M3 Expressive Shape Team Character Avatar (animated idle float + blink) */}
              <g transform={`translate(${anchor.cx - 72}, ${anchor.cy - 76})`}>
                <g className="mascot-alive-float" style={{ animationDelay: `${idx * -0.75}s` }}>
                  <g transform="scale(0.45)">
                    <path
                      d={shapePath}
                      fill={maker.avatarBg}
                      stroke="#111457"
                      strokeWidth="12"
                      strokeLinejoin="round"
                    />
                    <g
                      className="mascot-face-alive"
                      style={{ animationDelay: `${idx * -0.9}s` }}
                    >
                      {/* Expressive eyes looking playfully toward teammates */}
                      <circle cx={136 + gx * 2} cy={146 + gy * 2} r="9" fill={maker.avatarInk} />
                      {maker.wink ? (
                        <path
                          d={`M ${174 + gx * 2},${146 + gy * 2} Q ${188 + gx * 2},${134 + gy * 2} ${202 + gx * 2},${146 + gy * 2}`}
                          fill="none"
                          stroke={maker.avatarInk}
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                      ) : (
                        <circle cx={186 + gx * 2} cy={146 + gy * 2} r="9" fill={maker.avatarInk} />
                      )}
                      <path
                        d={`M ${142 + gx * 1.5},${178 + gy * 1.5} Q ${162 + gx * 1.5},${202 + gy * 1.5} ${184 + gx * 1.5},${178 + gy * 1.5}`}
                        fill="none"
                        stroke={maker.avatarInk}
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              </g>

              {/* Crisp Maker Label Inside Safe Unobstructed Zone */}
              <text
                x={anchor.cx}
                y={anchor.cy + 58}
                textAnchor="middle"
                fill={maker.tileInk}
                style={{
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  opacity: 0.78,
                }}
              >
                {maker.code} · {maker.shape.toUpperCase()}
              </text>
              <text
                x={anchor.cx}
                y={anchor.cy + 82}
                textAnchor="middle"
                fill={maker.tileInk}
                style={{
                  fontFamily: 'var(--font-sans), sans-serif',
                  fontSize: '21px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                {maker.name}
              </text>
              <text
                x={anchor.cx}
                y={anchor.cy + 102}
                textAnchor="middle"
                fill={maker.tileInk}
                style={{
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  opacity: 0.76,
                }}
              >
                {maker.role}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Accessible Hidden Interactive Tab Row for Keyboard / Screen Readers */}
      <div className="sr-only" role="group" aria-label="Team puzzle makers">
        {TEAM_PUZZLE_MAKERS.map((m, i) => (
          <button
            key={m.code}
            type="button"
            onClick={() => choose(i)}
            aria-pressed={i === currentIdx}
          >
            {m.name} — {m.role}
          </button>
        ))}
      </div>
    </div>
  );
}

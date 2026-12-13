'use client';

import React, { useMemo, useState } from 'react';
import { MASCOT_FACES } from '@/lib/brandVectors';
import { M3_FUSED_POINTS, pointsToCatmullPath } from '@/lib/m3MorphShapes';
import type {
  MascotExpression,
  MascotStyleVariant,
  MascotSurface,
} from '@/lib/mascotTypes';

const REST_FLOWER_UNIFIED_D = pointsToCatmullPath(M3_FUSED_POINTS.Flower);

interface PushpaMascotProps {
  styleVariant?: MascotStyleVariant;
  expression?: MascotExpression;
  hoverExpression?: MascotExpression;
  surface?: MascotSurface;
  size?: number;
  className?: string;
  label?: string;
  nonScalingStroke?: boolean;
  ghostWhite?: boolean;
  alive?: boolean;
  onClick?: () => void;
}

interface ResolvedPalette {
  fill: string | null;
  stroke: string | null;
  strokeW: number;
  halo: string | null;
  haloW: number;
  face: string;
  isWireframe: boolean;
}

/**
 * Guarantees legible figure-ground separation on both dark (Indigo) and light (Khadi / Pure White)
 * surfaces, including an adaptive outer contrast halo during mid-scroll cross-surface transitions.
 */
function resolvePalette(variant: MascotStyleVariant, surface: MascotSurface): ResolvedPalette {
  if (surface === 'khadi' || surface === 'mono-light') {
    const isMono = surface === 'mono-light';
    const primaryInk = isMono ? '#000000' : '#161968';
    const accentBg = isMono ? '#111111' : '#2329A8';
    const saffronSticker = isMono ? '#E8E8E4' : '#FF9B29';
    const tonalFill = isMono ? '#E5E5E0' : '#DCE0FA';
    const lightHalo = '#FFFFFF';
    const faceLight = '#F2E7E1';

    switch (variant) {
      case 'solid':
        return {
          fill: primaryInk,
          stroke: null,
          strokeW: 0,
          halo: lightHalo,
          haloW: 11,
          face: faceLight,
          isWireframe: false,
        };
      case 'tonal':
        return {
          fill: tonalFill,
          stroke: primaryInk,
          strokeW: 8.5,
          halo: lightHalo,
          haloW: 13.5,
          face: primaryInk,
          isWireframe: false,
        };
      case 'outline':
        return {
          // Saffron core + deep Indigo sticker border prevents white-on-white blending anywhere
          fill: saffronSticker,
          stroke: primaryInk,
          strokeW: 10,
          halo: lightHalo,
          haloW: 15,
          face: primaryInk,
          isWireframe: false,
        };
      case 'soft-tonal':
        return {
          // Rich Indigo fill keeps light-surface contrast sharp (never fades into Khadi/White)
          fill: accentBg,
          stroke: primaryInk,
          strokeW: 6,
          halo: lightHalo,
          haloW: 11,
          face: lightHalo,
          isWireframe: false,
        };
      case 'wireframe':
        return {
          fill: null,
          stroke: primaryInk,
          strokeW: 6.2,
          halo: lightHalo,
          haloW: 11.5,
          face: primaryInk,
          isWireframe: true,
        };
    }
  }

  // Dark / Indigo / Saffron surfaces — mascot stays crisp pure white (#FFFFFF) with cheerful Royal Indigo (#2329A8) eyes
  const isMonoDark = surface === 'mono-dark';
  const darkRim = isMonoDark ? '#0A0A0A' : '#111457';
  const pureWhite = '#FFFFFF';
  const saffron = '#FF9B29';
  const indigoInk = '#161968';
  const faceRoyal = isMonoDark ? '#0A0A0A' : '#2329A8';

  switch (variant) {
    case 'solid':
      return {
        fill: surface === 'saffron' ? indigoInk : pureWhite,
        stroke: null,
        strokeW: 0,
        halo: surface === 'saffron' ? pureWhite : darkRim,
        haloW: 7.5,
        face: surface === 'saffron' ? pureWhite : faceRoyal,
        isWireframe: false,
      };
    case 'tonal':
      return {
        fill: pureWhite,
        stroke: surface === 'saffron' ? indigoInk : saffron,
        strokeW: 8,
        halo: darkRim,
        haloW: 12,
        face: faceRoyal,
        isWireframe: false,
      };
    case 'outline':
      return {
        fill: pureWhite,
        stroke: darkRim,
        strokeW: 9.5,
        halo: surface === 'saffron' ? pureWhite : null,
        haloW: 0,
        face: faceRoyal,
        isWireframe: false,
      };
    case 'soft-tonal':
      return {
        fill: pureWhite,
        stroke: surface === 'saffron' ? indigoInk : '#DCE0FA',
        strokeW: 6,
        halo: darkRim,
        haloW: 10.5,
        face: faceRoyal,
        isWireframe: false,
      };
    case 'wireframe':
      return {
        fill: null,
        stroke: surface === 'saffron' ? indigoInk : pureWhite,
        strokeW: 6,
        halo: surface === 'saffron' ? pureWhite : darkRim,
        haloW: 11,
        face: surface === 'saffron' ? indigoInk : saffron,
        isWireframe: true,
      };
  }
}

export default function PushpaMascot({
  styleVariant = 'solid',
  expression = 'ready',
  hoverExpression,
  surface = 'indigo',
  size = 160,
  className = '',
  label = 'Rythamo Studio mascot',
  nonScalingStroke = false,
  ghostWhite = false,
  alive = true,
  onClick,
}: PushpaMascotProps) {
  const [hovered, setHovered] = useState(false);
  const [clickedPop, setClickedPop] = useState(false);
  const activeExp = hovered && hoverExpression ? hoverExpression : clickedPop ? 'excited' : expression;
  const face = MASCOT_FACES[activeExp] ?? MASCOT_FACES.ready;
  const pal = useMemo<ResolvedPalette>(() => {
    if (ghostWhite) {
      return {
        fill: null,
        stroke: '#FFFFFF',
        strokeW: nonScalingStroke ? 4.2 : 8.2,
        halo: null,
        haloW: 0,
        face: '#FFFFFF',
        isWireframe: true,
      };
    }
    const base = resolvePalette(styleVariant, surface);
    if (!nonScalingStroke) return base;
    return {
      ...base,
      strokeW: base.strokeW > 0 ? Math.max(3.2, base.strokeW * 0.52) : 0,
      haloW: base.haloW > 0 ? Math.max(5.5, base.haloW * 0.62) : 0,
    };
  }, [styleVariant, surface, ghostWhite, nonScalingStroke]);
  const strokeVec = nonScalingStroke ? ('non-scaling-stroke' as const) : undefined;

  const handleInteract = () => {
    if (alive) {
      setClickedPop(true);
      setTimeout(() => setClickedPop(false), 380);
    }
    onClick?.();
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 320"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick || alive ? handleInteract : undefined}
      className={`select-none transition-transform duration-300 ${
        alive ? 'mascot-alive-float ' : ''
      }${onClick ? 'cursor-pointer hover:scale-[1.06] active:scale-[0.94]' : ''} ${className}`}
      style={{
        overflow: 'visible',
        transform: clickedPop ? 'scale(1.12) rotate(-6deg)' : undefined,
      }}
    >
      {/* Rotatable & Morphable M3 Expressive Outer Contour */}
      <g data-mascot-morph-rotate="true" transform="rotate(0 160 160)">
        {/* Adaptive Contrast Halo (prevents same-color loss during cross-surface flight) */}
        {pal.halo && pal.haloW > 0 && (
          <path
            data-mascot-morph-path="halo"
            d={REST_FLOWER_UNIFIED_D}
            fill="none"
            stroke={pal.halo}
            strokeWidth={pal.haloW}
            vectorEffect={strokeVec}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {/* Primary Border Ring */}
        {pal.stroke && (
          <path
            data-mascot-morph-path="stroke"
            d={REST_FLOWER_UNIFIED_D}
            fill="none"
            stroke={pal.stroke}
            strokeWidth={pal.strokeW}
            vectorEffect={strokeVec}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {/* Inner Body Fill */}
        {!pal.isWireframe && pal.fill && (
          <path
            data-mascot-morph-path="fill"
            d={REST_FLOWER_UNIFIED_D}
            fill={pal.fill}
          />
        )}
      </g>

      {/* Pushpa-CLI Expression Face (kept readable & upright during petal rotation) */}
      <g data-mascot-morph-face="true">
        <g className={alive ? 'mascot-face-alive' : undefined}>
          <g
            transform={face.transform}
            style={{ color: pal.face }}
            dangerouslySetInnerHTML={{ __html: face.inner }}
          />
        </g>
      </g>
    </svg>
  );
}

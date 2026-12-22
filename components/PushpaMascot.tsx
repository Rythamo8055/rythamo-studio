'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Mascot3DPreset } from '@/lib/mascot3dEngine';
import {
  registerMascotSlot,
  type MascotSlotProps,
} from '@/lib/mascot3dManager';
import type {
  MascotExpression,
  MascotStyleVariant,
  MascotSurface,
} from '@/lib/mascotTypes';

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

const POSTER_CLAY = '/mascot/rythamo-mascot-clay.webp';
const POSTER_NEUMORPHIC = '/mascot/rythamo-mascot-neumorphic.webp';

/**
 * Public pages only use the nine cheerful expressions. Map legacy/internal
 * names onto the nearest approved 3D expression.
 */
function normalizeExpression(expression: MascotExpression): string {
  if (expression === 'sad') return 'focused';
  if (expression === 'glitch') return 'surprised';
  if (expression === 'sleepy') return 'ready';
  return expression;
}

function resolvePreset(
  styleVariant: MascotStyleVariant,
  surface: MascotSurface
): Mascot3DPreset {
  // One consistent finish by default: Clay Saffron everywhere.
  // Khadi Ceramic is only used for contrast on Saffron tiles or when the user
  // toggles the companion finish globally.
  if (surface === 'saffron') return 'neumorphic';
  if (styleVariant === 'solid' || styleVariant === 'soft-tonal') return 'neumorphic';
  return 'clay';
}

/**
 * Rythamo Studio mascot slot.
 *
 * The visible layer is a lightweight static 3D render (WebP) so first paint is
 * instant and phones stay light. On laptops/desktops a single shared WebGL
 * canvas (lib/mascot3dManager.ts) upgrades the most prominent visible slot to
 * the live procedural 3D mascot — one renderer for the whole page.
 */
export default function PushpaMascot({
  styleVariant = 'outline',
  expression = 'ready',
  hoverExpression,
  surface = 'indigo',
  size = 160,
  className = '',
  label = 'Rythamo Studio mascot',
  ghostWhite = false,
  alive = true,
  onClick,
}: PushpaMascotProps) {
  const slotRef = useRef<HTMLSpanElement>(null);
  const preset = resolvePreset(styleVariant, surface);
  const posterSrc =
    ghostWhite || preset === 'clay' ? POSTER_CLAY : POSTER_NEUMORPHIC;

  const slotProps: MascotSlotProps = {
    expression: normalizeExpression(expression),
    hoverExpression: hoverExpression ? normalizeExpression(hoverExpression) : undefined,
    preset,
    alive,
    surface,
    ghostWhite,
  };
  const propsRef = useRef<MascotSlotProps>(slotProps);
  useEffect(() => {
    propsRef.current = slotProps;
  });

  useEffect(() => {
    if (ghostWhite) return;
    const el = slotRef.current;
    if (!el) return;
    return registerMascotSlot(el, () => propsRef.current);
  }, [ghostWhite]);

  const handleClick = onClick
    ? () => {
        onClick();
      }
    : undefined;

  return (
    <span
      ref={slotRef}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      data-mascot-slot="true"
      data-mascot-preset={preset}
      onClick={handleClick}
      className={`mascot-slot relative inline-flex shrink-0 select-none items-center justify-center align-middle ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={className ? undefined : { width: size, height: size }}
    >
      <Image
        src={posterSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        width={512}
        height={512}
        className="mascot-slot-poster h-full w-full object-contain"
        style={ghostWhite ? { filter: 'brightness(0) invert(1)' } : undefined}
      />
    </span>
  );
}

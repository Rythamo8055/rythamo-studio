'use client';

import React, { isValidElement, useEffect, useId, useMemo, useRef, useState } from 'react';
import { M3_COHERENT_SHAPES_UNIT, type M3MorphShapeId } from '@/lib/m3MorphShapes';
import './GridMotion.css';

const COHERENT_TILE_SHAPES: M3MorphShapeId[] = [
  'Cookie9Sided',
  'Clover4Leaf',
  'VerySunny',
  'Flower',
];

export type GridMotionDirection = 'alternate' | 'left' | 'right';
export type GridMotionTheme = 'dark' | 'light';
export type GridMotionTileShapeMode = 'rounded' | 'm3-coherent';

export interface GridMotionImageItem {
  src: string;
  alt?: string;
}

export type GridMotionItem = string | React.ReactNode | GridMotionImageItem | null | undefined | false;

export interface GridMotionProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: GridMotionItem[];
  rows?: number;
  aspectRatio?: number;
  gap?: number;
  radius?: number;
  angle?: number;
  tilt?: number;
  speed?: number;
  direction?: GridMotionDirection;
  parallax?: number;
  spotlight?: number;
  dim?: number;
  grayscale?: boolean;
  fade?: number;
  tileColor?: string;
  textColor?: string;
  borderColor?: string;
  theme?: GridMotionTheme;
  tileShapeMode?: GridMotionTileShapeMode;
  paused?: boolean;
  className?: string;
}

const THEMES: Record<GridMotionTheme, { tile: string; text: string; border: string }> = {
  dark: {
    tile: '#161968',
    text: 'rgba(242, 231, 225, 0.92)',
    border: 'rgba(255, 155, 41, 0.35)',
  },
  light: {
    tile: '#f4f4f5',
    text: '#2329A8',
    border: 'rgba(35, 41, 168, 0.16)',
  },
};

const DIRECTIONS: GridMotionDirection[] = ['alternate', 'left', 'right'];
const IMAGE_RE = /^(https?:\/\/|\/\/|\/|\.\.?\/|data:image\/|blob:)|\.(avif|gif|jpe?g|png|svg|webp)(\?.*)?$/i;
const INERTIA = [0.42, 0.32, 0.26, 0.22];
const PACE = [1, 0.86, 1.12, 0.94];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrap = (value: number, total: number) => ((value % total) + total) % total;
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const feather = (side: string, zone: number) => {
  const stops: string[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const alpha = t * t * t * (t * (t * 6 - 15) + 10);
    stops.push(`rgba(0, 0, 0, ${alpha.toFixed(4)}) ${(t * zone).toFixed(2)}%`);
  }
  const mirrored = stops.map((_, i) => {
    const t = (12 - i) / 12;
    const alpha = t * t * t * (t * (t * 6 - 15) + 10);
    return `rgba(0, 0, 0, ${alpha.toFixed(4)}) ${(100 - t * zone).toFixed(2)}%`;
  });
  return `linear-gradient(${side}, ${stops.join(', ')}, ${mirrored.join(', ')})`;
};

type ParsedTile =
  | { kind: 'empty' }
  | { kind: 'node'; node: React.ReactNode }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'text'; text: string };

const EMPTY_TILE: ParsedTile = { kind: 'empty' };

const toTile = (item: GridMotionItem): ParsedTile => {
  if (item === null || item === undefined || item === false) return EMPTY_TILE;
  if (isValidElement(item)) return { kind: 'node', node: item };
  if (typeof item === 'object' && 'src' in item && typeof item.src === 'string') {
    return { kind: 'image', src: item.src, alt: item.alt ?? '' };
  }
  const text = String(item).trim();
  return IMAGE_RE.test(text) ? { kind: 'image', src: text, alt: '' } : { kind: 'text', text };
};

interface TileProps {
  tile: ParsedTile;
  width: number;
  height: number;
  m3Mode: boolean;
  shapeName: M3MorphShapeId;
  clipPrefix: string;
  grayscale: boolean;
  strokeColor: string;
}

const Tile = React.memo(function Tile({
  tile,
  width,
  height,
  m3Mode,
  shapeName,
  clipPrefix,
  grayscale,
  strokeColor,
}: TileProps) {
  const inner = (
    <>
      {tile.kind === 'image' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={tile.src} alt={tile.alt} draggable={false} decoding="async" />
      )}
      {tile.kind === 'text' && <span className="grid-motion__text">{tile.text}</span>}
      {tile.kind === 'node' && tile.node}
    </>
  );

  if (!m3Mode) {
    return (
      <div
        className={`grid-motion__tile grid-motion__tile--rounded${grayscale ? ' grid-motion__tile--grayscale' : ''}`}
        style={{ width, height }}
      >
        {inner}
      </div>
    );
  }

  const clipId = `${clipPrefix}-${shapeName}`;
  const outlinePath = M3_COHERENT_SHAPES_UNIT[shapeName];

  return (
    <div
      className={`grid-motion__tile grid-motion__tile--m3${grayscale ? ' grid-motion__tile--grayscale' : ''}`}
      data-m3-shape={shapeName}
      style={{ width, height }}
    >
      <div
        className="grid-motion__m3-surface"
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
        }}
      >
        {inner}
      </div>
      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="grid-motion__m3-outline"
        aria-hidden="true"
      >
        <path
          d={outlinePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1.75}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
});

export default function GridMotion({
  items = [],
  rows = 4,
  aspectRatio = 1.33,
  gap = 16,
  radius = 14,
  angle = -12,
  tilt = 0,
  speed = 24,
  direction = 'alternate',
  parallax = 0.5,
  spotlight = 0.6,
  dim = 0.35,
  grayscale = false,
  fade = 0.5,
  tileColor,
  textColor,
  borderColor,
  theme = 'dark',
  tileShapeMode = 'm3-coherent',
  paused = false,
  className = '',
  style,
  ...rest
}: GridMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef({
    offsets: [] as number[],
    shifts: [] as number[],
    intro: 0,
    pointer: { x: 0, y: 0, active: false },
  });
  const wakeRef = useRef<(() => void) | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const rawId = useId();
  const clipPrefix = `gm-coh-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const palette = THEMES[theme] ?? THEMES.dark;
  const resolvedBorder = borderColor ?? palette.border;
  const settings = {
    rows: clamp(Math.round(rows), 1, 12),
    aspect: clamp(aspectRatio, 0.3, 4),
    gap: Math.max(0, gap),
    angle,
    tilt: clamp(tilt, 0, 75),
    speed,
    direction: DIRECTIONS.includes(direction) ? direction : 'alternate',
    parallax: clamp(parallax, 0, 1),
    spotlight: clamp(spotlight, 0, 1),
    dim: clamp(dim, 0, 1),
    fade: clamp(fade, 0, 1),
    paused,
  };
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
    if (!paused) wakeRef.current?.();
  });

  const layout = useMemo(() => {
    const { width, height } = size;
    if (!width || !height) return null;
    const turn = (settings.angle * Math.PI) / 180;
    const lean = (settings.tilt * Math.PI) / 180;
    const cos = Math.abs(Math.cos(turn));
    const sin = Math.abs(Math.sin(turn));
    const planeHeight = ((width * sin + height * cos) / Math.max(0.3, Math.cos(lean))) * 1.12;
    const planeWidth = (width * cos + height * sin) * (1 + Math.sin(lean) * 0.9) * 1.12;
    const tileHeight = Math.max(16, (planeHeight - settings.gap * (settings.rows - 1)) / settings.rows);
    const tileWidth = tileHeight * settings.aspect;
    const step = tileWidth + settings.gap;
    let perRow = Math.ceil(planeWidth / step) + 1;
    // Keep multiple of 4 per row so coherent shape rhythm wraps seamlessly
    const rem = perRow % COHERENT_TILE_SHAPES.length;
    if (rem !== 0) perRow += COHERENT_TILE_SHAPES.length - rem;
    const period = perRow * step;
    return {
      planeWidth,
      planeHeight,
      tileWidth,
      tileHeight,
      step,
      perRow,
      period,
      copies: Math.ceil(planeWidth / period) + 2,
      top: (planeHeight - settings.rows * tileHeight - (settings.rows - 1) * settings.gap) / 2,
      perspective: Math.max(width, height) * 1.5,
    };
  }, [size, settings.angle, settings.tilt, settings.rows, settings.gap, settings.aspect]);

  const tiles = useMemo(() => items.map(toTile), [items]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const updateSize = () => {
      const width = Math.round(root.clientWidth);
      const height = Math.round(root.clientHeight);
      setSize((current) => (current.width === width && current.height === height ? current : { width, height }));
    };

    const observer = new ResizeObserver(updateSize);
    observer.observe(root);
    updateSize();

    const motion = motionRef.current;
    const onMove = (event: PointerEvent) => {
      if (settingsRef.current.paused) return;
      motion.pointer.x = event.clientX;
      motion.pointer.y = event.clientY;
      motion.pointer.active = true;
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType === 'touch') motion.pointer.active = false;
    };
    const onLeave = () => {
      motion.pointer.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const plane = planeRef.current;
    if (!root || !plane || !layout) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const motion = motionRef.current;
    const rowEls = Array.from(plane.children) as HTMLElement[];
    const tileEls = rowEls.map((row) => Array.from(row.children) as HTMLElement[]);
    const spots = tileEls.map((list) => new Float32Array(list.length));
    const written = tileEls.map((list) => new Float32Array(list.length));
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let alive = true;

    if (motion.intro >= 1 || reduce) {
      motion.intro = 1;
      plane.style.opacity = '1';
    }

    const paintOnce = (dt: number) => {
      const s = settingsRef.current;
      if (motion.intro < 1) {
        motion.intro = Math.min(1, motion.intro + Math.max(dt, 0.016) / 0.75);
        plane.style.opacity = String(1 - (1 - motion.intro) ** 3);
      }

      const rect = root.getBoundingClientRect();
      const scale = rect.width ? root.clientWidth / rect.width : 1;
      const halfWidth = root.clientWidth / 2 || 1;
      const halfHeight = root.clientHeight / 2 || 1;
      const px = (motion.pointer.x - rect.left) * scale - halfWidth;
      const py = (motion.pointer.y - rect.top) * scale - halfHeight;
      const inside = motion.pointer.active && Math.abs(px) <= halfWidth && Math.abs(py) <= halfHeight;
      const lean = (s.tilt * Math.PI) / 180;
      const turn = (s.angle * Math.PI) / 180;
      const depth = layout.perspective;
      let flatY = py;
      let flatX = px;
      if (lean > 0.0001) {
        flatY = (py * depth) / (depth * Math.cos(lean) + py * Math.sin(lean));
        flatX = (px * (depth - flatY * Math.sin(lean))) / depth;
      }
      const planeX = flatX * Math.cos(turn) + flatY * Math.sin(turn);
      const planeY = -flatX * Math.sin(turn) + flatY * Math.cos(turn);
      const nudge = motion.pointer.active ? clamp(px / halfWidth, -1, 1) : 0;
      const reach = (0.6 + 2.2 * s.spotlight) * Math.max(layout.tileWidth, layout.tileHeight);
      const settle = 1 - Math.exp(-dt / 0.22);

      rowEls.forEach((row, r) => {
        const drift = s.direction === 'left' ? -1 : s.direction === 'right' ? 1 : r % 2 ? 1 : -1;
        if (motion.offsets[r] === undefined) {
          motion.offsets[r] = r * layout.step * 0.37;
          motion.shifts[r] = 0;
        }
        if (!reduce && !s.paused) {
          motion.offsets[r] += s.speed * (inside ? 0.25 : 1) * drift * PACE[r % PACE.length] * dt;
        }
        const target = reduce || s.paused ? 0 : s.parallax * layout.tileWidth * 1.2 * nudge * (r % 2 ? -1 : 1);
        motion.shifts[r] += (target - motion.shifts[r]) * (1 - Math.exp(-dt / INERTIA[r % INERTIA.length]));
        const x = -layout.period + wrap(motion.offsets[r] + motion.shifts[r], layout.period);
        row.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

        if (s.paused) return;
        const rowY = layout.top + r * (layout.tileHeight + s.gap) + layout.tileHeight / 2 - layout.planeHeight / 2;
        const left = x - layout.planeWidth / 2 + layout.tileWidth / 2;
        const list = tileEls[r];
        const values = spots[r];
        const marks = written[r];
        for (let k = 0; k < list.length; k++) {
          let wanted = 0;
          if (inside && s.spotlight > 0) {
            const distance = Math.hypot(left + k * layout.step - planeX, rowY - planeY) / reach;
            wanted = 1 - smoothstep(0.25, 1, distance);
          }
          values[k] += (wanted - values[k]) * settle;
          if (Math.abs(values[k] - marks[k]) > 0.004 || (wanted === 0 && values[k] < 0.004 && marks[k] !== 0)) {
            marks[k] = values[k] < 0.004 ? 0 : values[k];
            list[k].style.setProperty('--spot', marks[k].toFixed(3));
          }
        }
      });
    };

    const frame = (now: number) => {
      raf = 0;
      const s = settingsRef.current;
      if (!alive || !visible || document.hidden || s.paused) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      paintOnce(dt);
      if (visible && !s.paused) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      const s = settingsRef.current;
      if (!raf && alive && visible && !document.hidden && !s.paused) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    wakeRef.current = wake;

    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    visibility.observe(root);

    paintOnce(0.016);
    if (!settingsRef.current.paused) {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      visibility.disconnect();
    };
  }, [layout, tiles]);

  const rowTiles = useMemo(() => {
    if (!layout) return [];
    const total = tiles.length || 1;
    return Array.from({ length: settings.rows }, (_, r) =>
      Array.from({ length: layout.perRow }, (_, i) => ({
        tile: tiles.length ? tiles[(r * layout.perRow + i) % total] : EMPTY_TILE,
        shapeName: COHERENT_TILE_SHAPES[(r * 2 + i) % COHERENT_TILE_SHAPES.length],
      }))
    );
  }, [layout, settings.rows, tiles]);

  const maskValue = useMemo(() => {
    if (settings.fade <= 0) return undefined;
    const zone = Math.round(settings.fade * 28);
    return `${feather('to right', zone)}, ${feather('to bottom', zone)}`;
  }, [settings.fade]);

  return (
    <div
      ref={rootRef}
      className={`grid-motion${className ? ` ${className}` : ''}`}
      style={{
        ['--grid-gap' as string]: `${settings.gap}px`,
        ['--grid-radius' as string]: `${Math.max(0, radius)}px`,
        ['--grid-tile' as string]: tileColor ?? palette.tile,
        ['--grid-text' as string]: textColor ?? palette.text,
        ['--grid-border' as string]: resolvedBorder,
        ['--grid-dim' as string]: settings.dim,
        ...style,
      }}
      {...rest}
    >
      {tileShapeMode === 'm3-coherent' && (
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            {COHERENT_TILE_SHAPES.map((shapeName) => (
              <clipPath key={shapeName} id={`${clipPrefix}-${shapeName}`} clipPathUnits="objectBoundingBox">
                <path d={M3_COHERENT_SHAPES_UNIT[shapeName]} />
              </clipPath>
            ))}
          </defs>
        </svg>
      )}

      <div
        className="grid-motion__stage"
        style={
          maskValue
            ? {
                maskImage: maskValue,
                WebkitMaskImage: maskValue,
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }
            : undefined
        }
      >
        {layout && (
          <div
            ref={planeRef}
            className="grid-motion__plane"
            style={{
              width: `${layout.planeWidth}px`,
              height: `${layout.planeHeight}px`,
              transform: `translate3d(-50%, -50%, 0) rotate(${settings.angle}deg) perspective(${layout.perspective}px) rotateX(${settings.tilt}deg)`,
            }}
          >
            {rowTiles.map((rowList, r) => (
              <div
                key={r}
                className="grid-motion__row"
                style={{
                  top: `${layout.top + r * (layout.tileHeight + settings.gap)}px`,
                  gap: `${settings.gap}px`,
                }}
              >
                {Array.from({ length: layout.copies }, (_, copyIdx) =>
                  rowList.map((entry, idx) => (
                    <Tile
                      key={`${copyIdx}-${idx}`}
                      tile={entry.tile}
                      width={layout.tileWidth}
                      height={layout.tileHeight}
                      m3Mode={tileShapeMode === 'm3-coherent'}
                      shapeName={entry.shapeName}
                      clipPrefix={clipPrefix}
                      grayscale={grayscale}
                      strokeColor={resolvedBorder}
                    />
                  ))
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

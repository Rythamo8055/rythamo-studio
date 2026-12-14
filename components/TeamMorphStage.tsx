'use client';

import React, { useEffect, useId, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { buildShowcaseMorphPaths, type M3MorphShapeId } from '@/lib/m3MorphShapes';
import type { MascotExpression, MascotStyleVariant } from '@/lib/mascotTypes';
import PushpaMascot from '@/components/PushpaMascot';

const Grainient = dynamic(() => import('@/components/Grainient'), { ssr: false });

export interface TeamMakerSpec {
  id: string;
  name: string;
  role: string;
  stack: string;
  bio: string;
  shape: M3MorphShapeId;
  expression: MascotExpression;
  colors: string[];
  bgFallback: string;
  type: 'linear' | 'radial';
  angle: number;
  variation: number;
}

export const TEAM_MAKERS: TeamMakerSpec[] = [
  {
    id: 'vishnu',
    name: 'Vishnu Vardhan M',
    role: 'Founder · Architect',
    stack: 'Mobile · AI · Next.js',
    bio: 'Google Play publisher (Rythamo Day, NewsGram), HealthMetro SWE experience, and end-to-end client mobile & web launches.',
    shape: 'Flower',
    expression: 'happy',
    colors: ['#161968', '#2329A8', '#FF9B29', '#F2E7E1'],
    bgFallback: '#161968',
    type: 'linear',
    angle: 48,
    variation: 1,
  },
  {
    id: 'web-ui',
    name: 'Web & UI Bench',
    role: 'Next.js · SEO Systems',
    stack: 'React · Core · GSAP',
    bio: 'Sub-second storytelling builds, semantic SEO structure, and expressive motion with zero bloated templates.',
    shape: 'Cookie9Sided',
    expression: 'wink',
    colors: ['#161968', '#2329A8', '#F2E7E1', '#FF9B29'],
    bgFallback: '#1D228E',
    type: 'radial',
    angle: 65,
    variation: 4,
  },
  {
    id: 'mobile-api',
    name: 'Mobile & Backend',
    role: 'Apps & FastAPI',
    stack: 'Flutter · Kotlin · SQL',
    bio: 'Production Android MVPs, offline-first client utilities, and clean FastAPI + PostgreSQL data pipelines.',
    shape: 'Clover4Leaf',
    expression: 'delight',
    colors: ['#161968', '#1D228E', '#2329A8', '#FF9B29'],
    bgFallback: '#152078',
    type: 'linear',
    angle: 118,
    variation: 7,
  },
  {
    id: 'm3-motion',
    name: 'M3 & Motion',
    role: 'Identity · Video',
    stack: 'Tokens · Motion · Launch',
    bio: 'Coherent Material 3 Expressive component systems, mascot identities, and crisp product launch visuals.',
    shape: 'VerySunny',
    expression: 'excited',
    colors: ['#2329A8', '#161968', '#FF9B29', '#F2E7E1'],
    bgFallback: '#2329A8',
    type: 'radial',
    angle: 32,
    variation: 10,
  },
];

interface TeamMorphStageProps {
  activeIdx: number;
  isActive?: boolean;
  mascotStyle?: MascotStyleVariant;
  embeddedMascot?: boolean;
  onCycleMaker?: () => void;
  sizeClassName?: string;
}

/**
 * Left-bleeding M3 morphing stage rendered with React Bits <Grainient /> in Rythamo colors
 * and housing only our guiding mascot inside the silhouette (shared by Slide 4 and /team).
 */
export default function TeamMorphStage({
  activeIdx,
  isActive = true,
  mascotStyle = 'outline',
  embeddedMascot = false,
  onCycleMaker,
  sizeClassName = 'w-[192px] sm:w-[440px] lg:w-[740px] xl:w-[820px] -translate-x-[14%] sm:-translate-x-[20%] lg:-translate-x-[30%]',
}: TeamMorphStageProps) {
  const current = TEAM_MAKERS[activeIdx] ?? TEAM_MAKERS[0];
  const rawId = useId();
  const clipId = `team-m3-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const clipPathNodeRef = useRef<SVGPathElement>(null);
  const outlinePathNodeRef = useRef<SVGPathElement>(null);
  const stageScaleRef = useRef<HTMLDivElement>(null);
  const prevShapeRef = useRef<M3MorphShapeId>(TEAM_MAKERS[0].shape);

  const initialPaths = useMemo(
    () => buildShowcaseMorphPaths(TEAM_MAKERS[0].shape, TEAM_MAKERS[0].shape, 1, 0),
    []
  );

  useEffect(() => {
    const targetShape = current.shape;
    const fromShape = prevShapeRef.current;
    if (fromShape === targetShape) return;

    const anim = { t: 0 };
    const tween = gsap.to(anim, {
      t: 1,
      duration: 0.72,
      ease: 'elastic.out(1, 0.62)',
      onUpdate: () => {
        const paths = buildShowcaseMorphPaths(fromShape, targetShape, anim.t, 12);
        clipPathNodeRef.current?.setAttribute('d', paths.unitClipPathD);
        outlinePathNodeRef.current?.setAttribute('d', paths.outline1000D);
      },
      onComplete: () => {
        prevShapeRef.current = targetShape;
        const settled = buildShowcaseMorphPaths(targetShape, targetShape, 1, 0);
        clipPathNodeRef.current?.setAttribute('d', settled.unitClipPathD);
        outlinePathNodeRef.current?.setAttribute('d', settled.outline1000D);
      },
    });

    const scaleTween = stageScaleRef.current
      ? gsap.fromTo(
          stageScaleRef.current,
          { scale: 0.94 },
          { scale: 1, duration: 0.75, ease: 'elastic.out(1, 0.58)' }
        )
      : null;

    return () => {
      tween.kill();
      scaleTween?.kill();
    };
  }, [current.shape]);

  return (
    <div className="relative w-full flex items-center justify-start overflow-visible">
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path ref={clipPathNodeRef} d={initialPaths.unitClipPathD} />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={stageScaleRef}
        className={`relative aspect-square flex items-center justify-center flex-shrink-0 ${sizeClassName}`}
      >
        {/* Landing waypoint for floating deck mascot OR embedded mascot on standalone /team */}
        {!embeddedMascot ? (
          <div
            data-mascot-marker="4"
            className="flex absolute inset-0 m-auto translate-x-[10%] lg:translate-x-[18%] w-28 h-28 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-full pointer-events-none z-30"
            aria-hidden="true"
          />
        ) : (
          <div className="flex absolute inset-0 m-auto translate-x-[10%] lg:translate-x-[18%] w-28 h-28 sm:w-56 sm:h-56 lg:w-64 lg:h-64 items-center justify-center z-30">
            <PushpaMascot
              styleVariant={mascotStyle}
              expression={current.expression}
              hoverExpression="excited"
              surface="indigo"
              nonScalingStroke={true}
              alive={true}
              size={272}
              className="w-full h-full"
              label={`Rythamo mascot for ${current.name}`}
              onClick={onCycleMaker}
            />
          </div>
        )}

        {/* Left-bleeding React Bits <Grainient /> bounded by M3 Morphing Silhouette */}
        <div
          data-team-grainient-stage
          data-team-shape={current.shape}
          className="w-full h-full relative overflow-hidden"
          style={{
            backgroundColor: current.bgFallback,
            clipPath: `url(#${clipId})`,
          }}
        >
          {isActive && (
            <Grainient
              colors={current.colors}
              type={current.type}
              angle={current.angle}
              bands={1}
              flow={0.75}
              scale={1.05}
              softness={1}
              silk={0.38}
              grainAmount={0.08}
              grainSize={1.2}
              grainAnimated={true}
              variation={current.variation}
              interactive={true}
              stir={0.85}
              clickSwirl={true}
              intro={false}
              dpr={1.25}
              paused={!isActive}
            />
          )}
        </div>

        {/* Crisp Non-Scaling M3 Morphing Outline */}
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
          aria-hidden="true"
        >
          <path
            ref={outlinePathNodeRef}
            d={initialPaths.outline1000D}
            fill="none"
            stroke="#2329A8"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

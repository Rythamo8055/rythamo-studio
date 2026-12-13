'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight, Cpu, Globe, Layers, Smartphone } from 'lucide-react';
import {
  buildShowcaseMorphPaths,
  M3_COHERENT_SHAPES_UNIT,
  type M3MorphShapeId,
} from '@/lib/m3MorphShapes';
import type { MascotStyleVariant } from '@/lib/mascotTypes';
import FlowingMenu, { type FlowingMenuItem } from '@/components/FlowingMenu';
import GradientASCII from '@/components/GradientASCII';
import GradientBlinds from '@/components/GradientBlinds';
import GridMotion from '@/components/GridMotion';
import Heatwave, { type HeatwaveSource } from '@/components/Heatwave';
import PushpaMascot from '@/components/PushpaMascot';
import ScrollFloat from '@/components/ScrollFloat';
import SlideCommit from '@/components/SlideCommit';
import TeamM3Puzzle, { TEAM_PUZZLE_MAKERS } from '@/components/TeamM3Puzzle';
import { CompactFullLogo } from '@/components/MascotTraceLoader';

interface SlideDeckContentProps {
  mascotStyle: MascotStyleVariant;
  onChangeMascotStyle: (s: MascotStyleVariant) => void;
  onJumpToSlide: (slideIdx: number) => void;
  onWorkProjectChange?: (projectIdx: number) => void;
}

export const SERVICE_ITEMS = [
  {
    id: 'mobile',
    num: '01',
    title: 'Mobile Apps & MVPs',
    summary:
      'Production Android, Flutter, and Kotlin apps engineered from initial architecture to public Google Play release.',
    scope: 'Offline speed · Clean UI · End-to-end delivery',
  },
  {
    id: 'web',
    num: '02',
    title: 'Business Websites & SEO',
    summary:
      'Fast Next.js storytelling websites that replace slow generic templates and explain your value clearly in seconds.',
    scope: 'Next.js · Semantic SEO · Sub-second load',
  },
  {
    id: 'motion',
    num: '03',
    title: 'M3 Design & Motion Systems',
    summary:
      'Custom Material 3 component systems, mascot identities, scroll path tracing, and launch videos built directly into code.',
    scope: 'Tokens · GSAP Motion · Software in Rhythm',
  },
  {
    id: 'ai',
    num: '04',
    title: 'Backend APIs & Applied AI',
    summary:
      'Reliable Python/FastAPI servers, PostgreSQL workflows, and practical AI integrations built for everyday company operations.',
    scope: 'Python · FastAPI · Structured Workflows',
  },
];

export const SHOWCASE_ITEMS: {
  id: string;
  num: string;
  title: string;
  meta: string;
  marquee: string;
  image: string;
  m3Shape: M3MorphShapeId;
  heatColors: string[];
  heatBg: string;
  heatSource: HeatwaveSource;
}[] = [
  {
    id: 'rythamo-day',
    num: '01',
    title: 'Rythamo Day',
    meta: 'Google Play',
    marquee: 'RYTHAMO DAY · FLUTTER · OFFLINE JOURNAL',
    image: '/projects/rythamo-day.png',
    m3Shape: 'Cookie9Sided',
    heatColors: ['#2329A8', '#4F5DFF', '#FF9B29', '#FFD194', '#F2E7E1'],
    heatBg: '#2329A8',
    heatSource: 'bottom',
  },
  {
    id: 'edtech',
    num: '02',
    title: 'Custom EdTech App',
    meta: 'Client Launch',
    marquee: 'EDTECH MOBILE · VIDEO · STUDENT WORKFLOW',
    image: '/projects/edtech-app.png',
    m3Shape: 'SoftBurst',
    heatColors: ['#2329A8', '#4338CA', '#38BDF8', '#FF9B29', '#E0F2FE'],
    heatBg: '#1D228A',
    heatSource: 'right',
  },
  {
    id: 'sktime',
    num: '03',
    title: 'sktime Contributions',
    meta: '7 Merged PRs',
    marquee: 'SKTIME · PYTHON ML · TIME SERIES OSS',
    image: '/projects/sktime-oss.png',
    m3Shape: 'Clover4Leaf',
    heatColors: ['#161968', '#0D9488', '#34D399', '#FF9B29', '#ECFDF5'],
    heatBg: '#15286B',
    heatSource: 'left',
  },
  {
    id: 'next',
    num: '04',
    title: 'Upcoming Projects',
    meta: 'Next Slot',
    marquee: 'UPCOMING · NEXT.JS · M3 MOTION',
    image: '/projects/upcoming-slot.png',
    m3Shape: 'VerySunny',
    heatColors: ['#2329A8', '#6D28D9', '#F97316', '#FBBF24', '#FFF7ED'],
    heatBg: '#2329A8',
    heatSource: 'center',
  },
];

export function OriginStorySlideContent({
  isActive = true,
  storyProgressRef,
}: {
  isActive?: boolean;
  storyProgressRef?: React.MutableRefObject<((progress: number) => void) | null>;
}) {
  return (
    <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center pl-0 pr-5 sm:pr-8 lg:pr-14 xl:pr-16">
      {/* Left Bleed-to-Edge Interactive React Bits <GradientASCII /> Origin Story Card */}
      <div className="lg:col-span-6 relative">
        <div
          data-story-bleed-card
          className="relative rounded-l-none rounded-r-[28px] sm:rounded-r-[40px] lg:rounded-r-[52px] overflow-hidden bg-[#161968] text-[#F2E7E1] min-h-[290px] sm:min-h-[440px] lg:min-h-[550px] shadow-xl border-2 border-l-0 border-[#2329A8]"
        >
          {/* Interactive GradientASCII Shader Layer in Rythamo Brand Colors */}
          <div className="absolute inset-0 z-0">
            <GradientASCII
              colors={['#161968', '#2329A8', '#FF9B29', '#F2E7E1']}
              shape="horizon"
              characters=" =+xX0>_"
              cellSize={16}
              density={0.85}
              glyphOpacity={0.92}
              gradientOpacity={0.9}
              glow={0.28}
              flicker={0.22}
              speed={1.0}
              mouseInteraction={true}
              clickEffect="wave"
              paused={!isActive}
            />
          </div>

          <div className="relative z-10 pl-5 sm:pl-8 lg:pl-14 xl:pl-16 pr-6 sm:pr-10 lg:pr-12 py-4 sm:py-6 lg:py-8 flex flex-col justify-between gap-2 min-h-[300px] sm:min-h-[460px] lg:min-h-[560px]">
            {/* Top Bar: Clean GradientASCII field + Prominent Slide 2 Mascot Landing Waypoint */}
            <div className="flex items-start justify-end">
              <div
                data-mascot-marker="2"
                className="w-28 h-28 sm:w-44 sm:h-44 lg:w-56 lg:h-56 rounded-2xl flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* Bold Full-Card Rythamo Wordmark centered generously across card + bottom caption */}
            <div data-story-card-logo className="w-full my-auto py-1.5 sm:py-2 flex items-center">
              <CompactFullLogo
                width="100%"
                fgColor="#F2E7E1"
                accentColor="#FF9B29"
                className="w-full"
              />
            </div>

            <p className="font-mono text-xs sm:text-sm text-[#F2E7E1]/90 max-w-[38ch]">
              Connecting growing Indian businesses and customers in one digital rhythm.
            </p>
          </div>
        </div>
      </div>

      {/* Right Clean Editorial Narrative */}
      <div className="lg:col-span-6 pl-5 sm:pl-8 lg:pl-0 flex flex-col gap-5 lg:gap-7 text-[#2329A8]">
        <span className="font-mono text-xs lg:text-sm font-bold uppercase tracking-[0.22em] text-[#2329A8]/75">
          WHY RYTHAMO EXISTS
        </span>
        <ScrollFloat
          externalProgressRef={storyProgressRef}
          effect="float"
          splitBy="chars"
          direction="up"
          order="start"
          animationDuration={1}
          ease="back.inOut(2)"
          stagger={0.03}
          distance={120}
          stretch={2.3}
          containerClassName="!my-0 !overflow-visible text-left"
          textClassName="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-left text-[#2329A8]"
        >
          Digitizing India with software that moves in coherent rhythm.
        </ScrollFloat>
        <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#2329A8]/85 max-w-2xl">
          Rythamo Studio began with a direct mission: make fast, reliable software accessible to Indian businesses and founders worldwide — bridging engineering clarity with how real customers work every day.
        </p>
      </div>
    </div>
  );
}

const SERVICE_BADGES = [
  { idx: 0, short: 'Mobile MVPs', Icon: Smartphone },
  { idx: 1, short: 'Web & SEO', Icon: Globe },
  { idx: 2, short: 'M3 Motion', Icon: Layers },
  { idx: 3, short: 'FastAPI AI', Icon: Cpu },
  { idx: 0, short: 'Play Release', Icon: Smartphone },
  { idx: 1, short: 'Sub-1s Load', Icon: Globe },
  { idx: 2, short: 'Story Systems', Icon: Layers },
  { idx: 3, short: 'API Pipelines', Icon: Cpu },
];

const SERVICE_TAB_META: {
  short: string;
  shape: M3MorphShapeId;
  Icon: typeof Smartphone;
}[] = [
  { short: 'MVPs', shape: 'Cookie9Sided', Icon: Smartphone },
  { short: 'Web', shape: 'Clover4Leaf', Icon: Globe },
  { short: 'M3', shape: 'VerySunny', Icon: Layers },
  { short: 'AI', shape: 'Flower', Icon: Cpu },
];

export function ServicesSlideContent({
  onJumpToSlide,
  isActive = true,
}: Pick<SlideDeckContentProps, 'onJumpToSlide'> & { isActive?: boolean }) {
  const [selected, setSelected] = useState(0);
  const active = SERVICE_ITEMS[selected];

  const gridItems = useMemo(() => {
    const items: React.ReactNode[] = [];
    SERVICE_BADGES.forEach((badge, i) => {
      const isSel = badge.idx === selected;
      const Icon = badge.Icon;
      items.push(
        <button
          key={`${badge.idx}-${i}`}
          type="button"
          onClick={() => setSelected(badge.idx)}
          aria-label={`Select capability 0${badge.idx + 1}: ${badge.short}`}
          className={`w-full h-full flex flex-col items-center justify-center text-center px-3 sm:px-5 py-2 cursor-pointer transition-colors duration-200 ${
            isSel
              ? 'bg-[#FF9B29] text-[#161968]'
              : i % 2 === 0
                ? 'bg-[#161968] text-[#F2E7E1] hover:bg-[#1e2385]'
                : 'bg-[#1D228E] text-[#F2E7E1] hover:bg-[#FF9B29]/20'
          }`}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isSel ? 'text-[#161968]' : 'text-[#FF9B29]'}`} />
            <span
              className={`font-mono text-[11px] sm:text-xs font-bold ${
                isSel ? 'text-[#161968]/80' : 'text-[#FF9B29]'
              }`}
            >
              0{badge.idx + 1}
            </span>
          </div>
          <div className="text-sm sm:text-base lg:text-xl font-black leading-tight tracking-tight max-w-[10ch]">
            {badge.short}
          </div>
        </button>
      );

      if (i === 1) {
        items.push(
          <button
            key="mascot-grid-happy"
            type="button"
            onClick={() => setSelected((prev) => (prev + 1) % SERVICE_ITEMS.length)}
            aria-label="Rythamo mascot tile — cycle capability"
            className="w-full h-full flex items-center justify-center bg-[#161968] cursor-pointer hover:bg-[#1e2385] transition-colors"
          >
            <PushpaMascot
              styleVariant="solid"
              surface="indigo"
              expression="happy"
              hoverExpression="excited"
              size={84}
              alive={true}
              label="Rythamo mascot inside services grid"
              className="w-[74%] h-[74%]"
            />
          </button>
        );
      } else if (i === 5) {
        items.push(
          <button
            key="mascot-grid-wink"
            type="button"
            onClick={() => setSelected((prev) => (prev + 1) % SERVICE_ITEMS.length)}
            aria-label="Rythamo mascot wink tile — cycle capability"
            className="w-full h-full flex items-center justify-center bg-[#FF9B29] cursor-pointer hover:bg-[#ffaa47] transition-colors"
          >
            <PushpaMascot
              styleVariant="solid"
              surface="saffron"
              expression="wink"
              hoverExpression="excited"
              size={84}
              alive={true}
              label="Rythamo winking mascot inside services grid"
              className="w-[74%] h-[74%]"
            />
          </button>
        );
      }
    });
    return items;
  }, [selected]);

  return (
    <div className="w-full h-full lg:h-auto mx-0 px-0 flex flex-col justify-between lg:justify-center gap-3 sm:gap-6 lg:gap-8">
      <div className="px-5 sm:px-8 lg:px-14 xl:px-16 flex items-center sm:items-end justify-between gap-4 sm:gap-6 flex-shrink-0">
        <div>
          <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F2E7E1]">
            What we engineer &amp; deliver.
          </h2>
        </div>

        {/* Landing waypoint for floating mascot on Slide 3 */}
        <div
          data-mascot-marker="3"
          className="flex w-14 h-14 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl flex-shrink-0"
          aria-hidden="true"
        />
      </div>

      <div className="grid grid-cols-1 grid-rows-[auto_1fr] lg:grid-rows-none lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-stretch flex-1 lg:flex-initial">
        {/* Edge-to-Edge Interactive React Bits <GridMotion /> in Tightly Packed Coherent M3 Shapes + Mascots */}
        <div className="lg:col-span-6 relative w-full h-[215px] sm:h-[380px] lg:h-[545px]">
          <GridMotion
            items={gridItems}
            rows={3}
            aspectRatio={1}
            gap={4}
            angle={-6}
            tilt={4}
            speed={26}
            direction="alternate"
            parallax={0.5}
            spotlight={0.68}
            dim={0.22}
            fade={0}
            grayscale={false}
            theme="dark"
            tileColor="#161968"
            textColor="#F2E7E1"
            borderColor="rgba(255, 155, 41, 0.52)"
            tileShapeMode="m3-coherent"
            paused={!isActive}
          />
        </div>

        {/* Enlarged Right Khadi Service Card (bleeds flush to mobile viewport bottom) */}
        <div className="lg:col-span-6 px-0 sm:px-8 lg:pl-0 lg:pr-14 xl:pr-16 flex flex-1 lg:flex-initial">
          <div className="w-full flex-1 lg:flex-initial rounded-t-[28px] rounded-b-none sm:rounded-[32px] lg:rounded-[34px] bg-[#F2E7E1] text-[#2329A8] px-6 pt-5 pb-8 sm:p-8 lg:p-11 lg:min-h-[545px] flex flex-col justify-between gap-4 sm:gap-6">
            <div>
              {/* Compact Sculpted Material 3 Expressive Capability Dock */}
              <div
                className="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6"
                role="group"
                aria-label="Capability selector"
              >
                {SERVICE_ITEMS.map((item, idx) => {
                  const isSel = idx === selected;
                  const meta = SERVICE_TAB_META[idx];
                  const TabIcon = meta.Icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected(idx)}
                      aria-pressed={isSel}
                      aria-label={`Select capability ${item.num}: ${item.title}`}
                      className={`group relative w-12 h-12 sm:w-14 sm:h-14 lg:w-[60px] lg:h-[60px] flex-shrink-0 flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 ${
                        isSel ? 'scale-105' : 'hover:scale-105 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <svg
                        viewBox="0 0 1 1"
                        className={`w-full h-full drop-shadow-sm transition-transform duration-300 ${
                          isSel ? 'rotate-6' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <path
                          d={M3_COHERENT_SHAPES_UNIT[meta.shape]}
                          fill={isSel ? '#FF9B29' : '#2329A8'}
                          fillOpacity={isSel ? 1 : 0.1}
                          stroke={isSel ? '#161968' : '#2329A8'}
                          strokeWidth={isSel ? 0.04 : 0.025}
                          strokeOpacity={isSel ? 1 : 0.35}
                        />
                      </svg>
                      <span
                        className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none ${
                          isSel ? 'text-[#161968]' : 'text-[#2329A8]'
                        }`}
                      >
                        <TabIcon className="w-3.5 h-3.5 stroke-[2.3]" />
                        <span className="font-mono text-[9px] font-black leading-none mt-0.5">
                          {meta.short}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                {active.title}
              </h3>
              <p className="text-sm sm:text-lg lg:text-xl text-[#2329A8]/85 mt-3 sm:mt-4 leading-relaxed max-w-xl">
                {active.summary}
              </p>
              <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#2329A8]/65 mt-4">
                {active.scope}
              </p>
            </div>

            {/* Interactive <SlideCommit /> Action Slider */}
            <div className="w-full pt-1 flex justify-start">
              <SlideCommit
                label="Slide to Start Project"
                doneLabel="Let's Build!"
                trackColor="#161968"
                handleColor="#FF9B29"
                successColor="#22c55e"
                width={420}
                height={58}
                radius={29}
                className="max-w-full"
                onConfirm={() => onJumpToSlide(6)}
                holdMs={1200}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamSlideContent({ isActive = true }: { isActive?: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const maker = TEAM_PUZZLE_MAKERS[activeIdx] ?? TEAM_PUZZLE_MAKERS[0];

  return (
    <div className="w-full h-full lg:h-auto mx-0 px-0 flex flex-col justify-between lg:justify-center gap-3 sm:gap-5 lg:gap-6">
      <div className="px-5 sm:px-8 lg:px-14 xl:px-16 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2329A8]/75">
            03. STUDIO TEAM
          </span>
          <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2329A8] mt-1">
            Built directly with the makers.
          </h2>
        </div>

        <Link
          href="/team"
          className="m3-btn-primary group min-h-[46px] lg:min-h-[54px] pl-5 pr-2.5 py-2 bg-[#2329A8] text-[#F2E7E1] hover:bg-[#161968] font-bold text-xs sm:text-sm lg:text-base inline-flex items-center gap-3"
        >
          <span>Full Team &amp; Roster</span>
          <span className="w-7 h-7 lg:w-8 lg:h-8 rounded-[9px] bg-[#FF9B29] text-[#2329A8] flex items-center justify-center">
            <ArrowRight className="w-4 h-4 stroke-[2.4]" />
          </span>
        </Link>
      </div>

      {/* Edge-to-Edge React Bits <GradientBlinds /> Showcase + 4-Piece Interlocking M3 Team Puzzle */}
      <div
        data-team-blinds-band
        className="relative w-full overflow-hidden bg-[#161968] text-[#F2E7E1] border-y-2 border-[#111457]"
      >
        <div className="absolute inset-0 z-0">
          <GradientBlinds
            gradientColors={['#161968', '#2329A8', '#FF9B29', '#161968']}
            angle={20}
            blindCount={16}
            blindMinWidth={60}
            spotlightRadius={0.55}
            shine={0.44}
            relief={0.55}
            glow={0.42}
            sway={0.38}
            hoverTilt={0.6}
            clickEffect="ripple"
            noise={0.22}
            intro={false}
            paused={!isActive}
          />
          <div
            className="absolute inset-0 bg-[#161968]/42 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-16 py-5 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
          {/* Left Readout Card + Animated Mascot Landing Marker */}
          <div className="lg:col-span-5 relative rounded-[24px] sm:rounded-[30px] bg-[#161968]/82 backdrop-blur-md border border-[#F2E7E1]/22 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-4 shadow-xl">
            <div
              data-mascot-marker="4"
              className="flex absolute right-4 top-4 sm:right-6 sm:top-6 w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl"
              aria-hidden="true"
            />

            <div className="pr-16 sm:pr-28 lg:pr-32">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF9B29]">
                COLLECTIVE · {maker.code} / 04
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] mt-1.5 leading-tight">
                {maker.name}
              </h3>
              <div className="font-mono text-xs sm:text-sm font-bold text-[#FF9B29] mt-1">
                {maker.role} · {maker.stack}
              </div>
              <p className="text-xs sm:text-base text-[#F2E7E1]/88 mt-3 leading-relaxed">
                {maker.bio}
              </p>
            </div>

            <div className="border-t border-[#F2E7E1]/18 pt-3 sm:pt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#F2E7E1]/80">
              <span>Vishnu Vardhan M · @Rythamo8055</span>
              <span className="text-[#FF9B29] font-bold">Tap puzzle piece &rarr;</span>
            </div>
          </div>

          {/* Right: 4-Piece Interlocking Official M3 Shapes Team Puzzle */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <TeamM3Puzzle
              activeIndex={activeIdx}
              onSelectMaker={(idx) => setActiveIdx(idx)}
              compact={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkShowcaseSlideContent({
  onWorkProjectChange,
  isActive = true,
}: Pick<SlideDeckContentProps, 'onWorkProjectChange'> & { isActive?: boolean }) {
  const [idx, setIdx] = useState(0);
  const current = SHOWCASE_ITEMS[idx];

  const rawId = useId();
  const clipId = `work-m3-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const clipPathNodeRef = useRef<SVGPathElement>(null);
  const outlinePathNodeRef = useRef<SVGPathElement>(null);
  const stageScaleRef = useRef<HTMLDivElement>(null);
  const prevShapeRef = useRef<M3MorphShapeId>(SHOWCASE_ITEMS[0].m3Shape);
  const prevIdxRef = useRef(0);

  const initialPaths = useMemo(
    () => buildShowcaseMorphPaths(SHOWCASE_ITEMS[0].m3Shape, SHOWCASE_ITEMS[0].m3Shape, 1, 0),
    []
  );

  // Authentic Material 3 Expressive spring morph whenever active project changes
  useEffect(() => {
    const targetShape = SHOWCASE_ITEMS[idx].m3Shape;
    const fromShape = prevShapeRef.current;
    const dir = idx >= prevIdxRef.current ? 1 : -1;
    prevShapeRef.current = targetShape;
    prevIdxRef.current = idx;

    const clipEl = clipPathNodeRef.current;
    const outlineEl = outlinePathNodeRef.current;
    if (!clipEl || !outlineEl) return undefined;

    if (fromShape === targetShape) {
      const staticPaths = buildShowcaseMorphPaths(targetShape, targetShape, 1, 0);
      clipEl.setAttribute('d', staticPaths.unitClipPathD);
      outlineEl.setAttribute('d', staticPaths.outline1000D);
      return undefined;
    }

    const proxy = { t: 0 };
    const tween = gsap.to(proxy, {
      t: 1,
      duration: 0.72,
      ease: 'power2.inOut',
      onUpdate: () => {
        const next = buildShowcaseMorphPaths(fromShape, targetShape, proxy.t, dir * 24);
        clipEl.setAttribute('d', next.unitClipPathD);
        outlineEl.setAttribute('d', next.outline1000D);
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
  }, [idx]);

  const menuItems: FlowingMenuItem[] = useMemo(
    () =>
      SHOWCASE_ITEMS.map((item) => ({
        text: item.title,
        marquee: item.marquee,
        meta: item.meta,
        image: item.image,
      })),
    []
  );

  const selectProject = (nextIdx: number) => {
    setIdx((prev) => {
      if (prev !== nextIdx) onWorkProjectChange?.(nextIdx);
      return nextIdx;
    });
  };

  return (
    <div className="w-full mx-0 pl-5 sm:pl-8 lg:pl-14 xl:pl-16 pr-0 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-center overflow-x-clip overflow-y-visible">
      {/* Left: Prominent 'Selected Work' Heading + Borderless FlowingMenu */}
      <div className="lg:col-span-6 pr-5 sm:pr-8 lg:pr-0 flex flex-col gap-3 sm:gap-5 text-[#2329A8]">
        <div>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.98]">
            Selected Work
          </h2>
        </div>

        {/* Borderless FlowingMenu sitting flush on the Khadi surface */}
        <div className="w-full h-[240px] sm:h-[340px] lg:h-[420px]">
          <FlowingMenu
            items={menuItems}
            speed={66}
            direction="left"
            followCursor={0.42}
            duration={0.48}
            stretch={0.62}
            magnet={0.28}
            bandInset={6}
            bandRadius={14}
            bgColor="transparent"
            textColor="#2329A8"
            marqueeBgColor="#161968"
            marqueeTextColor="#FF9B29"
            borderColor="rgba(35, 41, 168, 0.2)"
            dividers={true}
            dimInactive={false}
            align="left"
            showIndex={true}
            showArrow={true}
            imageShape="rounded"
            intro={false}
            activeIndex={idx}
            ariaLabel="Selected studio work"
            onItemHover={(_, i) => selectProject(i)}
            onItemClick={(_, i) => selectProject(i)}
          />
        </div>
      </div>

      {/* Right: Enlarged Right-Bleed (>=30%) Morphing M3 Expressive Stage + Heatwave + White Mascot */}
      <div className="lg:col-span-6 pr-5 sm:pr-8 lg:pr-0 relative flex flex-col items-end justify-center overflow-visible">
        {/* ObjectBoundingBox SVG clip definition for dynamic M3 shape morphing */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path ref={clipPathNodeRef} d={initialPaths.unitClipPathD} />
            </clipPath>
          </defs>
        </svg>

        <div
          ref={stageScaleRef}
          className="relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-none lg:w-[780px] xl:w-[880px] lg:translate-x-[32%] aspect-square flex items-center justify-center mx-auto lg:mx-0"
        >
          {/* Visually Centered Enlarged Landing Waypoint inside Visible Portion of Right-Bleed Heatwave Stage */}
          <div
            data-mascot-marker="5"
            className="flex absolute inset-0 m-auto lg:-translate-x-[16%] w-36 h-36 sm:w-56 sm:h-56 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full pointer-events-none z-30"
            aria-hidden="true"
          />

          {/* Pure Unobstructed React Bits Heatwave Inside Crisp Morphing M3 Silhouette */}
          <div
            data-work-m3-stage
            data-work-shape={current.m3Shape}
            className="w-full h-full relative overflow-hidden"
            style={{
              backgroundColor: current.heatBg,
              clipPath: `url(#${clipId})`,
            }}
          >
            <Heatwave
              colors={current.heatColors}
              backgroundColor={current.heatBg}
              source={current.heatSource}
              spacing={0.95}
              spread={1.32}
              stretch={1.06}
              sharpness={1.02}
              heat={1.32}
              fill={0.5}
              haze={0.44}
              shimmer={0.18}
              speed={1.25}
              grain={0.16}
              intro={false}
              mouseInteraction={true}
              clickWave={true}
              paused={!isActive}
            />
          </div>

          {/* Crisp Non-Scaling M3 Morphing Outline Frame */}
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
    </div>
  );
}

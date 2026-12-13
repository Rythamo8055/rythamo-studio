'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import BrandLockupHero from '@/components/BrandLockupHero';
import HeroDiagonalMatrix from '@/components/HeroDiagonalMatrix';
import PushpaMascot from '@/components/PushpaMascot';
import {
  OriginStorySlideContent,
  ServicesSlideContent,
  TeamSlideContent,
  WorkShowcaseSlideContent,
} from '@/components/SlideSections';
import ClosingSlideContent from '@/components/ClosingSlideContent';
import { buildMorphingMascotState } from '@/lib/m3MorphShapes';
import {
  MASCOT_STYLE_OPTIONS,
  type MascotExpression,
  type MascotStyleVariant,
  type MascotSurface,
} from '@/lib/mascotTypes';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, ScrollToPlugin, useGSAP);

const SLIDE_COUNT = 7;
const SCROLL_VH_PER_SLIDE = 1.48;
const WHEEL_DRAG_GAIN = 0.34;
const MAX_WHEEL_IMPULSE = 88;
const DRAG_FOLLOW_RATE = 4.6;

const SLIDE_META: {
  id: string;
  label: string;
  surface: MascotSurface;
  expression: MascotExpression;
}[] = [
  { id: 'top', label: 'Hero', surface: 'indigo', expression: 'happy' },
  { id: 'contents', label: 'Contents', surface: 'indigo', expression: 'happy' },
  { id: 'story', label: 'Origin Story', surface: 'indigo', expression: 'delight' },
  { id: 'services', label: 'Services', surface: 'indigo', expression: 'excited' },
  { id: 'team', label: 'Studio Team', surface: 'indigo', expression: 'happy' },
  { id: 'work', label: 'Work Showcase', surface: 'indigo', expression: 'excited' },
  { id: 'contact-cta', label: 'Contact', surface: 'indigo', expression: 'wink' },
];

const CHAPTERS: {
  num: string;
  label: string;
  sub: string;
  slideIdx: number;
  exp: MascotExpression;
}[] = [
  {
    num: '01.',
    label: 'WHY RYTHAMO',
    sub: 'Digitizing Indian businesses with coherent rhythm',
    slideIdx: 2,
    exp: 'delight',
  },
  {
    num: '02.',
    label: 'SERVICES',
    sub: 'Mobile apps, Next.js sites, M3 motion & applied AI',
    slideIdx: 3,
    exp: 'wink',
  },
  {
    num: '03.',
    label: 'THE TEAM',
    sub: 'Founding builders & specialist collaborator collective',
    slideIdx: 4,
    exp: 'happy',
  },
  {
    num: '04.',
    label: 'SELECTED WORK',
    sub: 'Google Play releases, EdTech delivery & showcase slots',
    slideIdx: 5,
    exp: 'excited',
  },
];

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return typeof window !== 'undefined' ? window.matchMedia(REDUCED_MOTION_QUERY).matches : false;
}

export default function RythamoSlideStoryPage() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [mascotStyle, setMascotStyle] = useState<MascotStyleVariant>('outline');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isNearStory, setIsNearStory] = useState(false);
  const [isNearServices, setIsNearServices] = useState(false);
  const [isNearTeam, setIsNearTeam] = useState(false);
  const [isNearWork, setIsNearWork] = useState(false);
  const [isNearClose, setIsNearClose] = useState(false);
  const [tocHoverExp, setTocHoverExp] = useState<MascotExpression | null>(null);
  const [workTrickNonce, setWorkTrickNonce] = useState(0);
  const isReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const pinWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const trickLayerRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const cancelWheelDragRef = useRef<(() => void) | null>(null);
  const storyFloatProgressRef = useRef<((progress: number) => void) | null>(null);
  const activeSlideRef = useRef(0);
  const nearFlagsRef = useRef({ story: false, services: false, team: false, work: false, close: false });
  const morphNodesRef = useRef<{
    rotGroup: SVGGElement | null;
    faceGroup: SVGGElement | null;
    morphPaths: NodeListOf<SVGPathElement> | null;
  }>({ rotGroup: null, faceGroup: null, morphPaths: null });

  const handleWorkProjectChange = useCallback(() => {
    setWorkTrickNonce((n) => n + 1);
  }, []);

  const cycleMascotStyle = useCallback(() => {
    setMascotStyle((prev) => {
      const idx = MASCOT_STYLE_OPTIONS.findIndex((o) => o.id === prev);
      return MASCOT_STYLE_OPTIONS[(idx + 1) % MASCOT_STYLE_OPTIONS.length].id;
    });
  }, []);

  const syncMorphAtProgress = useCallback((p: number) => {
    const exact = p * (SLIDE_COUNT - 1);
    const nearest = Math.round(exact);
    if (nearest !== activeSlideRef.current) {
      activeSlideRef.current = nearest;
      setActiveSlide(nearest);
    }

    const wantStory = Math.abs(exact - 2) < 0.96;
    if (wantStory !== nearFlagsRef.current.story) {
      nearFlagsRef.current.story = wantStory;
      setIsNearStory(wantStory);
    }
    const wantServices = Math.abs(exact - 3) < 0.96;
    if (wantServices !== nearFlagsRef.current.services) {
      nearFlagsRef.current.services = wantServices;
      setIsNearServices(wantServices);
    }
    const wantTeam = Math.abs(exact - 4) < 0.96;
    if (wantTeam !== nearFlagsRef.current.team) {
      nearFlagsRef.current.team = wantTeam;
      setIsNearTeam(wantTeam);
    }
    const wantWork = Math.abs(exact - 5) < 0.96;
    if (wantWork !== nearFlagsRef.current.work) {
      nearFlagsRef.current.work = wantWork;
      setIsNearWork(wantWork);
    }
    const wantClose = Math.abs(exact - 6) < 0.96;
    if (wantClose !== nearFlagsRef.current.close) {
      nearFlagsRef.current.close = wantClose;
      setIsNearClose(wantClose);
    }

    const storyFloatU = Math.max(0, Math.min(1, (exact - 1.02) / 0.88));
    storyFloatProgressRef.current?.(storyFloatU);

    const mascot = mascotRef.current;
    if (!mascot) return;

    // Hidden inside `>_` on Hero rest (exact=0), popping into view as user begins scrolling
    const revealAlpha = exact >= 0.22 ? 1 : Math.max(0, (exact - 0.015) / 0.205);
    mascot.style.opacity = `${revealAlpha.toFixed(3)}`;
    mascot.style.pointerEvents = revealAlpha > 0.2 ? 'auto' : 'none';

    let nodes = morphNodesRef.current;
    if (!nodes.rotGroup || !nodes.rotGroup.isConnected) {
      nodes = {
        rotGroup: mascot.querySelector<SVGGElement>('[data-mascot-morph-rotate]'),
        faceGroup: mascot.querySelector<SVGGElement>('[data-mascot-morph-face]'),
        morphPaths: mascot.querySelectorAll<SVGPathElement>('[data-mascot-morph-path]'),
      };
      morphNodesRef.current = nodes;
    }
    const { rotGroup, faceGroup, morphPaths } = nodes;

    // Settle back into crisp canonical Flower silhouette when aligned with a slide
    if (Math.abs(exact - nearest) < 0.005) {
      const { pathD } = buildMorphingMascotState(1, 0);
      morphPaths?.forEach((el) => el.setAttribute('d', pathD));
      rotGroup?.setAttribute('transform', 'rotate(0 160 160)');
      faceGroup?.setAttribute('transform', 'rotate(0 160 160) scale(1)');
      return;
    }

    const segIdx = Math.min(SLIDE_COUNT - 1, Math.max(1, Math.floor(exact) + 1));
    const localU = exact - Math.floor(exact);
    const { pathD, bodyRotateDeg } = buildMorphingMascotState(segIdx, localU);
    morphPaths?.forEach((el) => el.setAttribute('d', pathD));
    rotGroup?.setAttribute('transform', `rotate(${bodyRotateDeg.toFixed(1)} 160 160)`);

    const faceWobble = Math.sin(localU * Math.PI) * 7;
    const scaleBoost = 1 + Math.sin(localU * Math.PI) * 0.14;
    faceGroup?.setAttribute(
      'transform',
      `translate(160 160) rotate(${faceWobble.toFixed(1)}) scale(${scaleBoost.toFixed(3)}) translate(-160 -160)`
    );
  }, []);

  const jumpToSlide = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(SLIDE_COUNT - 1, idx));
      cancelWheelDragRef.current?.();
      if (isReduced) {
        const el = document.querySelector<HTMLElement>(`[data-slide="${clamped}"]`);
        el?.scrollIntoView({ behavior: 'auto' });
        return;
      }
      const st = stRef.current;
      if (!st) return;
      const targetY = st.start + (clamped / (SLIDE_COUNT - 1)) * (st.end - st.start);
      gsap.to(window, {
        duration: 0.9,
        scrollTo: { y: targetY, autoKill: true },
        ease: 'power3.inOut',
      });
    },
    [isReduced]
  );

  useGSAP(
    () => {
      if (isReduced) return;
      const stage = stageRef.current;
      const pinWrap = pinWrapRef.current;
      const mascot = mascotRef.current;
      if (!stage || !pinWrap || !mascot) return;

      const buildDeck = () => {
        if (stRef.current) {
          stRef.current.kill();
          stRef.current = null;
        }
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }

        const slides = gsap.utils.toArray<HTMLElement>('[data-slide]', stage);
        gsap.set(slides, { clearProps: 'transform,yPercent' });
        gsap.set(mascot, { clearProps: 'x,y,scale,rotation' });

        const stageRect = stage.getBoundingClientRect();
        const mSize = mascot.offsetWidth || 88;
        const half = mSize / 2;

        // Measure exact waypoint centers inside 100dvh stage; Slide 0 anchors right on `>_` in `Rythamo >_ STUDIO`
        const points: { x: number; y: number }[] = [];
        for (let i = 0; i < SLIDE_COUNT; i++) {
          const marker =
            i === 0
              ? stage.querySelector<Element>('[data-hero-role="cli-chevron"]') ||
                stage.querySelector<HTMLElement>('[data-mascot-marker="0"]')
              : stage.querySelector<HTMLElement>(`[data-mascot-marker="${i}"]`);
          if (marker) {
            const r = marker.getBoundingClientRect();
            points.push({
              x: r.left - stageRect.left + r.width / 2 - half,
              y: r.top - stageRect.top + r.height / 2 - half,
            });
          } else {
            points.push({ x: stageRect.width * 0.8 - half, y: stageRect.height * 0.25 - half });
          }
        }

        const isMobile = window.innerWidth < 640;
        const scaleXYForSlide = (idx: number): { sx: number; sy: number } => {
          if (idx === 0) return { sx: 0.28, sy: 0.28 };
          if (idx === 1) {
            const s1 = isMobile ? 3.35 : 2.75;
            return { sx: s1, sy: s1 };
          }
          if (idx === 2) {
            const s2 = isMobile ? 2.0 : 2.35;
            return { sx: s2, sy: s2 };
          }
          if (idx === 5) {
            const s5 = isMobile ? 2.55 : 2.95;
            return { sx: s5, sy: s5 };
          }
          return { sx: 1, sy: 1 };
        };

        const s0 = scaleXYForSlide(0);
        gsap.set(mascot, { x: points[0].x, y: points[0].y, scaleX: s0.sx, scaleY: s0.sy });
        gsap.set(slides.slice(1), { yPercent: 100 });

        // Weighted continuous scroll distance (~148vh per transition + viscous wheel drag)
        const tl = gsap.timeline({
          onUpdate: () => {
            syncMorphAtProgress(tl.progress());
          },
          scrollTrigger: {
            trigger: pinWrap,
            start: 'top top',
            end: () => `+=${(SLIDE_COUNT - 1) * Math.round(window.innerHeight * SCROLL_VH_PER_SLIDE)}`,
            pin: stage,
            pinSpacing: true,
            scrub: 1.35,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (value: number) => {
                const steps = SLIDE_COUNT - 1;
                const scaled = value * steps;
                const nearest = Math.round(scaled) / steps;
                if (Math.abs(scaled - Math.round(scaled)) < 0.08) return nearest;
                const frac = scaled - Math.floor(scaled);
                const dir = stRef.current?.direction ?? 1;
                if (dir > 0 && frac > 0.2) return Math.min(1, Math.ceil(scaled) / steps);
                if (dir < 0 && frac < 0.8) return Math.max(0, Math.floor(scaled) / steps);
                return nearest;
              },
              directional: false,
              inertia: false,
              delay: 0.18,
              duration: { min: 0.35, max: 0.72 },
              ease: 'power3.out',
            },
            onUpdate: (self) => {
              const nearest = Math.round(self.progress * (SLIDE_COUNT - 1));
              if (nearest !== activeSlideRef.current) {
                activeSlideRef.current = nearest;
                setActiveSlide(nearest);
              }
            },
          },
        });

        stRef.current = tl.scrollTrigger ?? null;
        tlRef.current = tl;

        for (let i = 1; i < SLIDE_COUNT; i++) {
          tl.to(
            slides[i],
            {
              yPercent: 0,
              duration: 1,
              ease: 'none',
            },
            i - 1
          );

          const prev = points[i - 1];
          const curr = points[i];
          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          const dist = Math.hypot(dx, dy) || 1;
          const swing = (i % 2 === 0 ? 1 : -1) * Math.min(84, dist * 0.22);
          const mid = {
            x: (prev.x + curr.x) / 2 + (-dy / dist) * swing,
            y: (prev.y + curr.y) / 2 + (dx / dist) * swing,
          };
          const targetScale = scaleXYForSlide(i);

          tl.to(
            mascot,
            {
              duration: 1,
              ease: 'none',
              scaleX: targetScale.sx,
              scaleY: targetScale.sy,
              motionPath: {
                path: [prev, mid, curr],
                curviness: 1.5,
              },
            },
            i - 1
          );
        }

        syncMorphAtProgress(tl.progress());
      };

      buildDeck();

      // Hash entry support (e.g., returning from /team#services -> /#services)
      if (typeof window !== 'undefined' && window.location.hash) {
        const targetId = window.location.hash.slice(1);
        const foundIdx = SLIDE_META.findIndex((s) => s.id === targetId);
        if (foundIdx > 0 && stRef.current) {
          const targetY =
            stRef.current.start + (foundIdx / (SLIDE_COUNT - 1)) * (stRef.current.end - stRef.current.start);
          window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        }
      }

      let lastW = window.innerWidth;
      let lastH = window.innerHeight;
      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (w === lastW && Math.abs(h - lastH) < 60) return;
        lastW = w;
        lastH = h;
        buildDeck();
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', onResize);

      // Non-blocking viscous wheel drag so scrolling feels physical and weighted instead of slippery
      let targetY = window.scrollY;
      let renderedY = window.scrollY;
      let rafId = 0;
      let lastTs = 0;
      let isDrivingScroll = false;

      const cancelWheelDrag = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderedY = window.scrollY;
        targetY = window.scrollY;
      };
      cancelWheelDragRef.current = cancelWheelDrag;

      const stepWheelDrag = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        const alpha = 1 - Math.exp(-DRAG_FOLLOW_RATE * dt);
        renderedY += (targetY - renderedY) * alpha;

        const done = Math.abs(targetY - renderedY) < 0.6;
        if (done) {
          renderedY = targetY;
        }

        isDrivingScroll = true;
        window.scrollTo({ top: renderedY, behavior: 'instant' as ScrollBehavior });
        ScrollTrigger.update();
        isDrivingScroll = false;

        if (done) {
          rafId = 0;
          return;
        }
        rafId = window.requestAnimationFrame(stepWheelDrag);
      };

      const canScrollInner = (node: HTMLElement | null, deltaY: number): boolean => {
        let cur = node;
        while (cur && cur !== stage && cur !== document.body) {
          if (cur.scrollHeight > cur.clientHeight + 2) {
            const ov = window.getComputedStyle(cur).overflowY;
            if (ov === 'auto' || ov === 'scroll') {
              if (deltaY > 0 && cur.scrollTop + cur.clientHeight < cur.scrollHeight - 1) return true;
              if (deltaY < 0 && cur.scrollTop > 1) return true;
            }
          }
          cur = cur.parentElement;
        }
        return false;
      };

      const onWheelDrag = (e: WheelEvent) => {
        if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) < 0.1) return;
        if (!stRef.current) return;
        if (canScrollInner(e.target as HTMLElement | null, e.deltaY)) return;

        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (maxScroll <= 0) return;

        const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
        const rawDelta = e.deltaY * unitScale;
        const impulse = Math.max(
          -MAX_WHEEL_IMPULSE,
          Math.min(MAX_WHEEL_IMPULSE, rawDelta * WHEEL_DRAG_GAIN)
        );

        gsap.killTweensOf(window);
        if (!rafId) {
          renderedY = window.scrollY;
          targetY = window.scrollY;
          lastTs = performance.now();
        }
        targetY = Math.max(0, Math.min(maxScroll, targetY + impulse));
        e.preventDefault();

        if (!rafId) {
          rafId = window.requestAnimationFrame(stepWheelDrag);
        }
      };

      const onExternalScroll = () => {
        if (isDrivingScroll || rafId) return;
        renderedY = window.scrollY;
        targetY = window.scrollY;
      };

      window.addEventListener('wheel', onWheelDrag, { passive: false });
      window.addEventListener('scroll', onExternalScroll, { passive: true });

      return () => {
        cancelWheelDrag();
        cancelWheelDragRef.current = null;
        window.removeEventListener('wheel', onWheelDrag);
        window.removeEventListener('scroll', onExternalScroll);
        window.removeEventListener('resize', onResize);
        if (stRef.current) {
          stRef.current.kill();
          stRef.current = null;
        }
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }
      };
    },
    { scope: pinWrapRef, dependencies: [isReduced, syncMorphAtProgress] }
  );

  // Sync mascot contour when style or settled slide changes
  useEffect(() => {
    morphNodesRef.current = { rotGroup: null, faceGroup: null, morphPaths: null };
    if (isReduced || !tlRef.current) return;
    syncMorphAtProgress(tlRef.current.progress());
  }, [mascotStyle, isReduced, syncMorphAtProgress]);

  // Perform playful tricks atop the Heatwave showcase stage on Slide 5
  useEffect(() => {
    const el = trickLayerRef.current;
    if (!el) return;
    gsap.killTweensOf(el);

    if (isReduced || activeSlide !== 5) {
      gsap.set(el, { clearProps: 'x,y,rotation,scaleX,scaleY' });
      return;
    }

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.8 });
    tl.to(el, {
      y: -26,
      rotation: 360,
      scaleX: 0.94,
      scaleY: 1.08,
      duration: 0.56,
      ease: 'power2.out',
    })
      .to(el, {
        y: 0,
        scaleX: 1.14,
        scaleY: 0.86,
        duration: 0.14,
        ease: 'power2.in',
      })
      .to(el, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.34,
        ease: 'elastic.out(1.15, 0.45)',
      })
      .to(el, { y: -14, rotation: 346, duration: 0.22, ease: 'power2.out' }, '+=0.32')
      .to(el, { y: 0, rotation: 372, duration: 0.24, ease: 'bounce.out' })
      .to(el, { y: -10, rotation: 354, duration: 0.2, ease: 'power2.out' }, '+=0.25')
      .to(el, { y: 0, rotation: 360, duration: 0.22, ease: 'power2.out' });

    return () => {
      tl.kill();
    };
  }, [activeSlide, workTrickNonce, isReduced]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName)) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        jumpToSlide(activeSlideRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        jumpToSlide(activeSlideRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToSlide(SLIDE_COUNT - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToSlide]);

  const meta = SLIDE_META[activeSlide] ?? SLIDE_META[0];
  const mascotExp: MascotExpression =
    activeSlide === 1 && tocHoverExp ? tocHoverExp : meta.expression;

  const slideBaseCls = isReduced
    ? 'relative min-h-dvh w-full flex items-center justify-center'
    : 'absolute inset-0 h-dvh w-full flex items-start sm:items-center justify-center overflow-y-auto sm:overflow-clip will-change-transform';

  const slideContainerCls = isReduced
    ? `${slideBaseCls} py-24`
    : `${slideBaseCls} pt-24 pb-6 sm:pt-20 sm:pb-8`;

  return (
    <div className="relative min-h-screen w-full bg-[#2329A8] text-[#F2E7E1] selection:bg-[#FF9B29] selection:text-[#2329A8]">
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <Navbar
        mascotStyle={mascotStyle}
        onChangeMascotStyle={setMascotStyle}
        onJumpToSlide={jumpToSlide}
      />

      {/* Minimal M3 Rectangular Slide Step Indicators (Desktop Side Navigation) */}
      {!isReduced && (
        <nav
          aria-label="Slide progress"
          className="hidden sm:flex fixed right-3 lg:right-4 top-1/2 -translate-y-1/2 z-[85] flex-col gap-2"
        >
          {SLIDE_META.map((s, idx) => {
            const isCurr = idx === activeSlide;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${s.label}`}
                title={s.label}
                className={`w-2.5 rounded-[5px] transition-all cursor-pointer border ${
                  isCurr
                    ? 'h-8 bg-[#FF9B29] border-[#FF9B29]'
                    : 'h-3 bg-[#F2E7E1]/40 border-[#2329A8]/40 hover:bg-[#FF9B29]/80'
                }`}
              />
            );
          })}
        </nav>
      )}

      <main id="main-content" ref={pinWrapRef}>
        <div
          ref={stageRef}
          className={isReduced ? 'relative w-full' : 'relative h-dvh w-full overflow-clip'}
        >
          {/* ================================================================= */}
          {/* TRAVELLING M3-MORPHING STUDIO COMPANION (FLOATS ON TOP LAYER)     */}
          {/* ================================================================= */}
          {!isReduced && (
            <div
              ref={mascotRef}
              className="flex absolute left-0 top-0 z-[80] w-14 h-14 sm:w-[88px] sm:h-[88px] lg:w-[98px] lg:h-[98px] items-center justify-center"
            >
              <div
                ref={trickLayerRef}
                data-mascot-trick-layer
                className="w-full h-full flex items-center justify-center"
              >
                <PushpaMascot
                  styleVariant={mascotStyle}
                  expression={mascotExp}
                  hoverExpression="wink"
                  surface={meta.surface}
                  nonScalingStroke={true}
                  size={188}
                  className="w-full h-full"
                  label="Rythamo Studio mascot"
                  onClick={() => {
                    if (activeSlide === 5) handleWorkProjectChange();
                    else cycleMascotStyle();
                  }}
                />
              </div>
            </div>
          )}

          {/* SLIDE 0: GIANT BRAND LOCKUP HERO */}
          <section
            id="top"
            data-slide="0"
            className={`${slideContainerCls} bg-[#2329A8] text-[#F2E7E1] z-[10]`}
          >
            {/* Subtle Diagonally Moving Profile-Style Tech & Brand Icons Background */}
            <HeroDiagonalMatrix paused={activeSlide !== 0} />

            {/* Mobile-only clean unstretched peeking cheerful mascot */}
            <div
              className="sm:hidden absolute inset-x-0 bottom-0 h-[144px] overflow-hidden pointer-events-none flex items-end justify-center z-0"
              aria-hidden="true"
            >
              <div
                className="w-[224px] h-[224px] flex-shrink-0"
                style={{
                  transform: 'translateY(84px)',
                  transformOrigin: 'center center',
                }}
              >
                <PushpaMascot
                  styleVariant={mascotStyle === 'wireframe' ? 'outline' : mascotStyle}
                  expression="happy"
                  surface="indigo"
                  nonScalingStroke={true}
                  alive={true}
                  size={224}
                  className="w-full h-full"
                  label=""
                />
              </div>
            </div>

            <div className="w-full min-h-full sm:min-h-0 mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 flex flex-col justify-evenly sm:justify-center items-center text-center gap-6 sm:gap-6 lg:gap-7 relative z-10 pt-6 pb-32 sm:pt-0 sm:pb-6">
              <BrandLockupHero />

              <h1 className="text-[1.6rem] sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] max-w-5xl px-1 sm:px-0">
                Bringing global-level software to businesses in India — and teams worldwide.
              </h1>

              {/* Material 3 Expressive Architectural Button Pair (Zero Pill Capsules) */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => jumpToSlide(1)}
                  className="m3-btn-primary group min-h-[54px] lg:min-h-[58px] pl-6 pr-3 py-2 bg-[#FF9B29] text-[#161968] font-extrabold text-sm lg:text-base inline-flex items-center justify-between sm:justify-center gap-3.5 cursor-pointer"
                >
                  <span>Explore Story</span>
                  <span className="w-8 h-8 rounded-[6px] bg-[#161968] text-[#FF9B29] flex items-center justify-center">
                    <ArrowDownRight className="w-4 h-4 stroke-[2.6]" />
                  </span>
                </button>

                <Link
                  href="/team"
                  className="m3-btn-outlined min-h-[54px] lg:min-h-[58px] px-7 py-2 border-2 border-[#FF9B29]/55 bg-[#161968]/75 text-[#F2E7E1] hover:border-[#FF9B29] hover:text-[#FF9B29] font-extrabold text-sm lg:text-base inline-flex items-center justify-between sm:justify-center gap-2.5"
                >
                  <span>Meet the Team</span>
                  <ArrowRight className="w-4 h-4 text-[#FF9B29]" />
                </Link>
              </div>
            </div>
          </section>

          {/* SLIDE 1: TABLE OF CONTENTS + OPEN MASCOT STAGE */}
          <section
            id="contents"
            data-slide="1"
            className={`${slideContainerCls} bg-[#2329A8] border-t border-[#F2E7E1]/15 text-[#F2E7E1] z-[20]`}
          >
            <div className="w-full min-h-full sm:min-h-0 mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-14 items-center pb-3 sm:pb-0">
              <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-5 lg:gap-7">
                <div>
                  <div className="font-mono text-xs lg:text-sm font-bold uppercase tracking-[0.2em] text-[#FF9B29]">
                    STORY OVERVIEW
                  </div>
                  <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-1">
                    Table of Contents
                  </h2>
                </div>

                <div className="flex flex-col divide-y divide-[#F2E7E1]/15 border-y border-[#F2E7E1]/15">
                  {CHAPTERS.map((ch) => (
                    <button
                      key={ch.num}
                      type="button"
                      onClick={() => jumpToSlide(ch.slideIdx)}
                      onMouseEnter={() => setTocHoverExp(ch.exp)}
                      onMouseLeave={() => setTocHoverExp(null)}
                      className="group py-2 sm:py-3.5 lg:py-6 text-left flex items-center justify-between gap-4 hover:pl-3 transition-all cursor-pointer"
                    >
                      <div className="flex items-baseline gap-3 sm:gap-5">
                        <span className="font-mono text-xs sm:text-sm lg:text-base font-bold text-[#FF9B29]">
                          {ch.num}
                        </span>
                        <div>
                          <div className="text-base sm:text-xl lg:text-3xl font-extrabold group-hover:text-[#FF9B29]">
                            {ch.label}
                          </div>
                          <div className="text-[11px] sm:text-sm lg:text-base text-[#F2E7E1]/70">
                            {ch.sub}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-[#F2E7E1]/40 group-hover:text-[#FF9B29] flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Open Floating Mascot Stage (Generous compact hero presence on both Mobile & Desktop) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-between gap-4 sm:gap-6 lg:gap-8">
                <div
                  data-mascot-marker="1"
                  className="flex w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 items-center justify-center"
                  aria-hidden="true"
                />

                <div className="w-full pt-3 lg:pt-5 border-t border-[#F2E7E1]/15 text-center">
                  <div className="font-mono text-[11px] sm:text-xs lg:text-sm text-[#FF9B29] font-bold mb-2.5 lg:mb-3.5 uppercase">
                    Companion Mode
                  </div>

                  {/* Clean Underlined Editorial Style Switcher (No Dark Box / Pill Container!) */}
                  <div
                    role="group"
                    aria-label="Mascot visual style selector"
                    className="flex flex-wrap justify-center gap-x-4 lg:gap-x-6 gap-y-2"
                  >
                    {MASCOT_STYLE_OPTIONS.map((opt) => {
                      const active = mascotStyle === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setMascotStyle(opt.id)}
                          aria-pressed={active}
                          className={`pb-1 font-mono text-xs lg:text-sm font-bold cursor-pointer border-b-2 transition-colors whitespace-nowrap ${
                            active
                              ? 'text-[#FF9B29] border-[#FF9B29]'
                              : 'text-[#F2E7E1]/75 border-transparent hover:text-[#FFFFFF] hover:border-[#F2E7E1]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SLIDE 2: 01. WHY RYTHAMO ORIGIN STORY (KHADI) */}
          <section
            id="story"
            data-slide="2"
            className={`${slideContainerCls} bg-[#F2E7E1] z-[30]`}
          >
            <OriginStorySlideContent
              isActive={isNearStory}
              storyProgressRef={storyFloatProgressRef}
            />
          </section>

          {/* SLIDE 3: 02. SERVICES WE PROVIDE (INDIGO) */}
          <section
            id="services"
            data-slide="3"
            className={`${slideBaseCls} ${
              isReduced ? 'py-24' : 'pt-24 pb-0 sm:pt-20 lg:pb-8'
            } bg-[#2329A8] z-[40]`}
          >
            <ServicesSlideContent onJumpToSlide={jumpToSlide} isActive={isNearServices} />
          </section>

          {/* SLIDE 4: 03. DEDICATED TEAM SECTION (EDGE-TO-EDGE GRADIENT BLINDS + M3 PUZZLE) */}
          <section
            id="team"
            data-slide="4"
            className={`${slideContainerCls} bg-[#F2E7E1] z-[50]`}
          >
            <TeamSlideContent isActive={isNearTeam} />
          </section>

          {/* SLIDE 5: 04. SELECTED WORK SHOWCASE (FLOWING MENU + HEATWAVE + MASCOT TRICKS) */}
          <section
            id="work"
            data-slide="5"
            className={`${slideContainerCls} bg-[#F2E7E1] border-t border-[#2329A8]/10 z-[60]`}
          >
            <WorkShowcaseSlideContent
              onWorkProjectChange={handleWorkProjectChange}
              isActive={isNearWork}
            />
          </section>

          {/* SLIDE 6: CLOSING CTA & FOOTER */}
          <section
            id="contact-cta"
            data-slide="6"
            className={`${slideBaseCls} bg-[#2329A8] z-[70]`}
          >
            <ClosingSlideContent isActive={isNearClose} />
          </section>
        </div>
      </main>
    </div>
  );
}

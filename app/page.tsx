'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import BrandLockupHero from '@/components/BrandLockupHero';
import PushpaMascot from '@/components/PushpaMascot';
import {
  OriginStorySlideContent,
  ServicesSlideContent,
  TeamSlideContent,
  WorkShowcaseSlideContent,
} from '@/components/SlideSections';
import ClosingSlideContent from '@/components/ClosingSlideContent';
import { TECH_LOGO_TILES } from '@/lib/techLogos';
import {
  MASCOT_STYLE_OPTIONS,
  type MascotExpression,
  type MascotStyleVariant,
  type MascotSurface,
} from '@/lib/mascotTypes';

const DomeGallery = dynamic(() => import('@/components/DomeGallery'), { ssr: false });
const PixelBlast = dynamic(() => import('@/components/PixelBlast'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, ScrollToPlugin, useGSAP);

const SLIDE_COUNT = 7;
const SCROLL_VH_PER_SLIDE = 1.42;
const WHEEL_DRAG_GAIN = 0.64;
const MAX_WHEEL_IMPULSE = 148;
const DRAG_FOLLOW_RATE = 7.2;

const SLIDE_META: {
  id: string;
  label: string;
  surface: MascotSurface;
  expression: MascotExpression;
}[] = [
  { id: 'top', label: 'Hero', surface: 'indigo', expression: 'happy' },
  { id: 'stack', label: 'Tech Stack', surface: 'indigo', expression: 'happy' },
  { id: 'story', label: 'Origin Story', surface: 'indigo', expression: 'delight' },
  { id: 'services', label: 'Services', surface: 'indigo', expression: 'excited' },
  { id: 'team', label: 'Studio Team', surface: 'indigo', expression: 'happy' },
  { id: 'work', label: 'Work Showcase', surface: 'indigo', expression: 'excited' },
  { id: 'contact-cta', label: 'Contact', surface: 'indigo', expression: 'wink' },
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
  const router = useRouter();
  const [showPreloader, setShowPreloader] = useState(true);
  const [mascotStyle, setMascotStyle] = useState<MascotStyleVariant>('outline');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isNearStory, setIsNearStory] = useState(false);
  const [isNearServices, setIsNearServices] = useState(false);
  const [isNearTeam, setIsNearTeam] = useState(false);
  const [isNearWork, setIsNearWork] = useState(false);
  const [isNearClose, setIsNearClose] = useState(false);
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
  const storyHighlightProgressRef = useRef<((progress: number) => void) | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);
  const nearFlagsRef = useRef({ story: false, services: false, team: false, work: false, close: false });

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
    storyHighlightProgressRef.current?.(storyFloatU);
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, p)).toFixed(4)})`;
    }

    const mascot = mascotRef.current;
    if (!mascot) return;

    // Hidden inside `>_` on Hero rest (exact=0), popping into view as user begins scrolling.
    // The shared 3D mascot layer reads this element's rect + effective opacity each frame.
    const revealAlpha = exact >= 0.22 ? 1 : Math.max(0, (exact - 0.015) / 0.205);
    mascot.style.opacity = `${revealAlpha.toFixed(3)}`;
    mascot.style.pointerEvents = revealAlpha > 0.2 ? 'auto' : 'none';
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
        gsap.set(slides, { clearProps: 'transform,yPercent,scale,opacity' });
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
        // Native base box is w-48 (192px) mobile / w-72 (288px) desktop so enlarged guiding mascot scales stay <= 1.0 (zero blur)
        const scaleXYForSlide = (idx: number): { sx: number; sy: number } => {
          if (idx === 0) return { sx: isMobile ? 0.1 : 0.09, sy: isMobile ? 0.1 : 0.09 };
          if (idx === 1) {
            const s1 = isMobile ? 0.52 : 0.68;
            return { sx: s1, sy: s1 };
          }
          if (idx === 2) {
            const s2 = isMobile ? 0.52 : 0.88;
            return { sx: s2, sy: s2 };
          }
          if (idx === 3) {
            const s3 = isMobile ? 0.42 : 0.62;
            return { sx: s3, sy: s3 };
          }
          if (idx === 4) {
            const s4 = isMobile ? 0.6 : 0.94;
            return { sx: s4, sy: s4 };
          }
          if (idx === 5) {
            const s5 = isMobile ? 0.62 : 1.0;
            return { sx: s5, sy: s5 };
          }
          return { sx: isMobile ? 0.42 : 0.6, sy: isMobile ? 0.42 : 0.6 };
        };

        const s0 = scaleXYForSlide(0);
        gsap.set(mascot, { x: points[0].x, y: points[0].y, scaleX: s0.sx, scaleY: s0.sy });
        gsap.set(slides.slice(1), { yPercent: 100 });

        // Native CSS position:sticky viewport + ScrollTrigger scrub (unified idle snap runs after wheel deceleration)
        const tl = gsap.timeline({
          onUpdate: () => {
            syncMorphAtProgress(tl.progress());
          },
          scrollTrigger: {
            trigger: pinWrap,
            start: 'top top',
            end: 'bottom bottom',
            pin: false,
            scrub: 0.9,
            invalidateOnRefresh: true,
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
          // Incoming slide rises over the outgoing chapter.
          tl.to(
            slides[i],
            {
              yPercent: 0,
              duration: 1,
              ease: 'none',
            },
            i - 1
          );

          // Outgoing chapter recedes into depth instead of sitting static behind.
          tl.to(
            slides[i - 1],
            {
              scale: 0.935,
              opacity: 0.52,
              yPercent: -4.5,
              duration: 1,
              ease: 'none',
            },
            i - 1
          );

          // Inner content settles slightly slower than the sheet for layered depth.
          if (i >= 2 && i <= 5) {
            const inner = slides[i].firstElementChild as HTMLElement | null;
            if (inner) {
              tl.fromTo(
                inner,
                { yPercent: 9, scale: 1.028, opacity: 0.55 },
                {
                  yPercent: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 1,
                  ease: 'none',
                },
                i - 1
              );
            }
          }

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

      // Non-blocking viscous wheel drag + unified idle settle snap (async scrollTo-safe)
      let targetY = window.scrollY;
      let renderedY = window.scrollY;
      let lastDrivenY = window.scrollY;
      let lastDrivenAt = 0;
      let lastScrollYSeen = window.scrollY;
      let lastScrollDir = 1;
      let rafId = 0;
      let lastTs = 0;
      let snapTimer = 0;
      let isDrivingScroll = false;

      const clearSnapTimer = () => {
        if (snapTimer) {
          window.clearTimeout(snapTimer);
          snapTimer = 0;
        }
      };

      const scheduleSnap = (delayMs = 300) => {
        clearSnapTimer();
        snapTimer = window.setTimeout(() => {
          snapTimer = 0;
          if (rafId || gsap.isTweening(window)) return;
          const st = stRef.current;
          if (!st) return;
          const span = Math.max(1, st.end - st.start);
          const progress = Math.max(0, Math.min(1, (window.scrollY - st.start) / span));
          const steps = SLIDE_COUNT - 1;
          const scaled = progress * steps;
          const distToNearest = Math.abs(scaled - Math.round(scaled));
          let targetIdx = Math.round(scaled);
          if (distToNearest >= 0.05) {
            const frac = scaled - Math.floor(scaled);
            if (lastScrollDir > 0 && frac >= 0.12) targetIdx = Math.min(steps, Math.ceil(scaled));
            else if (lastScrollDir < 0 && frac <= 0.88) targetIdx = Math.max(0, Math.floor(scaled));
          }
          const snapY = st.start + (targetIdx / steps) * span;
          if (Math.abs(window.scrollY - snapY) < 2) return;
          gsap.to(window, {
            duration: 0.45,
            scrollTo: { y: snapY, autoKill: true },
            ease: 'power3.out',
          });
        }, delayMs);
      };

      const cancelWheelDrag = () => {
        clearSnapTimer();
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderedY = window.scrollY;
        targetY = window.scrollY;
        lastDrivenY = window.scrollY;
      };
      cancelWheelDragRef.current = cancelWheelDrag;

      const stepWheelDrag = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        const alpha = 1 - Math.exp(-DRAG_FOLLOW_RATE * dt);
        renderedY += (targetY - renderedY) * alpha;

        const done = Math.abs(targetY - renderedY) < 0.75;
        if (done) {
          renderedY = targetY;
        }

        isDrivingScroll = true;
        lastDrivenY = renderedY;
        lastDrivenAt = performance.now();
        window.scrollTo({ top: renderedY, behavior: 'instant' as ScrollBehavior });
        ScrollTrigger.update();
        isDrivingScroll = false;

        if (done) {
          rafId = 0;
          scheduleSnap(240);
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
        if (document.body.classList.contains('dg-scroll-lock')) {
          e.preventDefault();
          return;
        }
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
        if (impulse !== 0) lastScrollDir = impulse > 0 ? 1 : -1;

        clearSnapTimer();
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
        if (isDrivingScroll) return;
        const currY = window.scrollY;
        const dtDriven = performance.now() - lastDrivenAt;
        // Ignore asynchronous DOM scroll notifications emitted by stepWheelDrag's window.scrollTo
        if ((rafId || dtDriven < 120) && Math.abs(currY - lastDrivenY) <= 6) {
          return;
        }
        if (gsap.isTweening(window)) {
          renderedY = currY;
          targetY = currY;
          return;
        }
        if (Math.abs(currY - lastScrollYSeen) > 1) {
          lastScrollDir = currY >= lastScrollYSeen ? 1 : -1;
          lastScrollYSeen = currY;
        }
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderedY = currY;
        targetY = currY;
        scheduleSnap(320);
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

  // Sync mascot expression when style or settled slide changes
  useEffect(() => {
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
  const mascotExp: MascotExpression = meta.expression;

  const slideBaseCls = isReduced
    ? 'relative min-h-dvh w-full flex items-center justify-center'
    : 'absolute inset-0 h-dvh w-full flex items-start sm:items-center justify-center overflow-hidden will-change-transform';

  const slideContainerCls = isReduced
    ? `${slideBaseCls} py-24`
    : `${slideBaseCls} pt-[64px] pb-3 sm:pt-20 sm:pb-6`;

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

      <main
        id="main-content"
        ref={pinWrapRef}
        style={
          !isReduced
            ? { height: `calc(100dvh + ${Math.round((SLIDE_COUNT - 1) * SCROLL_VH_PER_SLIDE * 100)}svh)` }
            : undefined
        }
      >
        <div
          ref={stageRef}
          className={isReduced ? 'relative w-full' : 'fixed inset-0 z-[10] w-full h-dvh overflow-clip'}
        >
          {/* ================================================================= */}
          {/* TRAVELLING M3-MORPHING STUDIO COMPANION (RETINA BASE <= 1x SCALE) */}
          {/* ================================================================= */}
          {!isReduced && (
            <div
              ref={mascotRef}
              data-mascot-fit="true"
              className="flex absolute left-0 top-0 z-[80] w-48 h-48 sm:w-72 sm:h-72 items-center justify-center pointer-events-none"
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
                  alive={true}
                  size={320}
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
            {/* Calm Interactive React Bits <PixelBlast /> in Rythamo Palette */}
            <div className="pointer-events-none absolute inset-0 z-0 opacity-75" aria-hidden="true">
              <PixelBlast
                variant="square"
                pixelSize={5}
                color="#4B53E8"
                accentColor="#FF9B29"
                patternScale={2.4}
                patternDensity={0.55}
                softness={0.82}
                smoothing={1}
                glow={0.12}
                twinkle={0.03}
                speed={0.08}
                drift={0.03}
                hoverEffect="reveal"
                hoverRadius={130}
                enableRipples={false}
                edgeFade={0.36}
                intro={false}
                transparent={true}
                dpr={1}
                paused={activeSlide > 1}
              />
            </div>

            {/* Mobile-only clean unstretched peeking cheerful mascot */}
            <div
              className="sm:hidden absolute inset-x-0 bottom-0 h-[108px] overflow-hidden pointer-events-none flex items-end justify-center z-0"
              aria-hidden="true"
            >
              <div
                className="w-[184px] h-[184px] flex-shrink-0"
                style={{
                  transform: 'translateY(76px)',
                  transformOrigin: 'center center',
                }}
              >
                <PushpaMascot
                  styleVariant={mascotStyle === 'wireframe' ? 'outline' : mascotStyle}
                  expression="happy"
                  surface="indigo"
                  nonScalingStroke={true}
                  alive={false}
                  size={224}
                  className="w-full h-full"
                  label=""
                />
              </div>
            </div>

            <div className="w-full h-full sm:h-auto mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 flex flex-col justify-evenly sm:justify-center items-center text-center gap-3.5 sm:gap-6 lg:gap-7 relative z-10 pt-2 pb-24 sm:pt-0 sm:pb-6">
              <BrandLockupHero />

              <h1 className="text-[1.6rem] sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] max-w-5xl px-1 sm:px-0">
                <span className="sr-only">Rythamo Studio &mdash; </span>
                Bringing global-level software to businesses in India — and teams worldwide.
              </h1>

              {/* Dual React Bits <SlideCommit /> Navigation Sliders */}
              <div
                data-hero-slide-commits
                className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
              >
                <SlideCommit
                  label="Slide to Story"
                  doneLabel="Opening..."
                  trackColor="#FF9B29"
                  handleColor="#161968"
                  labelColor="#161968"
                  successColor="#22c55e"
                  width={224}
                  height={54}
                  radius={27}
                  holdMs={800}
                  onConfirm={() => jumpToSlide(1)}
                  className="shadow-[0_12px_30px_rgba(17,20,87,0.28)]"
                />

                <SlideCommit
                  label="Slide to Meet Team"
                  doneLabel="Opening..."
                  trackColor="#161968"
                  handleColor="#FF9B29"
                  labelColor="#F2E7E1"
                  successColor="#22c55e"
                  width={238}
                  height={54}
                  radius={27}
                  holdMs={800}
                  onConfirm={() => router.push('/team')}
                  className="ring-1 ring-[#FF9B29]/60 rounded-full"
                />
              </div>
            </div>
          </section>

          {/* SLIDE 1: 3D TECH & ECOSYSTEM BRAND DOME GALLERY */}
          <section
            id="stack"
            data-slide="1"
            className={`${slideBaseCls} bg-[#2329A8] border-t border-[#F2E7E1]/15 text-[#F2E7E1] z-[20] overflow-clip flex flex-col`}
          >
            {/* Large Top-Right Guiding Mascot Waypoint on Slide 1 */}
            <div
              data-mascot-marker="1"
              className="flex absolute top-[54px] right-4 sm:top-[74px] sm:right-10 lg:right-14 w-24 h-24 sm:w-44 sm:h-44 lg:w-48 lg:h-48 items-center justify-center pointer-events-none z-20"
              aria-hidden="true"
            />

            {/* Clean Dedicated Heading Above Dome (Zero Numbered Kickers, Zero Collision) */}
            <div className="relative z-10 w-full flex-shrink-0 border-b border-[#F2E7E1]/14 px-5 sm:px-8 lg:px-14 xl:px-16 pt-[66px] sm:pt-[90px] pb-3.5 sm:pb-5 pr-28 sm:pr-56">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-[#F2E7E1]">
                Our Technical Stack
              </h2>
            </div>

            {/* Interactive Monochrome 3D Hemisphere of Tech, Cloud, AI & Language Logos */}
            <div className="relative flex-1 min-h-0 w-full overflow-hidden">
              <DomeGallery
                images={TECH_LOGO_TILES}
                fit={0.64}
                fitBasis="auto"
                minRadius={280}
                maxRadius={840}
                padFactor={0.08}
                overlayBlurColor="#2329A8"
                maxVerticalRotationDeg={6}
                dragSensitivity={18}
                enlargeTransitionMs={260}
                segments={22}
                dragDampening={1.5}
                openedImageWidth="min(340px, 82vw)"
                openedImageHeight="min(340px, 82vw)"
                imageBorderRadius="20px"
                openedImageBorderRadius="26px"
                grayscale={true}
                autoRotate={activeSlide === 1}
                autoRotateSpeed={5.5}
              />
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
              storyHighlightProgressRef={storyHighlightProgressRef}
            />
          </section>

          {/* SLIDE 3: 02. SERVICES WE PROVIDE (INDIGO) */}
          <section
            id="services"
            data-slide="3"
            className={`${slideBaseCls} ${
              isReduced ? 'py-24' : 'pt-[64px] pb-0 sm:pt-20 lg:pb-8'
            } bg-[#2329A8] z-[40]`}
          >
            <ServicesSlideContent onJumpToSlide={jumpToSlide} isActive={isNearServices} />
          </section>

          {/* SLIDE 4: 03. DEDICATED TEAM SECTION (KHADI OPEN CANVAS + M3 PUZZLE) */}
          <section
            id="team"
            data-slide="4"
            className={`${slideContainerCls} bg-[#F2E7E1] z-[50]`}
          >
            <TeamSlideContent isActive={isNearTeam} mascotStyle={mascotStyle} />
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

          {/* Reading / rhythm progress line for the scroll deck */}
          {!isReduced && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[75] h-[3px] bg-[#F2E7E1]/10"
              aria-hidden="true"
            >
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-[#FF9B29]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

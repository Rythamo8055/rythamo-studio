import type { Mascot3DData, Mascot3DEngine, Mascot3DPreset } from './mascot3dEngine';

export interface MascotSlotProps {
  expression: string;
  hoverExpression?: string;
  preset: Mascot3DPreset;
  alive: boolean;
  surface: string;
  ghostWhite?: boolean;
}

interface SlotEntry {
  getProps: () => MascotSlotProps;
}

const DATA_URL = '/mascot/rythamo_mascot_data.json';
const MIN_SLOT_PX = 72;
const IDLE_FPS = 30;
const ACTIVE_FPS = 60;

const slots = new Map<HTMLElement, SlotEntry>();
const visibleSlots = new Set<HTMLElement>();

let engine: Mascot3DEngine | null = null;
let canvas: HTMLCanvasElement | null = null;
let io: IntersectionObserver | null = null;
let loading = false;
let failed = false;
let initialized = false;
let running = false;
let rafId = 0;
let lastFrame = 0;
let lastRender = 0;
let dtAccum = 0;
let activeEl: HTMLElement | null = null;
let hotUntil = 0;
let pointerClientX = -1;
let pointerClientY = -1;
let evalScheduled = false;
let resizeTimer = 0;
let initScheduled = false;
let webglSupport: boolean | null = null;

type NavigatorWithHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

function hasWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    webglSupport = Boolean(gl);
    if (gl) {
      const lose = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
      lose?.loseContext();
    }
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

function isEligibleViewport(): boolean {
  if (typeof window === 'undefined') return false;
  // Laptops / desktops get the live 3D model; phones keep the static 3D poster for speed.
  if (window.innerWidth < 768) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 2) return false;
  return hasWebGL();
}

function isEffectivelyVisible(el: HTMLElement): boolean {
  const maybeCheck = el as HTMLElement & {
    checkVisibility?: (options?: Record<string, boolean>) => boolean;
  };
  if (typeof maybeCheck.checkVisibility === 'function') {
    return maybeCheck.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
      contentVisibilityAuto: true,
    });
  }
  let cur: HTMLElement | null = el;
  while (cur && cur !== document.body) {
    const cs = window.getComputedStyle(cur);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) {
      return false;
    }
    cur = cur.parentElement;
  }
  return true;
}

interface Candidate {
  el: HTMLElement;
  props: MascotSlotProps;
  rect: DOMRect;
  score: number;
}

function getMeasureRect(el: HTMLElement): DOMRect {
  // Slots inside a rotating/trick wrapper can opt into an untransformed parent box
  // (e.g. the homepage GSAP travel box) so the 3D mascot does not grow with AABB rotation.
  const fitEl = el.closest('[data-mascot-fit]') as HTMLElement | null;
  return (fitEl ?? el).getBoundingClientRect();
}

function isCoveredByAnotherSlide(el: HTMLElement, rect: DOMRect): boolean {
  // Homepage slides stack over each other; a covered slide's mascot slot must not
  // hijack the single shared 3D canvas (prevents "double mascot" ghosts).
  const slide = el.closest('[data-slide]');
  if (!slide) return false;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = Math.min(vw - 1, Math.max(0, rect.left + rect.width / 2));
  const cy = Math.min(vh - 1, Math.max(0, rect.top + rect.height / 2));
  const top = document.elementFromPoint(cx, cy);
  if (!top) return false;
  const topSlide = top.closest('[data-slide]');
  return Boolean(topSlide && topSlide !== slide);
}

function pickCandidate(): Candidate | null {
  if (typeof window === 'undefined') return null;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let best: Candidate | null = null;

  for (const [el, entry] of Array.from(slots.entries())) {
    const props = entry.getProps();
    if (props.ghostWhite) continue;
    if (!isEffectivelyVisible(el)) continue;
    const rect = getMeasureRect(el);
    if (isCoveredByAnotherSlide(el, rect)) continue;
    if (rect.width < 4 || rect.height < 4) continue;
    const minDim = Math.min(rect.width, rect.height);
    if (minDim < MIN_SLOT_PX) continue;
    const ix = Math.max(0, Math.min(rect.right, vw) - Math.max(rect.left, 0));
    const iy = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
    const visibleArea = ix * iy;
    if (visibleArea < 1600) continue;
    const fraction = visibleArea / (rect.width * rect.height);
    if (fraction < 0.35) continue;
    const score = visibleArea;
    if (!best || score > best.score) best = { el, props, rect, score };
  }

  // Hysteresis: keep the current mascot if it is still visible and not clearly beaten.
  if (activeEl && best && best.el !== activeEl) {
    const currentEntry = slots.get(activeEl);
    if (currentEntry && isEffectivelyVisible(activeEl)) {
      const r = getMeasureRect(activeEl);
      const ix = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const iy = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      const visibleArea = ix * iy;
      const fraction = r.width * r.height > 0 ? visibleArea / (r.width * r.height) : 0;
      if (
        Math.min(r.width, r.height) >= MIN_SLOT_PX &&
        fraction >= 0.35 &&
        visibleArea > 0 &&
        best.score < visibleArea * 1.45
      ) {
        const currentProps = currentEntry.getProps();
        if (!currentProps.ghostWhite) {
          best = { el: activeEl, props: currentProps, rect: r, score: visibleArea };
        }
      }
    }
  }

  return best;
}

function createCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.id = 'rythamo-mascot-canvas';
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = [
    'position:fixed',
    'inset:0',
    'width:100vw',
    'height:100vh',
    'display:block',
    'pointer-events:none',
    'z-index:85',
    'opacity:0',
    'transition:opacity 0.28s ease',
  ].join(';');
  document.body.appendChild(c);
  c.addEventListener('webglcontextlost', onContextLost, false);
  return c;
}

function onContextLost(event: Event) {
  event.preventDefault();
  teardownEngine();
}

function clearActiveMarker() {
  if (activeEl) {
    activeEl.removeAttribute('data-mascot-3d-active');
  }
  activeEl = null;
  if (canvas) canvas.style.opacity = '0';
}

function stopLoop() {
  running = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  clearActiveMarker();
}

function teardownEngine() {
  failed = true;
  stopLoop();
  try {
    engine?.dispose();
  } catch {
    // ignore cleanup errors
  }
  engine = null;
  loading = false;
  if (canvas) {
    canvas.removeEventListener('webglcontextlost', onContextLost, false);
    canvas.remove();
    canvas = null;
  }
}

async function ensureEngine(): Promise<void> {
  if (engine || loading || failed) return;
  if (!isEligibleViewport()) return;
  loading = true;
  try {
    const [dataResponse, engineModule] = await Promise.all([
      fetch(DATA_URL),
      import('./mascot3dEngine'),
    ]);
    if (!dataResponse.ok) throw new Error(`Mascot data ${dataResponse.status}`);
    const data = (await dataResponse.json()) as Mascot3DData;
    if (!data?.shapes?.flower_brace || !data?.expressions) throw new Error('Mascot data invalid');
    if (!canvas) canvas = createCanvas();
    engine = engineModule.createMascot3DEngine(canvas, data);
    loading = false;
    attachGlobalListeners();
    evaluate();
  } catch {
    loading = false;
    teardownEngine();
  }
}

function onPointerMove(e: PointerEvent) {
  pointerClientX = e.clientX;
  pointerClientY = e.clientY;
  hotUntil = performance.now() + 320;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('button, a, nav, input, textarea, select, [role="button"]'));
}

function isInsideActiveSlot(x: number, y: number): boolean {
  if (!activeEl) return false;
  const r = getMeasureRect(activeEl);
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

function onClick(e: MouseEvent) {
  hotUntil = performance.now() + 400;
  if (!engine || !activeEl || isInteractiveTarget(e.target)) return;
  if (isInsideActiveSlot(e.clientX, e.clientY)) engine.triggerBoop(false);
}

function onDoubleClick(e: MouseEvent) {
  hotUntil = performance.now() + 500;
  if (!engine || !activeEl || isInteractiveTarget(e.target)) return;
  if (isInsideActiveSlot(e.clientX, e.clientY)) engine.triggerBoop(true);
}

function onScroll() {
  hotUntil = performance.now() + 420;
  scheduleEvaluate();
}

function onResize() {
  hotUntil = performance.now() + 420;
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    if (!isEligibleViewport()) {
      stopLoop();
      return;
    }
    if (engine) {
      engine.resize();
    }
    evaluate();
  }, 80);
}

function onVisibilityChange() {
  if (document.hidden) {
    stopLoop();
  } else {
    evaluate();
  }
}

function onReducedMotionChange() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    teardownEngine();
  } else {
    failed = false;
    evaluate();
  }
}

function attachGlobalListeners() {
  if (initialized) return;
  initialized = true;
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('click', onClick, { passive: true });
  window.addEventListener('dblclick', onDoubleClick, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', onReducedMotionChange);
}

function startLoop() {
  if (running || !engine) return;
  running = true;
  lastFrame = performance.now();
  lastRender = 0;
  dtAccum = 0;
  rafId = requestAnimationFrame(tick);
}

function scheduleEvaluate() {
  if (evalScheduled) return;
  evalScheduled = true;
  requestAnimationFrame(() => {
    evalScheduled = false;
    evaluate();
  });
}

function scheduleEnsureEngine() {
  if (engine || loading || failed || initScheduled) return;
  initScheduled = true;
  const start = () => {
    initScheduled = false;
    if (!pickCandidate()) return;
    void ensureEngine();
  };
  const idleWindow = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof idleWindow.requestIdleCallback === 'function') {
    idleWindow.requestIdleCallback(start, { timeout: 700 });
  } else {
    window.setTimeout(start, 180);
  }
}

function evaluate() {
  if (typeof window === 'undefined') return;
  if (!isEligibleViewport()) {
    stopLoop();
    return;
  }
  const candidate = pickCandidate();
  if (!candidate) {
    stopLoop();
    return;
  }
  if (engine) {
    startLoop();
  } else {
    scheduleEnsureEngine();
  }
}

function tick(now: number) {
  rafId = 0;
  if (!running || !engine) return;
  if (document.hidden) {
    running = false;
    clearActiveMarker();
    return;
  }

  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;
  dtAccum += dt;

  const candidate = pickCandidate();
  if (!candidate) {
    stopLoop();
    return;
  }

  const hovered =
    pointerClientX >= candidate.rect.left &&
    pointerClientX <= candidate.rect.right &&
    pointerClientY >= candidate.rect.top &&
    pointerClientY <= candidate.rect.bottom;

  const vw = Math.max(1, window.innerWidth);
  const vh = Math.max(1, window.innerHeight);
  const pointerX = pointerClientX >= 0 ? (pointerClientX / vw) * 2 - 1 : 0;
  const pointerY = pointerClientY >= 0 ? -((pointerClientY / vh) * 2 - 1) : 0;

  const props = candidate.props;
  let expression = props.expression;
  if (hovered && props.hoverExpression && props.hoverExpression !== expression) {
    expression = props.hoverExpression;
  }

  const interval = now < hotUntil ? 1000 / ACTIVE_FPS : 1000 / IDLE_FPS;
  if (lastRender === 0 || now - lastRender >= interval - 1) {
    if (activeEl !== candidate.el) {
      if (activeEl) activeEl.removeAttribute('data-mascot-3d-active');
      activeEl = candidate.el;
      activeEl.setAttribute('data-mascot-3d-active', 'true');
    }

    const isDarkSurface = props.surface === 'indigo' || props.surface === 'mono-dark';
    engine.update(dtAccum, now / 1000, {
      centerX: candidate.rect.left + candidate.rect.width / 2,
      centerY: candidate.rect.top + candidate.rect.height / 2,
      sizePx: Math.min(candidate.rect.width, candidate.rect.height),
      expression,
      preset: props.preset,
      alive: props.alive,
      hovered,
      pointerX,
      pointerY,
      shadowOpacity: isDarkSurface ? 0.38 : 0.55,
    });
    engine.render();
    if (canvas && canvas.style.opacity !== '1') canvas.style.opacity = '1';
    lastRender = now;
    dtAccum = 0;
  }

  rafId = requestAnimationFrame(tick);
}

export function registerMascotSlot(el: HTMLElement, getProps: () => MascotSlotProps): () => void {
  if (typeof window === 'undefined') return () => {};
  slots.set(el, { getProps });
  // Listen for scroll/resize immediately so a slot that grows into view (e.g. the
  // homepage travelling mascot) can wake the lazy 3D loader even before it exists.
  attachGlobalListeners();
  if (!io && typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSlots.add(entry.target as HTMLElement);
          else visibleSlots.delete(entry.target as HTMLElement);
        }
        scheduleEvaluate();
      },
      { rootMargin: '160px' }
    );
  }
  io?.observe(el);
  scheduleEvaluate();

  return () => {
    slots.delete(el);
    visibleSlots.delete(el);
    io?.unobserve(el);
    if (activeEl === el) clearActiveMarker();
    scheduleEvaluate();
  };
}

export function getMascot3DDebugState() {
  return {
    engineReady: Boolean(engine),
    loading,
    failed,
    running,
    slots: slots.size,
    visibleSlots: visibleSlots.size,
    active: Boolean(activeEl),
    canvas: Boolean(canvas),
  };
}

declare global {
  interface Window {
    __rythamoMascot3D__?: {
      state: typeof getMascot3DDebugState;
      boop: (celebrate?: boolean) => void;
    };
  }
}

if (typeof window !== 'undefined') {
  window.__rythamoMascot3D__ = {
    state: getMascot3DDebugState,
    boop: (celebrate = false) => engine?.triggerBoop(celebrate),
  };
}

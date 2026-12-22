import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type Mascot3DPreset = 'clay' | 'neumorphic';

export interface Mascot3DExpressionItem {
  type: 'stroke' | 'dot';
  role: 'eye' | 'mouth';
  pts?: number[][];
  r: number;
  closed?: boolean;
  cx?: number;
  cy?: number;
}

export interface Mascot3DExpression {
  tx: number;
  ty: number;
  sc: number;
  items: Mascot3DExpressionItem[];
}

export interface Mascot3DData {
  nAngles: number;
  shapes: Record<string, number[]>;
  expressions: Record<string, Mascot3DExpression>;
  monogram05A: number[][][];
}

export interface Mascot3DFrame {
  /** Slot center in CSS pixels relative to the viewport. */
  centerX: number;
  centerY: number;
  /** Smaller dimension of the slot in CSS pixels. */
  sizePx: number;
  expression: string;
  preset: Mascot3DPreset;
  alive: boolean;
  hovered: boolean;
  /** Cursor position in NDC (-1..1) for eye look-at. */
  pointerX: number;
  pointerY: number;
  /** 0..1 opacity of the contact shadow. */
  shadowOpacity: number;
}

export interface Mascot3DEngine {
  resize(): void;
  update(dt: number, t: number, frame: Mascot3DFrame): void;
  render(): void;
  triggerBoop(celebrate?: boolean): void;
  dispose(): void;
}

const FOV = 32;
const CAM_Z = 9.0;
const MODEL_DIAMETER = 2.62;
const N_RAD = 32;
const HALF_THICK = 0.44;

interface PresetSpec {
  body: {
    color: number;
    roughness: number;
    metalness: number;
    clearcoat: number;
    clearcoatRoughness: number;
    sheen: number;
    sheenRoughness: number;
    sheenColor: number;
    bumpScale: number;
  };
  face: {
    color: number;
    roughness: number;
    metalness: number;
    clearcoat: number;
    clearcoatRoughness: number;
  };
  faceCollar: { color: number; roughness: number; scale: number; sink: number };
  badge: { plate: number; ring: number; mono: number; plateVisible: boolean };
  keyColor: number;
  keyInt: number;
  rimColor: number;
  rimInt: number;
  fillColor: number;
  fillInt: number;
  hemiTop: number;
  hemiBot: number;
  hemiInt: number;
  envInt: number;
}

const PRESETS: Record<Mascot3DPreset, PresetSpec> = {
  clay: {
    body: {
      color: 0xff921c,
      roughness: 0.56,
      metalness: 0.0,
      clearcoat: 0.1,
      clearcoatRoughness: 0.55,
      sheen: 0.22,
      sheenRoughness: 0.72,
      sheenColor: 0xffcfa0,
      bumpScale: 0.0085,
    },
    face: { color: 0x161968, roughness: 0.13, metalness: 0.06, clearcoat: 1.0, clearcoatRoughness: 0.06 },
    faceCollar: { color: 0xd96e08, roughness: 0.62, scale: 1.18, sink: -0.032 },
    badge: { plate: 0xf2e7e1, ring: 0xf2e7e1, mono: 0x161968, plateVisible: true },
    keyColor: 0xfffaf3,
    keyInt: 1.72,
    rimColor: 0xfff0dd,
    rimInt: 1.15,
    fillColor: 0xf5e8dc,
    fillInt: 0.92,
    hemiTop: 0xffffff,
    hemiBot: 0xd9c2ad,
    hemiInt: 0.85,
    envInt: 0.44,
  },
  neumorphic: {
    body: {
      color: 0xf0e4db,
      roughness: 0.68,
      metalness: 0.0,
      clearcoat: 0.04,
      clearcoatRoughness: 0.75,
      sheen: 0.15,
      sheenRoughness: 0.85,
      sheenColor: 0xffffff,
      bumpScale: 0.0055,
    },
    face: { color: 0x2329a8, roughness: 0.16, metalness: 0.05, clearcoat: 0.95, clearcoatRoughness: 0.08 },
    faceCollar: { color: 0xff9b29, roughness: 0.4, scale: 1.24, sink: -0.032 },
    badge: { plate: 0xe8dad0, ring: 0xe0cfc2, mono: 0xd7c3b5, plateVisible: true },
    keyColor: 0xffffff,
    keyInt: 1.55,
    rimColor: 0xfff4e8,
    rimInt: 0.85,
    fillColor: 0xe3d6cc,
    fillInt: 0.72,
    hemiTop: 0xffffff,
    hemiBot: 0xcab6a8,
    hemiInt: 0.82,
    envInt: 0.36,
  },
};

const ALLOWED_EXPRESSIONS = new Set([
  'happy',
  'ready',
  'wink',
  'excited',
  'rhythm',
  'delight',
  'thinking',
  'focused',
  'surprised',
]);

function normalizeExpression(expression: string): string {
  if (ALLOWED_EXPRESSIONS.has(expression)) return expression;
  if (expression === 'sad') return 'focused';
  if (expression === 'glitch') return 'surprised';
  if (expression === 'sleepy') return 'ready';
  return 'happy';
}

type ShapeKey = 'flower_brace' | 'very_sunny' | 'cookie9' | 'clover4' | 'soft_burst';

const SHAPE_FOR_EXPRESSION: Record<string, ShapeKey> = {
  happy: 'flower_brace',
  wink: 'flower_brace',
  ready: 'very_sunny',
  thinking: 'very_sunny',
  excited: 'cookie9',
  focused: 'cookie9',
  rhythm: 'clover4',
  delight: 'soft_burst',
  surprised: 'soft_burst',
};

const SHAPE_CYCLE: ShapeKey[] = ['flower_brace', 'very_sunny', 'cookie9', 'clover4', 'soft_burst'];

function easeOutBack(t: number): number {
  const c1 = 1.65;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function meanRadius(arr: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  return sum / arr.length;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function smoothRadiiPeriodic(arr: Float32Array, passes = 10): Float32Array {
  let cur = Float32Array.from(arr);
  let nxt = new Float32Array(arr.length);
  const n = arr.length;
  for (let p = 0; p < passes; p++) {
    for (let i = 0; i < n; i++) {
      nxt[i] = 0.25 * cur[(i - 1 + n) % n] + 0.5 * cur[i] + 0.25 * cur[(i + 1) % n];
    }
    const tmp = cur;
    cur = nxt;
    nxt = tmp;
  }
  return cur;
}

function sculptedZ(u: number, rLocal: number, rSmoothWide: number, rMean: number): number {
  const dome = Math.pow(Math.max(0, 1 - Math.pow(u, 2.55)), 0.45);
  const petalBand = smoothstep(0.36, 0.72, u) * (1 - smoothstep(0.92, 1.0, u));
  const valleyDiff = (rLocal - rSmoothWide) / rMean;
  return HALF_THICK * dome * (1 + petalBand * Math.max(-0.18, Math.min(0.22, valleyDiff * 1.15)));
}

function clearGroup(g: THREE.Group): void {
  while (g.children.length > 0) {
    const ch = g.children.pop() as THREE.Mesh;
    if (ch.geometry) ch.geometry.dispose();
    if (ch.children && ch.children.length) clearGroup(ch as unknown as THREE.Group);
  }
}

export function createMascot3DEngine(
  canvas: HTMLCanvasElement,
  DATA: Mascot3DData
): Mascot3DEngine {
  const N_ANG = DATA.nAngles;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
    preserveDrawingBuffer: false,
  });
  const setRendererSize = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  scene.environment = envTarget.texture;
  scene.environmentIntensity = PRESETS.clay.envInt;

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
  camera.position.set(0, 0, CAM_Z);
  camera.lookAt(0, 0, 0);

  const visibleSpanAtZ0 = () => {
    const h = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV * 0.5));
    const w = h * (Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight));
    return { w, h };
  };

  // Studio lights — matched to the handoff so Saffron clay stays rich.
  const hemi = new THREE.HemisphereLight(PRESETS.clay.hemiTop, PRESETS.clay.hemiBot, PRESETS.clay.hemiInt);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(PRESETS.clay.keyColor, PRESETS.clay.keyInt);
  keyLight.position.set(4.5, 6.0, 6.5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(PRESETS.clay.rimColor, PRESETS.clay.rimInt);
  rimLight.position.set(-5.0, 3.2, -3.5);
  scene.add(rimLight);
  const fillLight = new THREE.DirectionalLight(PRESETS.clay.fillColor, PRESETS.clay.fillInt);
  fillLight.position.set(-4.0, -1.8, 5.2);
  scene.add(fillLight);

  // Subtle grounded contact shadow oval.
  const shCanvas = document.createElement('canvas');
  shCanvas.width = 256;
  shCanvas.height = 256;
  const shCtx = shCanvas.getContext('2d');
  if (shCtx) {
    const sg = shCtx.createRadialGradient(128, 128, 6, 128, 128, 118);
    sg.addColorStop(0, 'rgba(22, 25, 104, 0.24)');
    sg.addColorStop(0.5, 'rgba(22, 25, 104, 0.09)');
    sg.addColorStop(1, 'rgba(22, 25, 104, 0.0)');
    shCtx.fillStyle = sg;
    shCtx.fillRect(0, 0, 256, 256);
  }
  const shadowTex = new THREE.CanvasTexture(shCanvas);
  shadowTex.colorSpace = THREE.SRGBColorSpace;
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.5,
  });
  const shadowDisc = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.62), shadowMat);
  scene.add(shadowDisc);

  // Micro-grain clay bump texture.
  const makeMicroGrainTexture = () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (ctx) {
      const img = ctx.createImageData(512, 512);
      let s = 31415;
      const rand = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
      for (let i = 0; i < 512 * 512; i++) {
        const v = Math.floor(128 + (rand() - 0.5) * 42 + (rand() - 0.5) * 18);
        img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = Math.max(0, Math.min(255, v));
        img.data[i * 4 + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  };
  const clayBumpTex = makeMicroGrainTexture();

  const initialShape = DATA.shapes.flower_brace;
  const currentRadii = new Float32Array(initialShape);
  const targetRadii = new Float32Array(initialShape);
  const startRadii = new Float32Array(initialShape);
  let cachedWideRadii = smoothRadiiPeriodic(currentRadii, 52);
  let cachedMeanRadius = meanRadius(currentRadii);
  const syncSurfaceCache = () => {
    cachedWideRadii = smoothRadiiPeriodic(currentRadii, 52);
    cachedMeanRadius = meanRadius(currentRadii);
  };

  const samplePolarRadius = (theta: number): number => {
    const twoPi = Math.PI * 2;
    let a = theta % twoPi;
    if (a < 0) a += twoPi;
    const f = (a / twoPi) * N_ANG;
    const i0 = Math.floor(f) % N_ANG;
    const i1 = (i0 + 1) % N_ANG;
    const frac = f - Math.floor(f);
    return cachedWideRadii[i0] * (1 - frac) + cachedWideRadii[i1] * frac;
  };

  const sampleSurfaceZ = (x: number, y: number): number => {
    const r = Math.hypot(x, y);
    const theta = Math.atan2(y, x);
    const rWide = samplePolarRadius(theta);
    const uApprox = Math.min(0.99, r / Math.max(1e-5, cachedMeanRadius));
    const blend = Math.pow(uApprox, 1.32);
    const rEff = cachedMeanRadius * (1 - blend) + rWide * blend;
    const u = Math.min(0.99, r / Math.max(1e-5, rEff));
    return HALF_THICK * Math.pow(Math.max(0, 1 - Math.pow(u, 2.55)), 0.45);
  };

  const updatePillowGeometry = (geo: THREE.BufferGeometry, radiiArr: Float32Array) => {
    const pos = geo.attributes.position.array as Float32Array;
    const uv = geo.attributes.uv.array as Float32Array;
    const rMean = meanRadius(radiiArr);
    const rLocalSmooth = smoothRadiiPeriodic(radiiArr, 6);
    const rWideSmooth = smoothRadiiPeriodic(radiiArr, 52);
    const perSide = 1 + N_RAD * N_ANG;
    pos[0] = 0;
    pos[1] = 0;
    pos[2] = HALF_THICK;
    uv[0] = 0.5;
    uv[1] = 0.5;
    pos[perSide * 3] = 0;
    pos[perSide * 3 + 1] = 0;
    pos[perSide * 3 + 2] = -HALF_THICK;
    uv[perSide * 2] = 0.5;
    uv[perSide * 2 + 1] = 0.5;
    for (let k = 1; k <= N_RAD; k++) {
      const u = Math.sin((k / N_RAD) * Math.PI * 0.5);
      const blend = Math.pow(u, 1.32);
      for (let i = 0; i < N_ANG; i++) {
        const a = (i / N_ANG) * Math.PI * 2;
        const r = (rMean * (1 - blend) + radiiArr[i] * blend) * u;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        const z = sculptedZ(u, rLocalSmooth[i], rWideSmooth[i], rMean);
        const fi = 1 + (k - 1) * N_ANG + i;
        const bi = perSide + fi;
        pos[fi * 3] = x;
        pos[fi * 3 + 1] = y;
        pos[fi * 3 + 2] = z;
        uv[fi * 2] = 0.5 + x * 0.38;
        uv[fi * 2 + 1] = 0.5 + y * 0.38;
        pos[bi * 3] = x;
        pos[bi * 3 + 1] = y;
        pos[bi * 3 + 2] = -z;
        uv[bi * 2] = 0.5 - x * 0.38;
        uv[bi * 2 + 1] = 0.5 + y * 0.38;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.uv.needsUpdate = true;
    geo.computeVertexNormals();
    const norm = geo.attributes.normal.array as Float32Array;
    norm[0] = 0;
    norm[1] = 0;
    norm[2] = 1;
    norm[perSide * 3] = 0;
    norm[perSide * 3 + 1] = 0;
    norm[perSide * 3 + 2] = -1;
    const eqOff = 1 + (N_RAD - 1) * N_ANG;
    for (let i = 0; i < N_ANG; i++) {
      const f3 = (eqOff + i) * 3;
      const b3 = (perSide + eqOff + i) * 3;
      const nx = norm[f3] + norm[b3];
      const ny = norm[f3 + 1] + norm[b3 + 1];
      const len = Math.hypot(nx, ny) || 1;
      norm[f3] = norm[b3] = nx / len;
      norm[f3 + 1] = norm[b3 + 1] = ny / len;
      norm[f3 + 2] = norm[b3 + 2] = 0;
    }
    geo.attributes.normal.needsUpdate = true;
    geo.computeBoundingSphere();
  };

  const buildPillowGeometry = (radiiArr: Float32Array): THREE.BufferGeometry => {
    const perSide = 1 + N_RAD * N_ANG;
    const totalVerts = perSide * 2;
    const pos = new Float32Array(totalVerts * 3);
    const uv = new Float32Array(totalVerts * 2);
    const indices: number[] = [];
    for (let i = 0; i < N_ANG; i++) indices.push(0, 1 + i, 1 + ((i + 1) % N_ANG));
    for (let k = 0; k < N_RAD - 1; k++) {
      const r0 = 1 + k * N_ANG;
      const r1 = 1 + (k + 1) * N_ANG;
      for (let i = 0; i < N_ANG; i++) {
        const iN = (i + 1) % N_ANG;
        indices.push(r0 + i, r1 + i, r1 + iN, r0 + i, r1 + iN, r0 + iN);
      }
    }
    for (let i = 0; i < N_ANG; i++) indices.push(perSide, perSide + 1 + ((i + 1) % N_ANG), perSide + 1 + i);
    for (let k = 0; k < N_RAD - 1; k++) {
      const r0 = perSide + 1 + k * N_ANG;
      const r1 = perSide + 1 + (k + 1) * N_ANG;
      for (let i = 0; i < N_ANG; i++) {
        const iN = (i + 1) % N_ANG;
        indices.push(r0 + i, r1 + iN, r1 + i, r0 + i, r0 + iN, r1 + iN);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(indices);
    updatePillowGeometry(geo, radiiArr);
    return geo;
  };

  // Mascot hierarchy: moverRoot follows the DOM slot; mascotRoot handles turn/bank/hop.
  const moverRoot = new THREE.Group();
  const mascotRoot = new THREE.Group();
  moverRoot.add(mascotRoot);
  scene.add(moverRoot);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: PRESETS.clay.body.color,
    bumpMap: clayBumpTex,
    bumpScale: PRESETS.clay.body.bumpScale,
    roughness: PRESETS.clay.body.roughness,
    metalness: PRESETS.clay.body.metalness,
    clearcoat: PRESETS.clay.body.clearcoat,
    clearcoatRoughness: PRESETS.clay.body.clearcoatRoughness,
    sheen: PRESETS.clay.body.sheen,
    sheenRoughness: PRESETS.clay.body.sheenRoughness,
    sheenColor: new THREE.Color(PRESETS.clay.body.sheenColor),
  });
  const bodyGeo = buildPillowGeometry(currentRadii);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  mascotRoot.add(bodyMesh);

  const buildOrganicStrokeGeometry = (
    curve: THREE.CatmullRomCurve3,
    baseRadius: number,
    tubularSegs = 48,
    radialSegs = 26,
    closed = false
  ): THREE.BufferGeometry => {
    const ringCount = tubularSegs + 1;
    const pos: number[] = [];
    const uvs: number[] = [];
    const idx: number[] = [];
    const profileScale = (t: number) =>
      closed ? 1.0 + 0.04 * Math.sin(t * Math.PI * 2) : 0.88 + 0.18 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2.0));
    const refZ = new THREE.Vector3(0, 0, 1);
    const getFrame = (t: number) => {
      const T = curve.getTangentAt(closed ? t % 1 : t).normalize();
      const B = new THREE.Vector3().crossVectors(T, refZ);
      if (B.lengthSq() < 1e-6) B.set(1, 0, 0);
      else B.normalize();
      const N = new THREE.Vector3().crossVectors(B, T).normalize();
      return { T, N, B };
    };
    const zSquash = 0.84;
    for (let i = 0; i < ringCount; i++) {
      const t = i / tubularSegs;
      const P = curve.getPointAt(closed ? t % 1 : t);
      const { N, B } = getFrame(t);
      const rad = baseRadius * profileScale(t);
      for (let j = 0; j <= radialSegs; j++) {
        const v = (j / radialSegs) * Math.PI * 2;
        const sinv = Math.sin(v);
        const cosv = -Math.cos(v);
        pos.push(
          P.x + rad * (N.x * cosv + B.x * sinv),
          P.y + rad * (N.y * cosv + B.y * sinv),
          P.z + rad * (N.z * cosv + B.z * sinv) * zSquash
        );
        uvs.push(t, j / radialSegs);
      }
    }
    const stride = radialSegs + 1;
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * stride + j;
        const b = (i + 1) * stride + j;
        const c = (i + 1) * stride + j + 1;
        const d = i * stride + j + 1;
        idx.push(a, b, d, b, c, d);
      }
    }
    if (!closed) {
      const addCap = (atEnd: boolean) => {
        const t = atEnd ? 1.0 : 0.0;
        const P = curve.getPointAt(t);
        const fr = getFrame(t);
        const T = fr.T.clone();
        if (!atEnd) T.negate();
        const { N, B } = fr;
        const capRad = baseRadius * profileScale(t);
        const rings = 6;
        const baseStart = pos.length / 3;
        for (let r = 0; r <= rings; r++) {
          const phi = (r / rings) * (Math.PI * 0.5);
          const sinP = Math.sin(phi);
          const cosP = Math.cos(phi);
          for (let j = 0; j <= radialSegs; j++) {
            const v = (j / radialSegs) * Math.PI * 2;
            const sinv = Math.sin(v);
            const cosv = -Math.cos(v);
            pos.push(
              P.x + capRad * (cosP * (N.x * cosv + B.x * sinv) + sinP * T.x),
              P.y + capRad * (cosP * (N.y * cosv + B.y * sinv) + sinP * T.y),
              P.z + capRad * (cosP * (N.z * cosv + B.z * sinv) * zSquash + sinP * T.z * zSquash)
            );
            uvs.push(t, j / radialSegs);
          }
        }
        for (let r = 0; r < rings; r++) {
          for (let j = 0; j < radialSegs; j++) {
            const a = baseStart + r * stride + j;
            const b = baseStart + (r + 1) * stride + j;
            const c = baseStart + (r + 1) * stride + j + 1;
            const d = baseStart + r * stride + j + 1;
            if (atEnd) idx.push(a, b, d, b, c, d);
            else idx.push(a, d, b, b, d, c);
          }
        }
      };
      addCap(false);
      addCap(true);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  };

  const faceMat = new THREE.MeshPhysicalMaterial({
    color: PRESETS.clay.face.color,
    roughness: PRESETS.clay.face.roughness,
    metalness: PRESETS.clay.face.metalness,
    clearcoat: PRESETS.clay.face.clearcoat,
    clearcoatRoughness: PRESETS.clay.face.clearcoatRoughness,
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: PRESETS.clay.faceCollar.color,
    roughness: 0.58,
    metalness: 0,
  });
  const faceGroup = new THREE.Group();
  const eyePivot = new THREE.Group();
  const mouthPivot = new THREE.Group();
  faceGroup.add(eyePivot, mouthPivot);
  mascotRoot.add(faceGroup);

  let rhythmCurveBase: THREE.Vector3[] | null = null;
  let rhythmMeshInfo: {
    mesh: THREE.Mesh;
    rad: number;
    segs: number;
    closed: boolean;
  } | null = null;
  const baseEyePos = new THREE.Vector3();
  const baseMouthPos = new THREE.Vector3();

  const state: { preset: Mascot3DPreset; expression: string; alive: boolean; shape: ShapeKey } = {
    preset: 'clay',
    expression: 'happy',
    alive: true,
    shape: 'flower_brace',
  };

  const computeGroupCenter = (
    items: Mascot3DExpressionItem[],
    toWorld: (lx: number, ly: number) => THREE.Vector2,
    role: 'eye' | 'mouth'
  ): THREE.Vector2 => {
    let sx = 0;
    let sy = 0;
    let count = 0;
    for (const it of items) {
      if (it.role !== role) continue;
      if (it.type === 'dot') {
        const p = toWorld(it.cx ?? 0, it.cy ?? 0);
        sx += p.x;
        sy += p.y;
        count++;
      } else if (it.pts) {
        for (const [lx, ly] of it.pts) {
          const p = toWorld(lx, ly);
          sx += p.x;
          sy += p.y;
          count++;
        }
      }
    }
    return count ? new THREE.Vector2(sx / count, sy / count) : new THREE.Vector2(0, 0);
  };

  const rebuildFace = (exprKey: string) => {
    clearGroup(eyePivot);
    clearGroup(mouthPivot);
    rhythmCurveBase = null;
    rhythmMeshInfo = null;
    const spec = DATA.expressions[exprKey] ?? DATA.expressions.happy;
    if (!spec) return;
    const { tx, ty, sc, items } = spec;
    const p = PRESETS[state.preset];
    collarMat.color.setHex(p.faceCollar.color);
    collarMat.roughness = p.faceCollar.roughness;
    const hasCollar = true;
    const toWorld = (lx: number, ly: number) =>
      new THREE.Vector2((tx + lx * sc - 160.0) / 100.0, -(ty + ly * sc - 160.0) / 100.0);
    const liftRatio = 0.44;
    const eyeC = computeGroupCenter(items, toWorld, 'eye');
    const mouthC = computeGroupCenter(items, toWorld, 'mouth');
    const eyeCz = sampleSurfaceZ(eyeC.x, eyeC.y);
    const mouthCz = sampleSurfaceZ(mouthC.x, mouthC.y);
    eyePivot.position.set(eyeC.x, eyeC.y, eyeCz);
    mouthPivot.position.set(mouthC.x, mouthC.y, mouthCz);
    for (const item of items) {
      const isEye = item.role === 'eye';
      const target = isEye ? eyePivot : mouthPivot;
      const pivotX = isEye ? eyeC.x : mouthC.x;
      const pivotY = isEye ? eyeC.y : mouthC.y;
      const pivotZ = isEye ? eyeCz : mouthCz;
      if (item.type === 'dot') {
        const pw = toWorld(item.cx ?? 0, item.cy ?? 0);
        const rad = (item.r * sc) / 100.0;
        const z = sampleSurfaceZ(pw.x, pw.y) + rad * liftRatio;
        const dm = new THREE.Mesh(new THREE.SphereGeometry(rad, 24, 18), faceMat);
        dm.scale.set(1, 1, 0.78);
        dm.position.set(pw.x - pivotX, pw.y - pivotY, z - pivotZ);
        target.add(dm);
        if (hasCollar) {
          const cm = new THREE.Mesh(new THREE.SphereGeometry(rad * p.faceCollar.scale, 20, 16), collarMat);
          cm.scale.set(1, 1, 0.5);
          cm.position.set(pw.x - pivotX, pw.y - pivotY, z - pivotZ + p.faceCollar.sink);
          target.add(cm);
        }
      } else if (item.type === 'stroke' && item.pts) {
        const rad = (item.r * sc) / 100.0;
        const rawPts = item.pts.map(([lx, ly]) => {
          const pw = toWorld(lx, ly);
          return new THREE.Vector3(
            pw.x - pivotX,
            pw.y - pivotY,
            sampleSurfaceZ(pw.x, pw.y) + rad * liftRatio - pivotZ
          );
        });
        const closed = !!item.closed;
        const curve = new THREE.CatmullRomCurve3(rawPts, closed, 'chordal');
        const segs = Math.max(48, rawPts.length * 4);
        const mesh = new THREE.Mesh(buildOrganicStrokeGeometry(curve, rad, segs, 26, closed), faceMat);
        target.add(mesh);
        if (hasCollar) {
          const cPts = rawPts.map((pt) => new THREE.Vector3(pt.x, pt.y, pt.z + p.faceCollar.sink));
          target.add(
            new THREE.Mesh(
              buildOrganicStrokeGeometry(
                new THREE.CatmullRomCurve3(cPts, closed, 'chordal'),
                rad * p.faceCollar.scale,
                Math.max(32, rawPts.length * 3),
                16,
                closed
              ),
              collarMat
            )
          );
        }
        if (exprKey === 'rhythm' && !isEye) {
          rhythmCurveBase = rawPts.map((v) => v.clone());
          rhythmMeshInfo = { mesh, rad, segs, closed };
        }
      }
    }
    baseEyePos.copy(eyePivot.position);
    baseMouthPos.copy(mouthPivot.position);
  };

  // Rear 05A Ry medallion.
  const badgeGroup = new THREE.Group();
  const backZ = -HALF_THICK - 0.008;
  const badgePlateMat = new THREE.MeshPhysicalMaterial({
    color: PRESETS.clay.badge.plate,
    bumpMap: clayBumpTex,
    bumpScale: 0.004,
    roughness: 0.58,
    metalness: 0,
    clearcoat: 0.08,
  });
  const badgeRingMat = new THREE.MeshPhysicalMaterial({
    color: PRESETS.clay.badge.ring,
    bumpMap: clayBumpTex,
    bumpScale: 0.003,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.16,
  });
  const badgeMonoMat = new THREE.MeshPhysicalMaterial({
    color: PRESETS.clay.badge.mono,
    roughness: 0.24,
    metalness: 0.05,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14,
  });
  const discGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, -0.085),
      new THREE.Vector2(0.515, -0.085),
      new THREE.Vector2(0.515, -0.012),
      new THREE.Vector2(0.495, 0.0),
      new THREE.Vector2(0.0, 0.0),
    ],
    96
  );
  discGeo.rotateX(-Math.PI / 2);
  const discMesh = new THREE.Mesh(discGeo, badgePlateMat);
  discMesh.position.z = backZ - 0.012;
  badgeGroup.add(discMesh);
  const medRing = new THREE.Mesh(new THREE.TorusGeometry(0.495, 0.036, 20, 96), badgeRingMat);
  medRing.position.z = backZ - 0.016;
  badgeGroup.add(medRing);
  for (const loop of DATA.monogram05A) {
    if (loop.length < 3) continue;
    const sh = new THREE.Shape();
    sh.moveTo(-loop[0][0] * 0.72, loop[0][1] * 0.72);
    for (let i = 1; i < loop.length; i++) sh.lineTo(-loop[i][0] * 0.72, loop[i][1] * 0.72);
    sh.closePath();
    const em = new THREE.Mesh(
      new THREE.ExtrudeGeometry(sh, {
        depth: 0.038,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.007,
        bevelSegments: 3,
      }),
      badgeMonoMat
    );
    em.position.z = backZ - 0.056;
    badgeGroup.add(em);
  }
  mascotRoot.add(badgeGroup);

  // Sparkle burst pool (sized with the active slot so it works at 84px and 310px).
  const sparkGeo = new THREE.OctahedronGeometry(0.072, 0);
  const sparkMatA = new THREE.MeshStandardMaterial({
    color: 0xff9b29,
    roughness: 0.25,
    emissive: 0xff7b00,
    emissiveIntensity: 0.3,
  });
  const sparkMatB = new THREE.MeshStandardMaterial({
    color: 0x2329a8,
    roughness: 0.25,
    emissive: 0x2329a8,
    emissiveIntensity: 0.22,
  });
  const sparkGroup = new THREE.Group();
  moverRoot.add(sparkGroup);
  const sparkles: {
    mesh: THREE.Mesh;
    vel: THREE.Vector3;
    life: number;
    maxLife: number;
    rotSpd: THREE.Vector3;
  }[] = [];
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(sparkGeo, i % 2 === 0 ? sparkMatA : sparkMatB);
    m.visible = false;
    sparkGroup.add(m);
    sparkles.push({
      mesh: m,
      vel: new THREE.Vector3(),
      life: 0,
      maxLife: 0.72,
      rotSpd: new THREE.Vector3(),
    });
  }
  const burstSparkles = (power = 1) => {
    for (let i = 0; i < sparkles.length; i++) {
      const s = sparkles[i];
      const ang = (i / sparkles.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const speed = (1.8 + Math.random() * 1.4) * power;
      s.mesh.position.set(Math.cos(ang) * 0.55, Math.sin(ang) * 0.45, 0.35);
      s.vel.set(Math.cos(ang) * speed, Math.sin(ang) * speed + 0.65, (Math.random() - 0.3) * 1.0);
      s.rotSpd.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      s.life = s.maxLife;
      s.mesh.scale.setScalar(0.95);
      s.mesh.visible = true;
    }
  };

  const applyPreset = (key: Mascot3DPreset) => {
    state.preset = key;
    const p = PRESETS[key];
    scene.environmentIntensity = p.envInt;
    bodyMat.color.setHex(p.body.color);
    bodyMat.roughness = p.body.roughness;
    bodyMat.metalness = p.body.metalness;
    bodyMat.clearcoat = p.body.clearcoat;
    bodyMat.clearcoatRoughness = p.body.clearcoatRoughness;
    bodyMat.sheen = p.body.sheen;
    bodyMat.sheenRoughness = p.body.sheenRoughness;
    bodyMat.sheenColor.setHex(p.body.sheenColor);
    bodyMat.bumpScale = p.body.bumpScale;
    bodyMat.needsUpdate = true;
    faceMat.color.setHex(p.face.color);
    faceMat.roughness = p.face.roughness;
    faceMat.metalness = p.face.metalness;
    faceMat.clearcoat = p.face.clearcoat;
    faceMat.clearcoatRoughness = p.face.clearcoatRoughness;
    faceMat.needsUpdate = true;
    discMesh.visible = p.badge.plateVisible;
    badgePlateMat.color.setHex(p.badge.plate);
    badgeRingMat.color.setHex(p.badge.ring);
    badgeMonoMat.color.setHex(p.badge.mono);
    hemi.color.setHex(p.hemiTop);
    hemi.groundColor.setHex(p.hemiBot);
    hemi.intensity = p.hemiInt;
    keyLight.color.setHex(p.keyColor);
    keyLight.intensity = p.keyInt;
    rimLight.color.setHex(p.rimColor);
    rimLight.intensity = p.rimInt;
    fillLight.color.setHex(p.fillColor);
    fillLight.intensity = p.fillInt;
    rebuildFace(state.expression);
  };

  applyPreset('clay');

  // Live character state.
  let facePopTimer = 0;
  let blinkTimer = 0;
  let nextBlinkIn = 2.6;
  let clickHop = 0;
  let twirlProgress = 0;
  let tempExpr: string | null = null;
  let tempExprUntil = 0;
  let tempShape: ShapeKey | null = null;
  let currentRequestedExpr = 'happy';
  let morphProgress = 1;
  let swirlProgress = 0;
  const lookTarget = new THREE.Vector2(0, 0);
  const lookSmooth = new THREE.Vector2(0, 0);

  let prevWx = 0;
  let prevWy = 0;
  let hasPrev = false;
  let velX = 0;
  let velY = 0;
  let smoothTurnY = 0;
  let smoothBankZ = 0;
  let smoothTiltX = 0;
  const scaleVec = new THREE.Vector3();

  const morphToShape = (shapeKey: ShapeKey, spin = true) => {
    if (state.shape === shapeKey) return;
    const target = DATA.shapes[shapeKey];
    if (!target) return;
    state.shape = shapeKey;
    startRadii.set(currentRadii);
    targetRadii.set(target);
    morphProgress = 0;
    if (spin) swirlProgress = 1;
  };

  const setExpression = (exprKey: string) => {
    if (state.expression === exprKey) return;
    state.expression = exprKey;
    rebuildFace(exprKey);
    facePopTimer = 0.8;
  };

  const triggerBoop = (celebrate = false) => {
    clickHop = 1.0;
    facePopTimer = 1.0;
    if (celebrate) twirlProgress = 1.0;
    burstSparkles(celebrate ? 1.25 : 0.95);
    tempExpr = celebrate ? 'delight' : 'excited';
    tempExprUntil = performance.now() + (celebrate ? 920 : 620);
    const baseShape = SHAPE_FOR_EXPRESSION[currentRequestedExpr] ?? 'flower_brace';
    const nextIdx = (SHAPE_CYCLE.indexOf(baseShape) + 1) % SHAPE_CYCLE.length;
    tempShape = celebrate ? 'soft_burst' : SHAPE_CYCLE[nextIdx];
    swirlProgress = 1;
    setExpression(tempExpr);
  };

  const resize = () => {
    setRendererSize();
  };

  const update = (dtRaw: number, t: number, frame: Mascot3DFrame) => {
    const dt = Math.max(0.001, Math.min(0.05, dtRaw));
    const now = performance.now();
    state.alive = frame.alive;

    if (frame.preset !== state.preset) applyPreset(frame.preset);

    const requested = normalizeExpression(frame.expression);
    if (requested !== currentRequestedExpr) currentRequestedExpr = requested;
    if (tempExpr && now >= tempExprUntil) {
      tempExpr = null;
      tempShape = null;
    }
    const activeExpr = tempExpr ?? requested;
    if (activeExpr !== state.expression) setExpression(activeExpr);

    const baseShape = SHAPE_FOR_EXPRESSION[requested] ?? 'flower_brace';
    const targetShape = tempExpr && tempShape ? tempShape : baseShape;
    if (targetShape !== state.shape) morphToShape(targetShape, true);

    // Smooth Material 3 shape morph (Flower × {} ↔ VerySunny ↔ Cookie9 ↔ Clover4 ↔ SoftBurst).
    if (morphProgress < 1) {
      morphProgress = Math.min(1, morphProgress + dt * 2.2);
      const k = easeOutBack(morphProgress);
      for (let i = 0; i < N_ANG; i++) {
        currentRadii[i] = startRadii[i] + (targetRadii[i] - startRadii[i]) * k;
      }
      syncSurfaceCache();
      updatePillowGeometry(bodyGeo, currentRadii);
      if (morphProgress >= 1) rebuildFace(state.expression);
    }

    const span = visibleSpanAtZ0();
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const wx = (frame.centerX / w - 0.5) * span.w;
    const wy = (0.5 - frame.centerY / h) * span.h;
    const baseSc = (Math.max(1, frame.sizePx) / h) * span.h / MODEL_DIAMETER;

    if (!hasPrev) {
      prevWx = wx;
      prevWy = wy;
      hasPrev = true;
    }
    const rawVx = (wx - prevWx) / Math.max(0.008, dt);
    const rawVy = (wy - prevWy) / Math.max(0.008, dt);
    prevWx = wx;
    prevWy = wy;
    velX += (rawVx - velX) * Math.min(1, dt * 8.0);
    velY += (rawVy - velY) * Math.min(1, dt * 8.0);

    moverRoot.position.set(wx, wy, 0);
    shadowDisc.position.set(wx, wy - 1.24 * baseSc, -0.55);
    shadowDisc.scale.setScalar(baseSc * (0.94 + Math.min(0.18, Math.abs(velX) * 0.02)));
    shadowMat.opacity = frame.shadowOpacity;

    lookTarget.set(
      Math.max(-1, Math.min(1, frame.pointerX)),
      Math.max(-1, Math.min(1, frame.pointerY))
    );
    lookSmooth.lerp(lookTarget, Math.min(1, dt * 6.0));

    const bankZ =
      Math.max(-0.24, Math.min(0.24, -velX * 0.032)) + (state.alive ? Math.sin(t * 1.1) * 0.025 : 0);
    const turnY = Math.max(-0.36, Math.min(0.36, velX * 0.048)) + lookSmooth.x * 0.24;
    const tiltX = Math.max(-0.2, Math.min(0.2, velY * 0.018)) - lookSmooth.y * 0.14;

    smoothTurnY += (turnY - smoothTurnY) * Math.min(1, dt * 8.5);
    smoothBankZ += (bankZ - smoothBankZ) * Math.min(1, dt * 8.5);
    smoothTiltX += (tiltX - smoothTiltX) * Math.min(1, dt * 8.5);

    let extraTwirl = 0;
    if (twirlProgress > 0) {
      twirlProgress = Math.max(0, twirlProgress - dt * 1.45);
      const u = 1.0 - twirlProgress;
      extraTwirl = (u * u * (3 - 2 * u)) * Math.PI * 2;
    }
    let extraSwirl = 0;
    if (swirlProgress > 0) {
      swirlProgress = Math.max(0, swirlProgress - dt * 1.35);
      const u = 1.0 - swirlProgress;
      extraSwirl = (u * u * (3 - 2 * u)) * Math.PI * 2;
    }

    mascotRoot.rotation.y = smoothTurnY + extraTwirl + extraSwirl;
    mascotRoot.rotation.z = smoothBankZ;
    mascotRoot.rotation.x = smoothTiltX;

    const hoverScale = frame.hovered ? 1.05 : 1.0;
    // Gentle bounded roam so the mascot feels alive inside its own slot/box.
    const sizeWorld = baseSc * MODEL_DIAMETER;
    const roamAmp = 0.075 * sizeWorld;
    mascotRoot.position.x = state.alive ? Math.sin(t * 0.72) * roamAmp : 0;
    const roamY = state.alive ? Math.cos(t * 0.94) * roamAmp * 0.72 : 0;
    mascotRoot.position.y =
      (state.alive ? Math.sin(t * 2.0) * 0.065 : 0) * baseSc + roamY;
    if (clickHop > 0) {
      clickHop = Math.max(0, clickHop - dt * 2.4);
      const s = Math.sin(clickHop * Math.PI);
      mascotRoot.position.y += s * 0.26 * baseSc;
      mascotRoot.scale.set(
        baseSc * hoverScale * (1 + s * 0.12),
        baseSc * hoverScale * (1 - s * 0.09),
        baseSc * hoverScale * (1 + s * 0.1)
      );
    } else {
      const breathe = state.alive ? 1.0 + Math.sin(t * 2.2) * 0.012 : 1.0;
      const ts = baseSc * hoverScale * breathe;
      const ty = ts * (state.alive ? 1.0 + Math.sin(t * 2.2 + 0.4) * 0.008 : 1.0);
      scaleVec.set(ts, ty, ts);
      mascotRoot.scale.lerp(scaleVec, Math.min(1, dt * 10));
    }

    // Independent eye tracking parallax.
    const eyeShiftX = lookSmooth.x * 0.065;
    const eyeShiftY = lookSmooth.y * 0.042;
    eyePivot.position.set(
      baseEyePos.x + eyeShiftX,
      baseEyePos.y + eyeShiftY,
      sampleSurfaceZ(baseEyePos.x + eyeShiftX, baseEyePos.y + eyeShiftY)
    );
    mouthPivot.position.set(
      baseMouthPos.x + eyeShiftX * 0.62,
      baseMouthPos.y + eyeShiftY * 0.48,
      sampleSurfaceZ(baseMouthPos.x + eyeShiftX * 0.62, baseMouthPos.y + eyeShiftY * 0.48)
    );
    eyePivot.rotation.z = lookSmooth.x * -0.07 + (state.alive ? Math.sin(t * 2.1) * 0.022 : 0);

    // Organic blinking + expression idle motion.
    if (state.alive) {
      nextBlinkIn -= dt;
      if (nextBlinkIn <= 0 && blinkTimer === 0) {
        blinkTimer = 1.0;
        nextBlinkIn = Math.random() < 0.22 ? 0.36 : 2.8 + Math.random() * 2.6;
      }
    }
    let eyeScaleY = 1.0;
    let eyeScaleX = 1.0;
    let mouthScaleY = 1.0;
    let mouthScaleX = 1.0;
    if (blinkTimer > 0) {
      blinkTimer = Math.max(0, blinkTimer - dt * 5.2);
      const b = Math.sin(blinkTimer * Math.PI);
      eyeScaleY = Math.max(0.14, 1.0 - b * 0.88);
      eyeScaleX = 1.0 + b * 0.14;
    }
    if (facePopTimer > 0) {
      facePopTimer = Math.max(0, facePopTimer - dt * 4.4);
      const pop = Math.sin(facePopTimer * Math.PI * 1.35) * facePopTimer;
      eyeScaleX *= 1.0 + pop * 0.18;
      eyeScaleY *= 1.0 - pop * 0.14;
      mouthScaleX *= 1.0 + pop * 0.14;
      mouthScaleY *= 1.0 + pop * 0.18;
    }
    if (state.alive) {
      if (state.expression === 'ready') {
        const p = 0.86 + 0.14 * (Math.sin(t * 4.2) * 0.5 + 0.5);
        mouthScaleY *= p;
        mouthScaleX *= 0.96 + 0.06 * p;
      } else if (
        state.expression === 'happy' ||
        state.expression === 'excited' ||
        state.expression === 'delight'
      ) {
        const sb = Math.sin(t * 3.1) * 0.04;
        mouthScaleX *= 1.0 + sb;
        mouthScaleY *= 1.0 - sb * 0.5;
      } else if (state.expression === 'rhythm' && rhythmCurveBase && rhythmMeshInfo) {
        const livePts = rhythmCurveBase.map(
          (p, idx) => new THREE.Vector3(p.x, p.y + Math.sin(t * 5.5 + idx * 0.28) * 0.016, p.z)
        );
        const ng = buildOrganicStrokeGeometry(
          new THREE.CatmullRomCurve3(livePts, false, 'chordal'),
          rhythmMeshInfo.rad,
          rhythmMeshInfo.segs,
          22,
          false
        );
        rhythmMeshInfo.mesh.geometry.dispose();
        rhythmMeshInfo.mesh.geometry = ng;
      }
    }
    eyePivot.scale.set(eyeScaleX, eyeScaleY, 1.0);
    mouthPivot.scale.set(mouthScaleX, mouthScaleY, 1.0);

    // Sparkle burst updates.
    sparkGroup.scale.setScalar(Math.max(0.25, baseSc));
    for (const s of sparkles) {
      if (s.life <= 0) continue;
      s.life = Math.max(0, s.life - dt);
      s.mesh.position.addScaledVector(s.vel, dt);
      s.vel.y -= 2.4 * dt;
      s.mesh.rotation.x += s.rotSpd.x * dt;
      s.mesh.rotation.y += s.rotSpd.y * dt;
      s.mesh.scale.setScalar(Math.max(0.01, (s.life / s.maxLife) * 1.15));
      if (s.life <= 0.01) s.mesh.visible = false;
    }
  };

  const render = () => {
    renderer.render(scene, camera);
  };

  const dispose = () => {
    renderer.setAnimationLoop(null);
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    });
    clayBumpTex.dispose();
    shadowTex.dispose();
    envTarget.dispose();
    renderer.dispose();
  };

  setRendererSize();

  return { resize, update, render, triggerBoop, dispose };
}

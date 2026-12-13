export type MascotStyleVariant =
  | 'solid'
  | 'tonal'
  | 'outline'
  | 'soft-tonal'
  | 'wireframe';

export type MascotExpression =
  | 'ready'
  | 'wink'
  | 'happy'
  | 'excited'
  | 'thinking'
  | 'rhythm'
  | 'surprised'
  | 'sad'
  | 'focused'
  | 'sleepy'
  | 'delight'
  | 'glitch';

export type MascotSurface = 'indigo' | 'khadi' | 'saffron' | 'mono-dark' | 'mono-light';

export const MASCOT_STYLE_OPTIONS: {
  id: MascotStyleVariant;
  label: string;
  tag: string;
  note: string;
}[] = [
  { id: 'solid', label: 'Solid Ink', tag: '01 · Bold Stamp', note: 'High-contrast silhouette inspired by print mascots' },
  { id: 'tonal', label: 'Tonal Edge', tag: '02 · M3 Elevated', note: 'Tinted M3 body with clean crisp structural border' },
  { id: 'outline', label: 'Sticker Rim', tag: '03 · Die-Cut Sticker', note: 'Framed card sticker edge for overlays & cards' },
  { id: 'soft-tonal', label: 'Soft Khadi', tag: '04 · Whisper Seal', note: 'Borderless soft wash for subtle background cues' },
  { id: 'wireframe', label: 'Wireframe', tag: '05 · Blueprint Trace', note: 'Hollow vector strokes for scroll path tracing' },
];

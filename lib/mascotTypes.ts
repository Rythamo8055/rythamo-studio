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
  { id: 'outline', label: 'Clay Saffron', tag: '01 · 3D Clay', note: 'Smooth Saffron clay with an Indigo >_ face — works on Indigo and Khadi' },
  { id: 'solid', label: 'Khadi Ceramic', tag: '02 · 3D Neumorphic', note: 'Matte Khadi ceramic with Indigo >_ face and Saffron bevel collar' },
];

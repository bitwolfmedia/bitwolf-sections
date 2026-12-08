// The fixed lists of section tones and button colours. The classes they map to live in
// src/styles/theme.css (.tone-<name>, .btn--<colour>, .btn--outline). Keep the two in step:
// `npm test` fails if a name here has no class there. Sanity offers exactly these choices.

export const TONES = ['light', 'tinted', 'dark', 'primary-l-4', 'primary-l-3', 'primary', 'primary-d-2', 'primary-d-4', 'secondary', 'tertiary'] as const;
export type Tone = (typeof TONES)[number];

/** Studio labels for each tone. */
export const TONE_LABELS: Record<Tone, string> = {
  light: 'Page',
  tinted: 'Tinted',
  dark: 'Dark',
  'primary-l-4': 'Brand, palest',
  'primary-l-3': 'Brand, light',
  primary: 'Brand',
  'primary-d-2': 'Brand, dark',
  'primary-d-4': 'Brand, darkest',
  secondary: 'Secondary',
  tertiary: 'Tertiary',
};

export const BUTTON_COLOURS = ['primary', 'secondary', 'tertiary', 'dark', 'light', 'white', 'black'] as const;
export type ButtonColour = (typeof BUTTON_COLOURS)[number];

/** A button style: a colour, its outline version, or 'outline' alone (outline in the tone's default colour). */
export const BUTTON_STYLES = [...BUTTON_COLOURS.flatMap((c) => [c, `${c}-outline`] as const), 'outline'] as const;
export type ButtonStyle = (typeof BUTTON_STYLES)[number];

/** "secondary-outline" → "btn btn--secondary btn--outline". No style → the tone's default button. */
export function btnClass(style?: ButtonStyle | string): string {
  if (!style) return 'btn';
  const [colour, outline] = style === 'outline' ? [undefined, true] : [style.replace(/-outline$/, ''), style.endsWith('-outline')];
  return ['btn', colour && `btn--${colour}`, outline && 'btn--outline'].filter(Boolean).join(' ');
}

/** Class for a section's tone. */
export const toneClass = (tone: Tone = 'light') => `tone-${tone}`;

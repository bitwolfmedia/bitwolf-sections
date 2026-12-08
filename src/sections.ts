// The catalogue. One entry per section in src/components/stitch, with the example props the
// gallery renders it with. Add an entry here whenever you add a section.
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import IconTiles1202 from '@components/stitch/IconTiles1202.astro';

export interface SectionEntry {
  /** file name without .astro, also the id used by `npm run copy` */
  name: string;
  component: AstroComponentFactory;
  /** Code Stitch number, for finding the original */
  stitch?: number;
  title: string;
  notes?: string;
  tags: string[];
  /** other files this section imports, copied along with it */
  needs: string[];
  examples: { label: string; props: Record<string, unknown> }[];
}

const tiles = [
  { icon: 'briefcase', title: 'Service one', text: 'A sentence or two about this service. The first and last tiles span two columns on desktop.' },
  { icon: 'coins', title: 'Service two', text: 'A short line about this service.' },
  { icon: 'scale', title: 'Service three', text: 'A short line about this service.' },
  { icon: 'percent', title: 'Service four', text: 'A short line about this service.' },
  { icon: 'clipboard', title: 'Service five', text: 'A short line about this service.' },
  { icon: 'bank', title: 'Service six', text: 'A sentence or two about this service. Give a tile an href and the whole tile becomes a link.', href: '#' },
];

export const sections: SectionEntry[] = [
  {
    name: 'IconTiles1202',
    component: IconTiles1202,
    stitch: 1202,
    title: 'Bento outlined icon tiles',
    notes: 'Services or features. Bento layout with 2, 6 or 10 items; plain grid otherwise. Takes any tone; dark by default, like the original stitch.',
    tags: ['services', 'features', 'icons'],
    needs: ['src/components/Icon.astro', 'src/lib/theme.ts'],
    examples: [
      { label: 'Dark', props: { eyebrow: 'Our services', title: 'Everything you need, in one place', button: { label: 'View all', href: '#' }, items: tiles } },
      { label: 'Light', props: { eyebrow: 'Our services', title: 'Everything you need, in one place', tone: 'light', items: tiles } },
      { label: 'Brand', props: { eyebrow: 'Our services', title: 'Everything you need, in one place', tone: 'primary', button: { label: 'View all', href: '#', style: 'light-outline' }, items: tiles } },
    ],
  },
];

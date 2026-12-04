import type { ImageMetadata } from 'astro';

// Photos live in src/assets/img so Astro can resize them, convert them and build srcsets.
// Drop a file in that folder and refer to it by its file name without the extension.
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.{webp,jpg,jpeg,png,avif}', { eager: true });

/** The imported image. Fails the build if the file doesn't exist, so a typo never ships. */
export function img(key: string): ImageMetadata {
  const hit = Object.entries(photos).find(([path]) => path.replace(/^.*\//, '').replace(/\.\w+$/, '') === key);
  if (!hit) throw new Error(`No image named "${key}" in src/assets/img`);
  return hit[1].default;
}

// How wide each kind of image displays, so phones download small files and big screens get sharp ones.
const SIZES = {
  full: '100vw',
  half: '(min-width: 900px) 640px, 100vw',
  third: '(min-width: 900px) 420px, (min-width: 600px) 50vw, 100vw',
} as const;
const WIDTHS = [360, 540, 720, 960, 1280, 1600, 1920];

/** widths + sizes for <Image>: candidate widths up to the file's own width, never upscaled. */
export function responsive(image: ImageMetadata, size: keyof typeof SIZES = 'half') {
  const widths = WIDTHS.filter((w) => w < image.width);
  return { widths: [...widths, image.width], sizes: SIZES[size] };
}

/**
 * Photo lookup. Finds photos dropped into src/assets/photos/ by file name
 * (any of .jpg .jpeg .png .webp .avif), so adding a photo needs no code change.
 * The names to use are listed in site.ts → photos and in PHOTOS.md.
 */
import type { ImageMetadata } from 'astro';
import { photos, SHOW_DEMO_LABELS, type PhotoName } from '../content/site';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase();
  byName.set(base, mod.default);
}

/** The optimisable image for a photo space, or undefined if not added yet. */
export function getPhoto(name: PhotoName): ImageMetadata | undefined {
  return byName.get(photos[name].file);
}

/** Absolute URL of an added photo (for structured data), or undefined. */
export function photoUrl(name: PhotoName, site: URL | undefined): string | undefined {
  const img = getPhoto(name);
  return img ? new URL(img.src, site ?? 'http://localhost:4321').toString() : undefined;
}

/**
 * Whether a photo space should take up room on the page: always when the
 * photo exists, and as a labelled placeholder while demo labels are on.
 */
export function showPhoto(name: PhotoName): boolean {
  return Boolean(getPhoto(name)) || SHOW_DEMO_LABELS;
}

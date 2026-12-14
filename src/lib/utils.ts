/**
 * Small helpers shared across the site.
 */

/**
 * Prefix an internal path with the deploy base path so links work both at the
 * domain root (Cloudflare, "/") and in a sub-folder (GitHub Pages,
 * "/salah-breidi-site/"). External links, mailto:, tel: and #anchors are
 * returned unchanged.
 *
 *   url('/about/')             → '/salah-breidi-site/about/'
 *   url('images/og-image.png') → '/salah-breidi-site/images/og-image.png'
 */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Absolute URL (used for canonical, Open Graph and structured data). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (/^https?:/.test(path)) return path;
  return new URL(url(path), site ?? 'http://localhost:4321').toString();
}

/** True when the current page is (or is inside) the given nav href. */
export function isActive(current: string, href: string): boolean {
  const strip = (p: string) => p.split('?')[0].replace(/\/+$/, '') || '/';
  const cur = strip(current);
  const target = strip(url(href));
  return cur === target || (strip(href) !== '/' && cur.startsWith(`${target}/`));
}

/** Format a date in UK style, e.g. 12 March 2026. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Approximate reading time in minutes (220 words per minute). */
export function readingTime(text = ''): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

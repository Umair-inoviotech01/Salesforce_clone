const ABSOLUTE_URL = /^(?:[a-z][a-z0-9+.-]*:)?\/\//i;

/**
 * Resolve a public asset path against Vite's base URL so the site works both at
 * the domain root (dev, Netlify) and under a sub-path (GitHub Pages).
 */
export function asset(src) {
  if (!src || ABSOLUTE_URL.test(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const path = src.startsWith('/') ? src : `/${src}`;
  return `${base}${path}`;
}

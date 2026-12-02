// Prefix a site-relative path with the configured base (/IntroDH-Spring2027 on GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function isCurrent(pathname: string, href: string): boolean {
  const target = url(href);
  return target === url('/') ? pathname === target : pathname.startsWith(target);
}

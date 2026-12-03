// Prefix a site-relative path with the configured base (/IntroDH-Spring2027 on GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function isCurrent(pathname: string, href: string): boolean {
  const target = url(href);
  return target === url('/') ? pathname === target : pathname.startsWith(target);
}

// Fragment id for a heading: "Mapping and Spatial Analysis" → "mapping-and-spatial-analysis".
export function fragment(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// The file in the repository that a page is written in, for the footer's source link.
// A path ending in "/" is a folder of files (the weeks, the staff).
const SOURCES: Record<string, string> = {
  '/': 'src/content/intro.mdx',
  '/schedule/': 'src/content/weeks/',
  '/assignments/': 'src/pages/assignments.mdx',
  '/policies/': 'src/pages/policies.mdx',
  '/resources/': 'src/pages/resources/index.mdx',
  '/staff/': 'src/content/staff/',
  '/announcements/': 'src/content/announcements/',
};

export function sourceFor(pathname: string): string | undefined {
  const path = pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
  const resource = path.match(/^\/resources\/([^/]+)\/$/);
  return resource ? `src/content/resources/${resource[1]}.md` : SOURCES[path];
}

// Dates in front matter are plain calendar dates (2027-01-26); zod coerces them to UTC midnight,
// so every formatter reads them back in UTC to avoid off-by-one days.
const opts = { timeZone: 'UTC' } as const;

const long = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', ...opts });
const weekdayShort = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...opts });
const monthDay = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', ...opts });
const dayOnly = new Intl.DateTimeFormat('en-US', { day: 'numeric', ...opts });
const month = new Intl.DateTimeFormat('en-US', { month: 'short', ...opts });

export const formatDate = (d: Date) => long.format(d);
export const formatSession = (d: Date) => weekdayShort.format(d); // "Tue, Jan 26"
export const formatMonthDay = (d: Date) => monthDay.format(d); // "Jan 26"
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** "Jan 26–28" or "Mar 30 – Apr 1" */
export function formatRange(a: Date, b: Date): string {
  if (a.getTime() === b.getTime()) return monthDay.format(a);
  if (month.format(a) === month.format(b)) return `${monthDay.format(a)}–${dayOnly.format(b)}`;
  return `${monthDay.format(a)} – ${monthDay.format(b)}`;
}

/** Calendar date of "today" as a UTC-midnight Date, so it compares with front-matter dates. */
export function today(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

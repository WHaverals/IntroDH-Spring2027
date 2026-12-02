import { getCollection, type CollectionEntry } from 'astro:content';

import { today } from './date';

export type Week = CollectionEntry<'weeks'>;
export type Session = Week['data']['sessions'][number];

const DAY = 86400000;

export async function getWeeks(): Promise<Week[]> {
  const weeks = await getCollection('weeks');
  return weeks.sort((a, b) => a.data.week - b.data.week);
}

export const weekRange = (week: Week) => {
  const dates = week.data.sessions.map((s) => s.date.getTime());
  return [new Date(Math.min(...dates)), new Date(Math.max(...dates))] as const;
};

export const sessionId = (s: Session) => s.date.toISOString().slice(0, 10);

/** The week in progress (from the Sunday before to the Sunday after), else the next one, else the last. */
export function currentWeek(weeks: Week[]): Week | undefined {
  const now = today().getTime();
  return (
    weeks.find((w) => {
      const [first, last] = weekRange(w);
      return now >= first.getTime() - 2 * DAY && now <= last.getTime() + 3 * DAY;
    }) ??
    weeks.find((w) => weekRange(w)[0].getTime() > now) ??
    weeks.at(-1)
  );
}

/** Upcoming sessions, soonest first (before the term starts: the first ones). */
export function upcoming(weeks: Week[], count = 2): { week: Week; session: Session }[] {
  const now = today().getTime();
  return weeks
    .flatMap((week) => week.data.sessions.map((session) => ({ week, session })))
    .filter(({ session }) => session.date.getTime() >= now && !session.cancelled)
    .slice(0, count);
}

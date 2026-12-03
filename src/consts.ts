export const SITE_TITLE = 'Introduction to Digital Humanities';
export const SITE_DESCRIPTION =
  'Course website for Introduction to Digital Humanities (HUM 346 / ENG 256 / CDH 346), Princeton University, Spring 2027.';
export const SITE_URL = 'https://whaverals.github.io';
export const BASE = '/IntroDH-Spring2027';

export const COURSE = {
  codes: ['HUM 346', 'ENG 256', 'CDH 346'],
  term: 'Spring 2027',
  university: 'Princeton University',
  meets: 'Tuesdays & Thursdays, 10:40 am – 12:00 pm',
  room: 'Room TBD',
  distribution: 'LA or QCR',
  instructor: 'Wouter Haverals',
  email: 'wouter.haverals@princeton.edu',
  firstDay: '2027-01-26',
  lastDay: '2027-04-22',
  recess: { label: 'Spring recess', from: '2027-03-13', to: '2027-03-21' },
};

export const NAV = [
  { label: 'Schedule', href: '/schedule/' },
  { label: 'Assignments', href: '/assignments/' },
  { label: 'Policies', href: '/policies/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Staff', href: '/staff/' },
];

export const REPO = 'https://github.com/WHaverals/IntroDH-Spring2027';

export const LINKS = [
  { label: 'Email', href: `mailto:${COURSE.email}` },
  { label: 'GitHub', href: REPO },
];

export const CITATION = {
  doi: '10.5281/zenodo.11100458', // TODO: new deposit for Spring 2027
  author: 'Haverals, Wouter',
  year: '2027',
};

export const SESSION_TYPES = {
  discussion: { label: 'Discussion', hue: 'blue' },
  lab: { label: 'Lab', hue: 'red' },
  present: { label: 'Present', hue: 'teal' },
  guest: { label: 'Guest', hue: 'gold' },
  'field-trip': { label: 'Field trip', hue: 'gold' },
  'no-class': { label: 'No class', hue: 'none' },
} as const;

export type SessionType = keyof typeof SESSION_TYPES;

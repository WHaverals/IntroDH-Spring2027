import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import sharp from 'sharp';

import { COURSE, NAV, SITE_TITLE } from '@/consts';

const font = await readFile('src/styles/fonts/IBMPlexMono-Regular.woff2');
const fontBold = await readFile('src/styles/fonts/IBMPlexMono-SemiBold.woff2');

export const getStaticPaths = (async () => [
  { params: { slug: 'index' }, props: { title: SITE_TITLE } },
  ...NAV.map(({ label }) => ({ params: { slug: label.toLowerCase() }, props: { title: label } })),
  { params: { slug: 'announcements' }, props: { title: 'Announcements' } },
]) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const subtitle = props.title === SITE_TITLE ? `${COURSE.codes.join(' · ')} — ${COURSE.university}, ${COURSE.term}` : SITE_TITLE;
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: 80,
          background: '#e6effb',
          color: '#142033',
          fontFamily: 'IBM Plex Mono',
        },
        children: [
          { type: 'div', props: { style: { fontSize: 56, lineHeight: 1.25, fontWeight: 600 }, children: props.title } },
          { type: 'div', props: { style: { fontSize: 28, color: '#526077' }, children: subtitle } },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'IBM Plex Mono', data: font, weight: 400 },
        { name: 'IBM Plex Mono', data: fontBold, weight: 600 },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

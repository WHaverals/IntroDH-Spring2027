import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { experimental_AstroContainer } from 'astro/container';
import mdxRenderer from '@astrojs/mdx/server.js';

import { BASE, SITE_DESCRIPTION, SITE_TITLE } from '@/consts';

const container = await experimental_AstroContainer.create();
container.addServerRenderer({ renderer: mdxRenderer, name: 'mdx' });

// A feed of the announcements, so students can subscribe instead of checking.
export const GET: APIRoute = async () => {
  const announcements = (await getCollection('announcements')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return rss({
    title: `${SITE_TITLE}: announcements`,
    description: SITE_DESCRIPTION,
    site: new URL(`${BASE}/`, import.meta.env.SITE).href,
    items: await Promise.all(
      announcements.map(async (a) => {
        const { Content } = await render(a);
        return {
          link: `announcements/#${a.id}`,
          title: a.data.title,
          pubDate: a.data.date,
          content: await container.renderToString(Content),
        };
      }),
    ),
  });
};

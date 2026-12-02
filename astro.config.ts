import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

import { BASE, SITE_URL } from './src/consts';

export default defineConfig({
  site: SITE_URL,
  base: BASE,
  trailingSlash: 'always',
  integrations: [sitemap(), mdx()],
  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },
});

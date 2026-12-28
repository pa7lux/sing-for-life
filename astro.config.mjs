import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://singingfor.life',
  trailingSlash: 'never',
  // /krapivie.html on disk is served as /krapivie, the same addresses as on the old site
  build: { format: 'file' },
  // the texts are typeset by hand: quotes and dashes stay exactly as written
  markdown: { processor: satteri({ features: { gfm: false, smartPunctuation: false } }) },
  integrations: [mdx(), sitemap()],
});

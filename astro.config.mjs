import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://ashleylyh.github.io',
  integrations: [mdx(), sitemap(), tailwind({ applyBaseStyles: false })],
  // old URL from before the CV page was split into About Me + Experience
  // and the people-tracking page before its title typo was fixed
  redirects: {
    '/cv': '/about',
    '/projects/people-tracking-and-counting-for-statistical-analys': '/projects/people-tracking-and-counting-for-statistical-analysis',
  },
});
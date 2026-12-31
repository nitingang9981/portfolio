// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://nitin-gangasagar.vercel.app',
  // Pages are still built ahead of time. Only the /api routes run on request.
  adapter: vercel({ maxDuration: 30 }),
  integrations: [sitemap()],
  image: {
    // Astro's built-in image optimization handles WebP/AVIF automatically
  },
});

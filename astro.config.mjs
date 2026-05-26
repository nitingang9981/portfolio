// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://your-domain.com',
  integrations: [sitemap()],
  image: {
    // Astro's built-in image optimization handles WebP/AVIF automatically
  },
});

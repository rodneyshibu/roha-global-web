// @ts-check
import { defineConfig } from 'astro/config';

// Static output — deployed to Cloudflare Pages (build: `npm run build`, output: `dist`).
// Set `site` to the production domain once it is connected (used for canonical URLs).
export default defineConfig({
  // site: 'https://rohaglobal.com',
  build: { inlineStylesheets: 'auto' },
});

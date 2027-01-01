import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from /<repository>/.
// When SOCODAM has its own domain, set SITE_URL to it and BASE_PATH to "/".
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://pomevofred-cloud.github.io',
  base: process.env.BASE_PATH ?? '/socodam-landing-page/',
  trailingSlash: 'always',
  // Inline the small stylesheet so nothing blocks the first paint.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});

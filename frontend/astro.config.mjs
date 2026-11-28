import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// astro.config.mjs does not get Vite-loaded .env values, so read only the
// public site URL directly. All private tokens stay in src/lib/strapi.ts.
let site = process.env.PUBLIC_SITE_URL;
if (!site) {
  try {
    const env = readFileSync(new URL('./.env', import.meta.url), 'utf8');
    const match = env.match(/^PUBLIC_SITE_URL=(.*)$/m);
    if (match) site = match[1].trim().replace(/^['"]|['"]$/g, '');
  } catch {
    // No local .env; fall back below.
  }
}

export default defineConfig({
  site: site || 'http://localhost:4321',
  output: 'static',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: {
    build: { target: 'es2022' },
  },
});

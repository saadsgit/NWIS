// @ts-check
import { defineConfig } from 'astro/config';

// Static build: `npm run build` outputs plain HTML/CSS/JS to ./dist,
// which can be uploaded to any web host (Apache, Nginx, S3, Netlify, etc.).
//
// SITE_URL and BASE_PATH let the same code be served from a sub-folder
// (e.g. GitHub Pages: SITE_URL=https://saadsgit.github.io BASE_PATH=/NWIS).
// Without them the site builds for the real domain root.
const site = process.env.SITE_URL || 'https://www.newworldschool.com.sa';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  image: {
    // Responsive images get srcset/sizes automatically.
    layout: 'constrained',
  },
});

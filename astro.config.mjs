// @ts-check
import { defineConfig } from 'astro/config';

// Static build: `npm run build` outputs plain HTML/CSS/JS to ./dist,
// which can be uploaded to any web host (Apache, Nginx, S3, Netlify, etc.).
export default defineConfig({
  site: 'https://www.newworldschool.com.sa',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  image: {
    // Responsive images get srcset/sizes automatically.
    layout: 'constrained',
  },
});

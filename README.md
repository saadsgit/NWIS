# New World International School website

A redesign of [newworldschool.com.sa](https://www.newworldschool.com.sa/), built with [Astro](https://astro.build/) as a fully static site. It keeps the school's logo and blue-and-white identity, and carries over all content from the current site.

## Quick start

Requires Node.js 22.23.4 or newer (Astro 7's minimum).

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into ./dist
npm run preview  # serve the production build locally
npm run check    # type-check all pages and components
```

### Viewing in VS Code

1. Clone the repo and open the folder in VS Code (**File → Open Folder…**).
2. Accept the prompt to install the recommended **Astro** extension (syntax highlighting for `.astro` files).
3. Open the terminal (**Terminal → New Terminal**) and run `npm install`, then `npm run dev`.
4. Ctrl/Cmd-click the `http://localhost:4321/` link in the terminal. Pages reload automatically when you save a file.

## Deploying

`npm run build` produces plain HTML, CSS, JS and optimised images in `dist/`. Upload the **contents** of `dist/` to the web root of any static host (the current Apache/cPanel hosting works, as do Netlify, Vercel, Cloudflare Pages or S3).

- `public/.htaccess` adds 301 redirects from every old URL (`about.html`, `kinder.html`, `terms.html`, `gallery.php`, …) to its new page, so existing links and Google results keep working. It is used automatically on Apache hosts.
- The **Gallery** page links each album to the existing `galview.php?functionId=…` pages, so keep `galview.php` and the `img/20xx-20xx/` photo folders on the server when you deploy.

## Pages

| URL | Content |
| --- | --- |
| `/` | Home: hero, accreditations, programmes, stats, achievements, testimonials, gallery, map |
| `/about/` | Who we are, vision, mission, aims |
| `/leadership/` | Leadership team and messages (tabbed) |
| `/graduate-profile/` | The eight graduate attributes |
| `/accolades/` | Academic honours and a filterable trophy gallery |
| `/programmes/` and `/programmes/{kindergarten,primary,middle,high}/` | Cambridge Pathway overview and one page per stage |
| `/external-exams/` | Checkpoint, IGCSE, AS & A Level, subject codes, university notes |
| `/teaching-learning/` | Smart classrooms, 21st-century skills, safety |
| `/admissions/` | Six-step process, documents, downloadable forms, fees and terms |
| `/admissions/uniform/` | Uniform guide |
| `/campus/` | Facilities, photo tour, library, anti-bullying, university visits |
| `/students/` | Student Council, houses, mentoring, counselling |
| `/parents/` | EdConnect LMS, Parent Council, quick links |
| `/alumni/` | Alumni stories and yearly graduate lists (PDF) |
| `/gallery/` | Event albums filtered by school year |
| `/contact/` | Contact cards, enquiry form, map, staff directory |

## Editing content

Most content lives in small, typed data files, so routine updates don't require touching page layouts:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Phone, email, address, admissions year, social links, LMS link, navigation menu, home-page stats |
| `src/data/news.ts` | Latest achievements (the first five appear on the home page) |
| `src/data/programmes.ts` | Kindergarten / Primary / Middle / High School text and photos |
| `src/data/subjects.ts` | IGCSE / AS & A Level / O Level subject codes and university notes |
| `src/data/leadership.ts` | Leadership team and their messages |
| `src/data/contacts.ts` | Staff directory on the Contact page |
| `src/data/accolades.ts` | Trophy gallery on the Accolades page |
| `src/data/alumni.ts` | Alumni stories and yearly PDF lists |
| `src/data/testimonials.ts` | Graduate testimonials carousel |
| `src/data/gallery.ts` | Event albums. To add one, save its cover as `src/assets/gallery/<album-id>.jpg` and add a line at the top of the list |

Downloadable forms and PDFs are in `public/documents/`. Replace a file with one of the same name to update it.

### Changing the admissions year

Edit `admissionsYear` in `src/data/site.ts`. The announcement bar, hero button, admissions page and call-to-action banners all update together.

## Design system

- **Colours** (in `src/styles/global.css`): primary blue `#0d19a3` and navy `#080f5b` from the original site, white backgrounds, and the logo's yellow (`#ffcc00`) as a small accent.
- **Type**: Fraunces for headings and Plus Jakarta Sans for body text, both self-hosted (no Google Fonts requests).
- **Icons**: Lucide (UI) and Simple Icons (Facebook/Instagram), inlined at build time.
- **Logo**: the original emblem and wordmark, cropped from the current site header into separate transparent PNGs in `src/assets/brand/`.

## Accessibility and performance

- Semantic landmarks, a skip link, visible focus rings, ARIA-correct menus, tabs and carousel, and keyboard support (Esc closes menus, arrow keys switch tabs).
- Animations respect `prefers-reduced-motion`. All content is readable without JavaScript.
- Images are converted to responsive WebP with `srcset`, and below-the-fold images are lazy-loaded.
- No framework JavaScript ships to the browser, only one small script for menus, sliders, tabs and the lightbox.

## Notes

- The **Contact** form opens the visitor's email app with the message pre-filled, so no server is needed. To receive submissions directly instead, point the form at a form service (e.g. Formspree) or a small backend.
- The home-page statistics (students, teachers, awards) are taken from the current site. The "50+ nationalities" figure comes from the current About page. Update them in `src/data/site.ts`.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main` (and on manual runs). In the repository settings, set **Pages > Source** to **GitHub Actions**. The live site is at <https://saadsgit.github.io/NWIS/>.

The site is served from a sub-folder there, so the workflow sets two environment variables that `astro.config.mjs` reads:

- `SITE_URL`: the origin, used for canonical URLs and social image links (default `https://www.newworldschool.com.sa`).
- `BASE_PATH`: the sub-folder (default `/`).

Internal links and `public/` file URLs go through the `url()` helper in `src/utils/url.ts`, which adds the base path. Use it for any new root-relative link, for example `href={url('/about/')}`.

To deploy at the real domain root, run `npm run build` without those variables and upload `dist/`.

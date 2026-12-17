# Chandra Prakash Singh — Portfolio

An editorial, newspaper-style developer portfolio built with **React 19**, **React Router 7**, **Tailwind CSS 4** and **Vite**.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Updating content

Almost everything lives in [`src/data/portfolio.js`](src/data/portfolio.js):

| What | Where |
| --- | --- |
| Name, email, phone, location, education | `profile` |
| Home page stats | `stats` |
| Products (text, tech stack, features, links) | `projects` |
| Services (one page each at `/services/<slug>`) | `services` |
| "From Idea to Launch" steps and the Services FAQ | `workProcess`, `serviceFaqs` |
| Skills and icons | `skillGroups` |
| Experience timeline | `experience` |
| Social links | `socials` |

- **Links:** fill `liveUrl` / `githubUrl` on a project, or `href` on a social link. Empty links are hidden automatically, so nothing on the site points nowhere.
- **Project screenshots:** put a 16:10 image (e.g. 1440×900) in `src/assets/projects/` and set its file name as the project's `image`; no import needed.
- **Photos:** replace `src/assets/hero-portrait.webp` (1023×1364) and `src/assets/about-photo.webp` (800×1000). Keep similar proportions, and update the `width`/`height` attributes in `HeroPortrait.jsx` / `About.jsx` if they change.
- **Colours and fonts:** the site is dark only. All colour and font tokens live in the `@theme` block of `src/index.css`. Headings use the expanded width of the same font (Archivo) as the text.
- **The slash:** the lime slash from the `</>` logo is the one recurring shape. `Slash` and `SlashList` in `src/components/ui.jsx` draw it; `HeroPortrait.jsx` uses it to frame the photo, `SlashField` draws it behind inner-page headings, and the page-change animation (`::view-transition` in `src/index.css`) sweeps it across the screen.
- **Background animation:** `NeuralField.jsx` draws the turning 3D neural network behind every page. The `lime(…)` values in `draw` set how bright it is, `SIGNAL_SPEED` how fast signals travel and `SPIN` how fast it turns. It starts below the navbar (`.neural-field` in `src/index.css`) and stands still for visitors who prefer reduced motion.
- **Contact form:** sending it opens WhatsApp with the visitor's name, email, topic and message ready to send to `profile.whatsapp` (country code included). Change that number to receive the messages elsewhere.
- **Services:** each entry in `services` lists its `deliverables`, the skills in `tech` (names from `skillGroups`, shown with their icons), related products in `projects` (product slugs) and the Contact form `topic` its "Start a project" button picks.
- **Offer pop-up:** the "Offer available now" pop-up (`OfferPopup.jsx`) takes its text from `offer` in `src/data/portfolio.js`. It opens a moment after every page load (after the intro), and once closed a small "Offer" button at the bottom left brings it back. Fill `points` for a checklist and `endsAt` for a countdown (the offer hides itself after that date); `active: false` turns it off. "Claim on WhatsApp" opens a chat to `profile.whatsapp` with `whatsappText` filled in.
- **Intro and cursor:** the intro (`Preloader.jsx`) plays on every page load and reload, not when moving between pages; `index.html` decides whether to show it. The trailing cursor ring is `Cursor.jsx`; give any element `data-cursor="Word"` to show that word over it. Both are skipped for touch screens or reduced motion.
- **Share image:** `public/og-image.jpg` (1200×630) is the preview shown when the site is shared. It repeats the Home headline and photo, so redo it if either changes.

## Configuration (`.env`)

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Your live URL, e.g. `https://yourname.dev`. Makes link previews work on WhatsApp, LinkedIn and X. |

## Deploying

The site is a single-page app. Rewrites that send every route to `index.html` are already included:

- **Vercel:** `vercel.json`
- **Netlify:** `public/_redirects`

Build command: `npm run build`. Output directory: `dist`.

> **Note:** the build script forces `NODE_ENV=production` through `cross-env`. If `NODE_ENV=development` is set globally on your machine, Vite would otherwise ship React's slower development bundle.

## Project structure

```
src/
  components/   Navbar, MobileMenu, Footer, HeroPortrait, Ticker, ProjectCard, ProjectPanel, ProjectPreview, ui helpers
  pages/        Home, Projects, ProjectDetail, About, Skills, Experience, Certificates, Contact, NotFound
  data/         portfolio.js (all content)
  assets/       photos
  routes.jsx    route table
public/         favicon, share image, deploy rewrites
```

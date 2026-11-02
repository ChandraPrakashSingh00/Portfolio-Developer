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
| Projects (text, tech stack, features, links) | `projects` |
| Skills and icons | `skillGroups` |
| Experience timeline | `experience` |
| Social links | `socials` |

- **Links:** fill `liveUrl` / `githubUrl` on a project, or `href` on a social link. Empty links are hidden automatically, so nothing on the site points nowhere.
- **Project screenshots:** put a 16:10 image (e.g. 1440×900) in `src/assets/projects/` and set its file name as the project's `image`; no import needed.
- **Photos:** replace `src/assets/hero-portrait.webp` (1023×1364) and `src/assets/about-photo.webp` (800×1000). Keep similar proportions, and update the `width`/`height` attributes in `Home.jsx` / `About.jsx` if they change.
- **Resume:** replace `public/resume.pdf`.
- **Colours:** light theme tokens live in the `@theme` block of `src/index.css`, and the dark "Night Edition" overrides sit under `[data-theme='dark']`. Visitors switch themes from the navbar, and their choice is remembered.
- **Share image:** `public/og-image.jpg` (1200×630) is the preview shown when the site is shared.

## Configuration (`.env`)

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Your live URL, e.g. `https://yourname.dev`. Makes link previews work on WhatsApp, LinkedIn and X. |
| `VITE_FORM_ENDPOINT` | Optional [Formspree](https://formspree.io) endpoint. With it, the contact form delivers messages straight to your inbox. Without it, the form opens the visitor's email app. |

## Deploying

The site is a single-page app. Rewrites that send every route to `index.html` are already included:

- **Vercel:** `vercel.json`
- **Netlify:** `public/_redirects`

Build command: `npm run build`. Output directory: `dist`.

> **Note:** the build script forces `NODE_ENV=production` through `cross-env`. If `NODE_ENV=development` is set globally on your machine, Vite would otherwise ship React's slower development bundle.

## Project structure

```
src/
  components/   Masthead, Navbar, MobileMenu, Footer, ProjectRow, ProjectCard, ProjectPreview, ui helpers
  pages/        Home, Projects, ProjectDetail, About, Skills, Experience, Contact, NotFound
  data/         portfolio.js (all content)
  assets/       photos
  routes.jsx    route table
  theme.js      light/dark theme store
public/         favicon, resume, share image, deploy rewrites
```

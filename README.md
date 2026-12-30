# Varun Verma — Creative Technologist & Digital Builder

Production-ready, multi-page editorial portfolio for **Varun Verma** (`@vrvxrun`, Ludhiana, Punjab, India), deployed on **Cloudflare Pages** at [https://vrvarun.pages.dev/](https://vrvarun.pages.dev/).

Built with React, Vite, TypeScript, React Router, Tailwind CSS v4, Lucide React, and Recharts.

## Key Features

- **100% Read-Only Public Site** — all public pages read directly from `src/data/portfolioData.ts` with no exposed CMS controls, drawers, or edit badges.
- **Unlinked `/admin` Data-Export Workbench** — visit `/admin` directly (excluded from navigation, command palette, `sitemap.xml`, and `robots.txt`) to edit profile details, social channels, certifications (including verification links and `/public` image paths), and projects/products, then copy or download the regenerated `src/data/portfolioData.ts` to commit to `main`. Zero secrets or passwords are stored in the repository.
- **Three Live-Switchable Colour Palettes** (*Pine & Vermilion*, *Cobalt & Alabaster*, *Amber & Charcoal*) supporting Light & Dark modes via CSS custom properties (`src/styles/tokens.css`), controlled from the compact header popover and theme toggle.
- **Command Palette** (`Ctrl + K`, `⌘ + K`, or `/`) for fuzzy search across public pages, products, projects, skills, certifications, palettes, and theme switching.
- **Cross-Linked Archive** — combined URL-synchronized filtering (`category`, `cert`, `skill`, `q`) with browser back/forward support.
- **Interactive Skill Charts** — Recharts Bar / Radar toggle for self-assessed indicators.
- **Printable A4 Resume** — four tabbed views, Copy Summary button with toast notification, and dedicated `@media print` styling.
- **Cloudflare Pages Ready** — includes `public/_redirects` for SPA fallback routing, canonical URLs, Open Graph metadata, `public/robots.txt`, and `public/sitemap.xml`.

## Tech Stack

- **React 19** + **Vite 8** + **TypeScript**
- **React Router DOM** (lazy-loaded routes + custom 404)
- **Tailwind CSS v4** (`@tailwindcss/vite`) + CSS Custom Properties
- **Lucide React** icons
- **Recharts** visualizations
- **Google Fonts**: Space Grotesk, Inter, JetBrains Mono, Playfair Display

## Commands

```bash
npm install         # Install dependencies
npm run dev         # Start local dev server
npm run typecheck   # TypeScript verification (no emit)
npm run lint        # Run ESLint
npm run build       # Type-check and build production bundle to dist/
npm run preview     # Preview built dist/ locally
```

## Updating Portfolio Content

1. Open `/admin` in your browser.
2. Edit profile, social links, certifications, or projects/products.
3. Place any new images in `public/` and reference them as `"/project-name.png"` or `"/cert-name.png"`.
4. Click **Copy `portfolioData.ts`** or **Download `.ts`**, replace `src/data/portfolioData.ts`, and commit to `main`. Cloudflare Pages redeploys automatically.

## Contact Form Endpoint (Optional)

Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` (Formspree, Resend proxy, or custom JSON POST endpoint). When unset, the form validates input and saves a local preview in browser `localStorage` without falsely claiming an email was sent.

## Deployment

- **Cloudflare Pages**: `npm run build`, output directory `dist`. `public/_redirects` handles SPA deep-link routing (`/*    /index.html   200`).
- **Vercel / Netlify**: `vercel.json` and `netlify.toml` are also included.

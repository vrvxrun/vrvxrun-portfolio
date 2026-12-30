# Varun Verma — Personal Portfolio

Personal portfolio for **Varun Verma** (`@vrvxrun`, Ludhiana, Punjab, India), deployed on **Cloudflare Pages** at [https://vrvarun.pages.dev/](https://vrvarun.pages.dev/).

Built with React, Vite, TypeScript, React Router, Tailwind CSS v4, Lucide React, and Recharts.

## Key Features

- **Read-Only Public Site** — all pages read directly from `src/data/portfolioData.ts`.
- **Three Switchable Colour Palettes** (*Pine & Vermilion*, *Cobalt & Alabaster*, *Amber & Charcoal*) supporting Light & Dark modes via CSS custom properties (`src/styles/tokens.css`).
- **Command Palette** (`Ctrl + K`, `⌘ + K`, or `/`) for fuzzy search across pages, projects, skills, certifications, palettes, and theme switching.
- **Cross-Linked Archive** — URL-synchronized filtering (`category`, `cert`, `skill`, `q`) with browser back/forward support.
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
npm run preview     # Preview built dist

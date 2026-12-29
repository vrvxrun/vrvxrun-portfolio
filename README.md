# Varun Verma — Creative Technologist & Digital Builder

A production-ready, multi-page editorial portfolio website for **Varun Verma** (Ludhiana, Punjab, India), built with React, Vite, TypeScript, React Router, Tailwind CSS v4, Lucide React, and Recharts.

## Overview

This seven-page portfolio showcases Varun's multidisciplinary work across four consistent categories:

1. **Web & Software**
2. **AI & Automation**
3. **Data & Finance**
4. **Brand & UI Design**

### Key Capabilities

- **Three Live-Switchable Colour Palettes** (*Pine & Vermilion*, *Cobalt & Alabaster*, *Amber & Charcoal*) — each supporting both **Light** and **Dark** modes via CSS custom properties (`src/styles/tokens.css`), persisted in `localStorage`.
- **Single Source of Truth** — all profile metadata, experience, education, skills, certifications, 2027 roadmap, flagship products, and substantive projects live in `src/data/portfolioData.ts`.
- **Command Palette** (`Ctrl + K`, `⌘ + K`, or `/`) with fuzzy search across pages, products, projects, skills, certifications, palettes, themes, and the Studio Editor.
- **Cross-Linked Architecture** — every skill links to `/projects?skill=<name>`, every certification links to `/projects?cert=<id>`, and combined filters (`category`, `cert`, `skill`, `q`) stay synchronised with URL query parameters and browser back/forward navigation.
- **Local Studio Editor (Admin Drawer)** — live-preview changes to monogram, headline, email/phone placeholders, social links, and current experience organisation via `localStorage`, then copy JSON straight into `portfolioData.ts`.
- **Interactive Visualizations** — Recharts Bar / Radar chart toggle for self-assessed skill indicators.
- **Printable A4 Resume** — four tabbed views, Copy Summary button with toast notification, and a dedicated `@media print` stylesheet.
- **Validated Contact Form** — submits to `VITE_CONTACT_ENDPOINT` when configured, or falls back honestly to a `localStorage` message preview without falsely claiming an email was sent.
- **Art-Directed Visuals** — bespoke bundled photography for all five flagship products plus clean architectural schematic diagrams for the four substantive projects.

## Tech Stack

- **React 19** + **Vite 8** + **TypeScript**
- **React Router DOM** (lazy-loaded 7 routes + custom 404)
- **Tailwind CSS v4** (`@tailwindcss/vite`) + CSS Custom Properties
- **Lucide React** icons
- **Recharts** interactive visualizations
- **Google Fonts**: Space Grotesk, Inter, JetBrains Mono, Playfair Display

## Project Structure

```text
src/
├── assets/          # Bundled bespoke editorial artwork
├── components/      # Navbar, Footer, MobileMenu, CommandPalette, AdminDrawer,
│                    # CaseStudyModal, PaletteSwitcher, ThemeToggle, Toast,
│                    # SectionHeading, ProductCard, ProjectCard, ProductArtwork,
│                    # CategoryBadge, CertificationCard, SkillGroup, Timeline,
│                    # EmptyState, Custom404, ScrollProgress, ErrorBoundary
├── data/            # portfolioData.ts (single source of truth)
├── hooks/           # usePreferences, useLocalStorage, useDocumentTitle,
│                    # useInView, useMouseCoords, useISTClock
├── layouts/         # MainLayout.tsx
├── pages/           # Home, Products, Projects, Skills & Certs,
│                    # Education, Resume, Contact
├── styles/          # tokens.css (3 palettes x 2 themes), global.css (+ print)
├── types/           # portfolio.ts
└── utils/           # fuzzySearch.ts, filterUtils.ts
```

## Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript type-check without emitting
npm run typecheck

# Type-check and build for production
npm run build

# Run ESLint checks
npm run lint

# Preview the production build locally
npm run preview
```

## Updating Portfolio Content

All structured content lives in **`src/data/portfolioData.ts`**:

- **Update profile, monogram, or social links**: Edit `PROFILE_DATA` (or preview live using the in-app **Studio Editor** button in the footer / Command Palette, then copy JSON into `PROFILE_DATA`).
- **Update experience**: Edit `EXPERIENCE_DATA`.
- **Add a product or project**: Append a new `PortfolioWorkItem` to `PORTFOLIO_WORKS` with `kind: 'product'` or `kind: 'project'`, assign relevant `categories`, `relatedSkills` (exact names matching `SKILLS_DATA`), and `relatedCertifications` (IDs matching `CERTIFICATIONS_DATA`).
- **Add a certification**: Append a `CertificationItem` to `CERTIFICATIONS_DATA` (avoid fabricating credential URLs).
- **Add a skill**: Append a `SkillItem` to `SKILLS_DATA` (values are self-assessed indicators).
- **Change default palette or theme**:
  - Update the initial `<html data-palette="pine" data-theme="light">` attributes in `index.html`.
  - Update the fallback strings inside `getInitialPalette()` and `getInitialTheme()` in `src/hooks/usePreferences.tsx`.

## Contact Form Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set `VITE_CONTACT_ENDPOINT` to a Formspree URL, Resend proxy, or custom JSON POST endpoint:

```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

When `VITE_CONTACT_ENDPOINT` is empty, the form validates input normally and stores submitted inquiries in browser `localStorage` (`vv_contact_submissions`) with a clear notice that no email was sent.

## Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial Varun Verma creative editorial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Confirm Framework Preset is **Vite**, Build Command is `npm run build`, Output Directory is `dist`.
4. (Optional) Add `VITE_CONTACT_ENDPOINT` under **Environment Variables**.
5. Click **Deploy**. `vercel.json` is already configured for SPA route rewrites and asset caching.

### 3. Deploy on Netlify

1. Sign in to [netlify.com](https://netlify.com) and click **Add new site → Import an existing project**.
2. Connect your GitHub repository.
3. `netlify.toml` automatically sets `command = "npm run build"`, `publish = "dist"`, and the `/* → /index.html` 200 SPA redirect rule.
4. (Optional) Add `VITE_CONTACT_ENDPOINT` under **Site settings → Environment variables**.
5. Trigger a deploy.

## Verification Notes

- Replace `https://your-domain.example` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live domain before launch.
- Verify or add your real email, LinkedIn, GitHub, Instagram URLs, BCA study mode, and exam centre inside `src/data/portfolioData.ts`.

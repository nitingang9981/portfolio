# Portfolio — Astro Starter

An editorial-aesthetic portfolio built with Astro. Designed for visual / design work but easily adaptable.

## Stack

- **Astro 5** — static site generator, zero JS by default
- **Fraunces** (variable serif) + **JetBrains Mono** — typography
- **Vercel** — hosting (zero config)

## Getting started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

You'll need Node.js 18.20+ or 20.3+ installed.

## Project structure

```
src/
├── components/      # Header, Footer, ProjectCard
├── content/
│   ├── config.ts    # Project schema
│   └── projects/    # One .md file per project
├── layouts/         # BaseLayout (SEO, head)
├── pages/
│   ├── index.astro  # Homepage
│   ├── about.astro
│   ├── contact.astro
│   └── work/
│       ├── index.astro       # Work archive
│       └── [slug].astro      # Project detail (auto-generated)
└── styles/
    └── global.css   # Design tokens — colors, type, spacing
```

## How to customize

### 1. Add a project

Drop a new `.md` file in `src/content/projects/`:

```markdown
---
title: "Project Name"
client: "Client Name"
year: "2025"
role: "Your role"
tags: ["Branding", "Print"]
summary: "One-line summary."
featured: true        # Show on homepage
order: 1              # Display order (lower = first)
---

## Brief
What was the client asking for?

## Approach
How did you solve it?

## Outcome
What happened after launch?
```

It will auto-appear on `/work` and at `/work/your-project-slug` (the filename becomes the URL).

### 2. Update branding

- **Studio name** — edit `src/components/Header.astro` and `Footer.astro`
- **Colors** — edit CSS variables in `src/styles/global.css` (`:root`)
- **Fonts** — swap the Google Fonts import in `global.css`
- **Accent color** — change `--accent` (currently burnt sienna `#c2410c`)

### 3. Replace placeholder images

Project cards currently show typographic placeholders. To use real images:

1. Drop images into `src/assets/projects/`
2. In `ProjectCard.astro` and `[slug].astro`, swap the `.placeholder` div for Astro's `<Image>` component:

```astro
---
import { Image } from 'astro:assets';
import cover from '../assets/projects/your-image.jpg';
---
<Image src={cover} alt="Project name" />
```

Astro will auto-optimize (WebP/AVIF, responsive sizes, lazy-load).

### 4. Update SEO

In `astro.config.mjs`, set `site:` to your domain. In `BaseLayout.astro`, update the default description.

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to vercel.com → "Add New Project" → import the repo
3. Vercel auto-detects Astro — no config needed. Click Deploy.
4. Every `git push` auto-deploys. Branches get preview URLs.

### Custom domain

In Vercel project settings → Domains → add your domain. Update DNS at your registrar to point to Vercel (they give you the exact records).

## Performance notes

- Zero JS shipped by default (Astro ships only HTML/CSS unless you opt into client islands)
- Fonts loaded with `display: swap`
- Images use Astro's `<Image>` component for auto WebP/AVIF
- Run `npm run build` then check the `dist/` size — should be tiny

## What's next

Suggested improvements once the basics are in:

- Add real project imagery
- Wire up a contact form (Vercel has free serverless functions, or use Formspree)
- Add view transitions (Astro has built-in support — `<ClientRouter />`)
- Add a `/journal` blog section using another content collection
- Add an OG image generator (Astro has plugins for this)

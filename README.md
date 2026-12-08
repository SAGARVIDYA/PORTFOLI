# S. Vidya Sagar — Developer Portfolio

Interactive developer portfolio for **S. Vidya Sagar** (Full Stack Developer, Chennai, India).

**Live URL:** `[Add your deployed Vercel URL here, e.g. https://portfolio-sagarvidya.vercel.app]`

## Tech Stack

- **Core:** Vite 8, React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Playfair Display, Plus Jakarta Sans & JetBrains Mono
- **3D Graphics:** Three.js, React Three Fiber, Drei (`Environment`, `Lightformer`, `RoundedBox`), Postprocessing
- **Animation & Scroll:** GSAP (ScrollTrigger), Framer Motion, Lenis
- **Icons & Linting:** Lucide React, Oxlint

## Features

- **Single-File Content Architecture**: Edit all personal details, education, experience, projects, skills, and links in [`src/data/content.ts`](src/data/content.ts).
- **Interactive 3D Developer Story (Hero)**: Lazy-loaded React Three Fiber scene featuring an animated 3D developer analyzing a problem, engineering the fix with flowing code packets, and celebrating achievement (`200 OK`) surrounded by 3D animated icons.
- **3D Stacked Layers & Perspective Showcase**: Isometric AI / UI / API 3D card stack in About, a 3D perspective carousel in Projects with case-study modal, and 3D-tilted skill cards with animated 3D icons.
- **Motion & Accessibility**: GSAP letter-by-letter hero reveal, ScrollTrigger timeline animations, cycling typewriter subtitle, magnetic CTA buttons, Lenis smooth scroll, and full `prefers-reduced-motion` support.
- **SEO & Performance Ready**: Open Graph & Twitter meta tags, JSON-LD `Person` schema, SVG monogram favicon, `og-image.png`, and code-split vendor/3D bundles.

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg         # VS monogram favicon
│   ├── og-image.png        # 1200x630 Open Graph preview
│   └── resume.pdf          # Replace with your formatted resume PDF
├── src/
│   ├── assets/             # Static assets
│   ├── components/         # Navbar, HeroCanvas, AboutSphereCanvas, MagneticButton, PageLoader, etc.
│   ├── data/
│   │   └── content.ts      # Single source of truth for all portfolio text & links
│   ├── hooks/              # useLenis, useIsMobile, usePrefersReducedMotion
│   ├── sections/           # HeroSection, AboutSection, ProjectsSection, ExperienceSection, SkillsSection, ContactSection, Footer
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Type-check (`tsc -b`) and create production build in `dist/`
- `npm run lint` — Run Oxlint across the codebase
- `npm run preview` — Preview the production build locally

## Push to GitHub (`portfolio`)

```bash
git remote add origin https://github.com/SAGARVIDYA/portfolio.git
git push -u origin main
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import your **`SAGARVIDYA/portfolio`** repository (or run `npx vercel --prod`).
2. Vercel auto-detects **Vite** via `vercel.json` (`npm run build`, output directory `dist`).
3. Click **Deploy**.

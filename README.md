# S. Vidya Sagar — Developer Portfolio

Interactive developer portfolio for **S. Vidya Sagar** (Full Stack Developer & AI Voice Engineer, Chennai, India).

**Live URL:** `[Add your deployed Vercel URL here, e.g. https://portfolio-sagarvidya.vercel.app]`

## Tech Stack

- **Core:** Vite 8, React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Space Grotesk + Inter
- **3D Graphics:** Three.js, React Three Fiber, Drei, Postprocessing
- **Animation & Scroll:** GSAP (ScrollTrigger), Framer Motion, Lenis
- **Icons & Linting:** Lucide React, Oxlint

## Features

- **Single-File Content Architecture**: Edit all personal details, education, experience, projects, skills, and links in [`src/data/content.ts`](src/data/content.ts).
- **Interactive 3D Hero Scene**: Lazy-loaded React Three Fiber canvas with a floating low-poly/wireframe icosahedron core, orbiting particles, subtle bloom, and pointer parallax—automatically simplified on mobile devices (no postprocessing pass and reduced particle count).
- **Typographic About Section**: Photo-free layout with oversized gradient typography, floating 3D-tilt glass stats card, and a lazy-loaded distorted 3D sphere (`MeshDistortMaterial`).
- **Motion & Accessibility**: GSAP letter-by-letter hero reveal, ScrollTrigger timeline animations, cycling typewriter subtitle, magnetic CTA buttons, Lenis smooth scroll, and full `prefers-reduced-motion` support.
- **SEO & Performance Ready**: Open Graph & Twitter meta tags, JSON-LD `Person` schema, SVG monogram favicon, `og-image.png`, and code-split vendor/3D bundles.

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg         # Neon VS monogram favicon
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

1. Create a new empty repository named **`portfolio`** on GitHub (`https://github.com/new` under your account, without initializing a README or `.gitignore`).
2. Link and push your local `main` branch:

```bash
git remote add origin https://github.com/SAGARVIDYA/portfolio.git
git push -u origin main
```

*(Or with GitHub CLI: `gh repo create portfolio --public --source=. --remote=origin --push`)*

## Deploy on Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Go to [vercel.com/new](https://vercel.com/new) and import your **`SAGARVIDYA/portfolio`** repository.
2. Vercel auto-detects **Vite** via `vercel.json` (`npm run build`, output directory `dist`).
3. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

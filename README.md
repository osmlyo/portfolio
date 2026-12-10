<div align="center">

# OSMLYO — Nurten Osmanova · 3D & Game Artist Portfolio

**Immersive, bilingual (`EN` / `AZ`) 3D portfolio crafted with Next.js 15, React Three Fiber, GSAP, Lenis, and OKLCH design tokens.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-osmlyo.vercel.app-1f8a5b?style=for-the-badge&logo=vercel&logoColor=white)](https://osmlyo.vercel.app)
[![ArtStation](https://img.shields.io/badge/ArtStation-osmlyo-13aff0?style=for-the-badge&logo=artstation&logoColor=white)](https://osmlyo.artstation.com/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Nurten_Osmanova-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nurten-osmanova/)

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript_Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js_%2F_R3F-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP_%2B_Lenis-88ce02?style=flat-square&logo=greensock&logoColor=black)

</div>

---

## Live Preview

- **Production:** [https://osmlyo.vercel.app](https://osmlyo.vercel.app)
- **English:** [https://osmlyo.vercel.app/en](https://osmlyo.vercel.app/en)
- **Azerbaijani:** [https://osmlyo.vercel.app/az](https://osmlyo.vercel.app/az)

---

## Visual Tour

### Hero & Kinetic Marquee
> Framed rounded hero showcase featuring Nurten’s *1980s Retro Motel* Blender render, kinetic scramble title (`NURTEN OSMANOVA` ↔ `OSMLYO 3D`), logo-only social bar, and oversized continuous marquee.

![Hero Section](docs/screenshots/hero.png)

### About Me & Interactive 3D Viewport
> 2-column editorial bio paired with a real-time **Three.js / React Three Fiber** `.glb` showcase (`OrbitControls` 360° drag + live **Porcelain / Clay / Wireframe** shader/material switcher).

![About & 3D Viewport](docs/screenshots/about-3d.png)

### Recent Artworks (`A7` Index / Grid View & `B2` 3-Column Breakdown)
> Hairline editorial index with live hover preview + one-click **GRID VIEW** toggle, opening into a 3-column ArtStation-style breakdown page.

![Recent Artworks](docs/screenshots/work.png)

### Tactile Swipe-to-Email Contact
> Privacy-first crypto-style **Swipe-to-Email** slider with emerald aura glow, progressive haptic vibration on mobile, and one-click `mailto:` unlock.

![Contact Section](docs/screenshots/contact.png)

---

## Key Features

| Feature | Details |
|---|---|
| **Real-Time 3D `.glb` Showcase** | Client-only R3F `<Canvas>` with `OrbitControls`, auto-normalized `.glb` framing, and live **Porcelain / Clay / Wireframe** switching |
| **Editorial Layout & Motion** | Lenis smooth scroll synced with GSAP `ScrollTrigger`, `ScrambleText`, oversized kinetic marquees, and `Preloader` |
| **OKLCH Dual Themes** | Crisp white & botanical green default light theme + obsidian dark mode toggle, synced to CSS custom properties |
| **Bilingual (`EN` / `AZ`)** | Full localized routing via `next-intl` with `hreflang` metadata and dynamic `/api/og` OpenGraph cards |
| **Accessibility & Responsive** | Tested across `360px`–`1440px` with zero horizontal overflow, full keyboard support, `prefers-reduced-motion`, and `@axe-core/playwright` |
| **Quality Gates** | Strict TypeScript (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), ESLint, Vitest, token linter, and Playwright E2E |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling & UI:** Tailwind CSS v4 (CSS-first OKLCH tokens), Radix UI primitives, `lucide-react`
- **3D & Motion:** `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@gsap/react`, `lenis`, `zustand`
- **i18n & Validation:** `next-intl`, `zod`, `react-hook-form`
- **Testing & Tooling:** `vitest`, `@playwright/test`, `@axe-core/playwright`, `eslint`, `prettier`

---

## Getting Started

### Prerequisites
- **Node.js** `>= 22.0.0` (see `.nvmrc`)
- **pnpm** `>= 10.0.0`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/osmlyo/portfolio.git
cd portfolio

# 2. Install dependencies
pnpm install

# 3. (Optional) Configure environment variables
cp .env.example .env.local

# 4. Start the development server
pnpm dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) (or `/az`).

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Create optimized production build |
| `pnpm start` | Serve production build locally |
| `pnpm lint` | Run ESLint flat config checks |
| `pnpm typecheck` | Run strict TypeScript compiler check (`tsc --noEmit`) |
| `pnpm test` | Run Vitest unit tests |
| `pnpm e2e` | Run Playwright E2E, responsive & Axe accessibility tests |
| `pnpm check:tokens` | Verify zero raw hex colors outside token files |
| `pnpm check:content` | Validate `content/source/profile.json` |
| `pnpm verify` | Run the full verification pipeline (`lint + typecheck + test + check:tokens + check:content + build`) |

---

## Project Structure

```text
├── content/
│   ├── en/messages.json         # English copy
│   ├── az/messages.json         # Azerbaijani copy
│   ├── projects.ts              # ArtStation artworks & verified skills
│   └── source/profile.json      # Verified profile data + Zod schema
├── design/tokens.json           # OKLCH design tokens source of truth
├── docs/screenshots/            # Portfolio preview screenshots
├── public/models/               # 3D .glb assets
├── src/
│   ├── app/[locale]/            # Localized pages (/, /work/[slug], /legal)
│   ├── app/api/                 # /api/contact & dynamic /api/og
│   ├── components/
│   │   ├── layout/              # Header, Footer, CommandPalette
│   │   ├── motion/              # SmoothScrollProvider, Reveal, ScrambleText, Preloader
│   │   ├── sections/            # HeroSection, AboutSection, WorkSection, ContactSection
│   │   ├── three/               # LivingVertexSculpture, ProjectViewport
│   │   └── ui/ & ui-custom/     # Restyled primitives & ShaderModeSwitch
│   ├── stores/                  # Zustand state (theme, shaderMode, reducedMotion)
│   └── styles/tokens.css        # OKLCH CSS variables
└── tests/                       # Vitest unit & Playwright E2E/a11y suites
```

---

## License

Copyright © 2026 **Nurten Osmanova**.

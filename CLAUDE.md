# CLAUDE.md — Nurten Osmanova · 3D Immersive Portfolio

## Project Overview
Award-level, 3D scroll-driven personal portfolio for **Nurten Osmanova** (Applied Mathematics & Cybernetics at BSU; Character Design & 3D Modeling at Baku Design Academy). Creative concept: **"THE LIVING VERTEX"**. Bilingual: `en` (default) and `az`. Includes **Agentation** (`agentation`) in development for visual UI annotation.

## Commands Cheat-Sheet
```bash
pnpm dev             # Next.js dev server (with Agentation overlay in dev)
pnpm build           # Production build
pnpm lint            # ESLint flat config
pnpm typecheck       # tsc --noEmit (strict TS)
pnpm test            # Vitest unit tests
pnpm e2e             # Playwright e2e + a11y
pnpm visual          # Playwright visual regression (maxDiffPixelRatio <= 0.002)
pnpm lighthouse      # Lighthouse CI against performance budgets
pnpm verify          # lint + typecheck + test + build + token/content checks
node scripts/doctor.mjs # Environment & MCP health check
```

## Architecture Map
- `src/app/[locale]/(site)/` — Localized App Router pages (`en`, `az`), `/work/[slug]`, `/legal`
- `src/components/three/` — Persistent `<Canvas>` (`SceneRoot`), `worlds/`, `objects/`, `effects/`
- `src/components/motion/` — GSAP + Lenis `ScrollDirector`, `SplitHeading`, `Reveal`, `Magnetic`
- `src/components/ui/` & `ui-custom/` — Restyled shadcn/ui primitives + custom studio HUDs
- `shaders/` — External `.glsl` shaders with typed uniform helpers
- `content/` — Zod-validated `source/profile.json` + `en/` & `az/` typed copy
- `design/tokens.json` → `src/styles/tokens.css` — Single source of truth for OKLCH tokens

## Rules (Imported)
@.claude/rules/00-project-context.md
@.claude/rules/10-typescript-react.md
@.claude/rules/20-styling-tokens.md
@.claude/rules/30-shadcn-ui.md
@.claude/rules/40-three-r3f.md
@.claude/rules/50-gsap-motion.md
@.claude/rules/60-accessibility.md
@.claude/rules/70-performance.md
@.claude/rules/80-content-copy.md
@.claude/rules/90-testing-qa.md
@.claude/rules/95-git-workflow.md
@.claude/rules/99-security-privacy.md

## Agents & Skills Index
- **Agents (`.claude/agents/`):** `orchestrator`, `content-researcher`, `copywriter`, `fact-checker`, `creative-director`, `design-system-engineer`, `frontend-architect`, `three-engineer`, `motion-engineer`, `qa-visual-engineer`, `a11y-auditor`, `performance-engineer`, `seo-analytics-engineer`, `code-reviewer`, `security-reviewer`, `devops-release`.
- **Skills (`.claude/skills/`):** `r3f-scene-authoring`, `glsl-shader-recipes`, `gsap-scrolltrigger-patterns`, `shadcn-restyle`, `design-tokens-sync`, `pixel-perfect-verify`, `gltf-asset-pipeline`, `image-video-optimization`, `i18n-copy-workflow`, `content-discovery`, `a11y-motion-safety`, `seo-jsonld`, `perf-budget-guard`, `conventional-commits-and-prs`, `phase-runner`.

## Definition of Done
1. Phase acceptance criteria met and quoted.
2. `pnpm verify` passes (lint, typecheck, unit, build, tokens).
3. UI tasks pass Playwright visual diff (`<= 0.002`) + `docs/qa/<task>.md`.
4. Axe clean, keyboard & reduced-motion verified.
5. Budgets preserved; EN + AZ fact-checked; Conventional Commit + `docs/ROADMAP.md` updated.

# Information Architecture & User Flows (Phase 1 · T05)

---

## 1. Sitemap
- `/[locale]` (`en` default, `az` Azerbaijani) — Main immersive 3D scroll experience:
  - Preloader → Hero → About / Manifesto → Selected Work → Education & Journey → Skills & Toolkit → Contact → Footer
- `/[locale]/work/[slug]` — Individual 3D project / studio exploration case study page (with interactive 3D inspector + breakdown).
- `/[locale]/legal` — Privacy & cookie-free analytics notice.
- `/[locale]/not-found` — Custom 404 with 3D mini-state.
- `/dev/ui` — Development-only design system & token gallery.

## 2. Primary User Flows
1. **Recruiter / Studio Lead:** Hero (immediate 3D craft + Shader Mode toggle) → Selected Work (inspect model/breakdown) → Education & Skills (BSU Applied Math + BDA Character Design & 3D Modeling) → Contact / LinkedIn.
2. **Freelance / Indie Client:** Hero → Selected Work → Contact Form (`zod` validated, sends to `nurtenosmanova242@gmail.com`).
3. **Peer / Community:** Explore interactive 3D sculpture + `⌘K` Command Palette + EN/AZ toggle.

## 3. Developer Tooling Integration
- **Agentation (`agentation`):** Mounted conditionally in `NODE_ENV === 'development'` inside root layout for instant visual UI annotation and component inspection during development.

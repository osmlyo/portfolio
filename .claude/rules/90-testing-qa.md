# 90 · Testing & Pixel-Perfect QA

- **MUST** test core utilities, schemas, and stores with Vitest (`tests/unit/`).
- **MUST** run Playwright e2e + axe a11y (`tests/e2e/`, `tests/a11y/`) and visual regression (`maxDiffPixelRatio <= 0.002`) across defined breakpoints.
- **MUST** expose deterministic `window.__TEST__` hooks in test mode to freeze GSAP timelines and 3D clock/seed for flake-free screenshots.
- **MUST** write a short QA report in `docs/qa/<task>.md` for every UI/visual task.

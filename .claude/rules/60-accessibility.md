# 60 · Accessibility (WCAG 2.2 AA)

- **MUST** achieve zero critical/serious `@axe-core/playwright` violations on every route.
- **MUST** provide a skip-to-content link, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), and visible `:focus-visible` rings.
- **MUST** mark decorative 3D `<Canvas>` elements `aria-hidden="true"` and provide accessible HTML controls for interactive 3D toggles (e.g. Shader Mode).
- **MUST** ensure interactive touch targets are at least `24x24px` (prefer `44x44px`).
- **MUST** support full keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, `⌘K`) and honor `prefers-reduced-motion`.

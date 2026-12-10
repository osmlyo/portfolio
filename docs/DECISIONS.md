# Architecture Decision Records (ADRs)

## ADR-001: Creative Concept — "THE LIVING VERTEX"
- **Status:** Accepted (Checkpoint 1)
- **Context:** Nurten Osmanova combines Applied Mathematics & Cybernetics (BSU) with Character Design & 3D Modeling (Baku Design Academy).
- **Decision:** Adopt "THE LIVING VERTEX" — a procedural + GLB-ready 3D sculpting atelier with real-time **Final / Clay / Wireframe** shader inspection.
- **Consequences:** Highlights both mathematical precision and 3D artistic craft; supports 1-file `.glb` model replacement when Nurten uploads Blender models.

## ADR-002: Agentation Dev Visual Feedback Tool
- **Status:** Accepted (User Request)
- **Context:** User requested adding **Agentation** (`agentation`) to the project.
- **Decision:** Install `agentation` as a `devDependency` and mount `<Agentation />` conditionally only when `process.env.NODE_ENV === "development"` in the root layout.
- **Consequences:** Zero production bundle impact; enables click-to-annotate React component feedback during development.

## ADR-003: Single Persistent Canvas + Demand Frameloop
- **Status:** Accepted
- **Context:** Multiple WebGL contexts cause memory spikes and Safari crashes.
- **Decision:** Mount one client-only `<SceneRoot>` with `frameloop="demand"`, invalidated via GSAP ticker / Lenis scroll / pointer input, with adaptive quality tiers (`high | medium | low`) and CSS/SVG no-WebGL fallback.

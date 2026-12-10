# 3D Specification — "THE LIVING VERTEX" (Phase 1 · T04)

---

## 1. Scene Architecture
- **Persistent Canvas:** `SceneRoot` mounted client-only (`ssr: false`) behind DOM. `frameloop="demand"` when idle; `invalidate()` driven by GSAP ticker / pointer interaction.
- **Scene States (Worlds):**
  1. `HeroWorld`: Central **Living Vertex Sculpture** (procedural organic-cybernetic stylized bust/form with smooth normals, pointer look-at, and real-time **Final / Clay / Wireframe** shader switcher) + studio rim lighting + subtle floating vertex particles (`InstancedMesh`).
  2. `WorkWorld`: **3D Vitrine Pedestals** — supports both drop-in `.glb` models (Draco/Meshopt from Blender) and procedural studio exploration sculptures until Nurten uploads her `.glb` assets.
  3. `SkillsWorld`: **Orbital Constellation** — 4 orbital nodes (`3D Modeling`, `Character Animation`, `Computer Graphics`, `Applied Math & Cybernetics`) with interactive hover highlight.

## 2. Custom GLSL Shaders (`/shaders/*.glsl`)
- `shaders/hero/iridescentSculpt.vert` & `.frag`: Fresnel rim + simplex displacement + `uMode` (`0 = Final Iridescent`, `1 = Studio Clay MatCap`, `2 = Cybernetic Wireframe`).
- `shaders/work/imageDistort.vert` & `.frag`: Subtle hover wave/RGB split for project media.
- `shaders/post/`: Lightweight vignette + film grain (enabled on `high` tier only).

## 3. Performance Budgets & Quality Tiers
- **Budgets:** 3D chunk ≤ `350 KB` gzip; ≤ `120` draw calls; ≤ `120k` tris mobile / `400k` desktop; textures ≤ `1K` mobile / `2K` desktop (`KTX2`).
- **Tiers (`high | medium | low`):**
  - `high`: DPR `[1, 1.75]`, post-processing Bloom + Vignette, 400 particles.
  - `medium`: DPR `[1, 1.5]`, Bloom off, 200 particles.
  - `low`: DPR `[1, 1.25]`, no post-processing, 80 particles, simplified shader.
- **Fallbacks:** WebGL capability check + `webglcontextlost` listener → renders a crisp, styled CSS/SVG sculptural fallback hero with zero layout shift.

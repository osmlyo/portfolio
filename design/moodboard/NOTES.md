# Competitive & Inspiration Notes — 3D Character Design & Modeling Portfolios

> Reference-only analysis (no asset or code copying).

---

## 1. Benchmark Patterns (Awwwards / FWA / WebGL 3D Portfolios)

1. **Bruno Simon (`bruno-simon.com`)**
   - **Lesson:** Spatial navigation turns a portfolio from a passive brochure into an unforgettable playground. Even a focused, scroll-driven 3D stage beats a flat grid.
2. **Samsy / Active Theory / Unseen Studio**
   - **Lesson:** High-FPS atmospheric lighting, subtle post-processing (bloom, vignette, grain), and seamless DOM-over-Canvas typography create an editorial, gallery-grade feel.
3. **ArtStation / Sketchfab / Marmoset Viewer Standard**
   - **Lesson:** Recruiters and 3D art directors want to **inspect craft** — rotating around a 3D model, toggling **Shaded / Clay (MatCap) / Wireframe** modes, and seeing clean topology & material response.

## 2. Signature Patterns to Adapt for Nurten Osmanova
- **Virtual Sculpting Vitrine:** A persistent, museum-like 3D stage where the camera orbits and transitions as you scroll.
- **Shader Mode Switcher (Final / Clay / Wireframe):** Directly speaks to a 3D Character Designer & Modeler's craft — lets visitors inspect silhouette, topology, and surface shading in real time.
- **Cursor Look-At / Reactive Rig:** Subtle head/eye or light-rig tracking toward the pointer gives life to 3D characters without overwhelming the page.
- **Performance Discipline:** `KTX2` textures, `Draco`/`Meshopt` GLB compression, `InstancedMesh` particles, and adaptive quality tiers so mobile stays ≥ 50 fps.

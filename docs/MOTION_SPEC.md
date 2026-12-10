# Motion Specification — "THE LIVING VERTEX" (Phase 1 · T03)

---

## 1. Architecture & Sync
- **Single RAF Loop:** Lenis smooth scroll (`duration: 1.15`, `smoothWheel: true`) synced to `gsap.ticker`, which calls `ScrollTrigger.update()` and `invalidate()` on the R3F `<Canvas>`.
- **Central Director:** `ScrollDirector` (`lib/motion/scroll-director.ts`) registers section timelines and camera keyframes. Every tween is scoped with `useGSAP` and cleaned up on unmount.
- **Entrance Budget:** ≤ `1.1s` per section; no motion blocks reading or pointer interaction.

## 2. Motion Tokens
- `ease.outExpo`: `cubic-bezier(0.16, 1, 0.3, 1)` (primary UI/text reveals)
- `ease.inOutQuart`: `cubic-bezier(0.76, 0, 0.24, 1)` (page wipes & modal transitions)
- `duration.fast`: `0.2s` · `duration.base`: `0.45s` · `duration.slow`: `0.85s`

## 3. Section-by-Section Choreography
| Section | DOM Motion | 3D Camera & Scene |
|---|---|---|
| **Preloader → Hero** | Counter `000 → 100`, vertical clip reveal of Hero display title (`SplitHeading`, `0.85s`) | Camera dollies from `(0, 0.8, 7)` to `(0, 0.2, 4.4)`; Hero sculpture scales in `0.92 → 1.0` |
| **About / Manifesto** | Masked line reveals on scroll (`stagger: 0.06s`) | Camera orbits `35°` right; sculpture morphs wireframe harmonic waves |
| **Selected Work** | Pinned horizontal/staged project track + `SculptCard` tilt & image shader reveal | Camera frames 3D vitrine pedestals; active project highlights in scene |
| **Education & Journey** | Timeline rail draw (`scaleY: 0 → 1`) + milestone cards fade-up | Camera pulls back; twin orbital rings represent BSU (Math) & BDA (3D) |
| **Skills / Toolkit** | Interactive filter tabs (`Tabs`) + badge stagger | 3D skill constellation orbits and highlights hovered category |
| **Contact / Footer** | Magnetic CTA button + form field focus rings | Calm horizon rim-light; gentle idle breathing only |

## 4. Reduced Motion & Accessibility
- `prefers-reduced-motion: reduce` OR user **Motion Toggle = Off**:
  - Lenis disabled (native scroll).
  - Scrubbed camera & parallax replaced with instant/gentle opacity fades (`0.2s`).
  - 3D scene stays static at hero framing (interactive drag still allowed if WebGL is on).
- Keyboard navigation (`Tab`, `Home`, `End`, `PageUp`, `PageDown`, `#anchor`) works natively without scroll hijacking.

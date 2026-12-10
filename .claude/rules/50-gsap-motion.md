# 50 · GSAP & Smooth Scroll Motion

- **MUST** register GSAP plugins once in `src/lib/gsap/register.ts`.
- **MUST** create all tweens/ScrollTriggers inside `useGSAP` (from `@gsap/react`) with an explicit `scope` ref so cleanup is automatic.
  - *Why:* Prevents leaked ScrollTriggers across Next.js App Router transitions.
- **MUST** sync Lenis with `gsap.ticker` and `ScrollTrigger.update`, and disable Lenis when `prefers-reduced-motion: reduce` or Motion Toggle is off.
- **MUST NOT** animate layout-thrashing properties (`width`, `height`, `top`, `left`). Animate `transform`, `opacity`, clip-path, or shader uniforms only.
- **MUST** keep section entrance choreography ≤ 1.1s and never block reading or interaction.

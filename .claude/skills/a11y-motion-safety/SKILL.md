---
name: a11y-motion-safety
description: Implement WCAG 2.2 AA focus, ARIA for 3D canvas, skip links, and prefers-reduced-motion fallbacks.
---

# Skill: a11y-motion-safety

## When to Use
Implement WCAG 2.2 AA focus, ARIA for 3D canvas, skip links, and prefers-reduced-motion fallbacks.

## Inputs
- Project specs in `docs/`, tokens in `design/tokens.json`, and rules in `.claude/rules/`.

## Procedure
1. Check relevant rule files and current library documentation (Context7).
2. Implement using project conventions (strict TS, token-only CSS, cleanup hooks).
3. Run targeted verification (`pnpm verify`, Playwright, or custom script).
4. Record QA or ADR notes if architecture/visual baselines change.

## Verification
- `pnpm typecheck && pnpm lint`
- Relevant Playwright / Vitest / script check passes cleanly.

## Pitfalls
- Skipping cleanup (`useGSAP` revert / Three.js disposal), hardcoding hex/px values, or omitting `az` locale parity.

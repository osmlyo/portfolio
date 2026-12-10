# 20 · Styling & Design Tokens

- **MUST** consume all colors, spacing, radii, typography, and z-indices from `design/tokens.json` → `src/styles/tokens.css`.
  - *Why:* Enforces pixel-perfect consistency and dark/light parity.
- **MUST NOT** hardcode raw hex colors or magic pixel values in components (`scripts/check-tokens.mjs` blocks them).
- **MUST** merge conditional Tailwind classes with `cn()` from `@/lib/utils`.
- **SHOULD** avoid inline `style` props except for dynamic CSS custom properties (e.g. `--progress`).
- **Good:** `className={cn("bg-surface text-fg border-border", active && "border-accent")}`
- **Bad:** `style={{ backgroundColor: "#14141f", padding: "17px" }}`

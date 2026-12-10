# Design Specification — "THE LIVING VERTEX" (Phase 1 · T02)

> Source of truth for layout, color, typography, and component inventory. Implemented via [tokens.json](../design/tokens.json).

---

## 1. Visual Direction
- **Concept:** *The Living Vertex* — a dark-room 3D sculpting atelier where mathematical precision (Applied Mathematics & Cybernetics) meets tactile Character Design & 3D Modeling.
- **Themes:** Intentional **Dark (default)** and **Light** OKLCH palettes, both meeting WCAG 2.2 AA (≥ 4.5:1 body, ≥ 3:1 large text/UI).

## 2. Grid & Breakpoints
- **Breakpoints (px):** `360`, `390`, `430`, `768`, `1024`, `1280`, `1440`, `1920`, `2560`.
- **Desktop (`≥ 1024px`):** 12 columns, `24px` gutter, `48px` outer margin, `1344px` max-width container.
- **Tablet (`768px–1023px`):** 8 columns, `20px` gutter, `32px` outer margin.
- **Mobile (`< 768px`):** 4 columns, `16px` gutter, `20px` outer margin.
- **Spacing Scale:** Strict 4/8-pt grid (`4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128`).

## 3. Typography
- **Display:** `Syne` (700/800) — sculptural, wide-proportioned display headings.
- **Body:** `Plus Jakarta Sans` (400/500/600) — crisp readability in both English and Azerbaijani (`ə, ö, ü, ğ, ş, ç, ı`).
- **Mono:** `JetBrains Mono` (400/500) — coordinates, polycounts, shader mode labels, dates.
- **Fluid Scale:** CSS `clamp()` from `360px` to `1920px` (Hero `2.75rem → 6rem`, Body `1rem`). `text-wrap: balance` on headings, `pretty` on paragraphs.

## 4. Component Inventory (`shadcn/ui` restyled + `ui-custom`)
- **Required `shadcn/ui`:** `Button`, `Card`, `Dialog`, `Sheet`, `NavigationMenu`, `Tabs`, `Accordion`, `Tooltip`, `HoverCard`, `Command`, `Form`, `Input`, `Textarea`, `Select`, `Sonner`, `Badge`, `Separator`, `ScrollArea`, `Switch`, `Skeleton`, `Progress`.
- **Custom Compounds (`components/ui-custom/`):**
  - `ShaderModeSwitch` (`Final | Clay | Wireframe` pill synced to 3D store)
  - `SculptCard` (project card with topology metadata & hover shader preview)
  - `HudCoordinate` (monospace live camera/scroll telemetry badge)
  - `SectionFrame` (grid-aligned section wrapper with semantic landmarks)

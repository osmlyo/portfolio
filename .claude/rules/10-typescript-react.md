# 10 · TypeScript & React Standards

- **MUST** enable `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` in `tsconfig.json`.
  - *Why:* Catches null/undefined bugs before runtime.
- **MUST NOT** use `any` or `@ts-ignore`. Use `unknown` with Zod/type guards or discriminated unions.
- **MUST** default to React Server Components; add `"use client"` only at interactive leaves (3D, GSAP, forms, toggles).
- **MUST NOT** use default exports except for Next.js special files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
- **Good:** `export function HeroSection({ copy }: HeroProps) { ... }`
- **Bad:** `export default function Hero(props: any) { ... }`

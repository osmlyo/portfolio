# AGENTS.md — Cross-Tool Agent Operating Manual

This repository uses a multi-agent engineering workflow compatible with Claude Code, Cursor, Antigravity, and other coding agents.

## Core Non-Negotiables
1. **Never fabricate facts** about Nurten Osmanova. All claims must map to `content/source/profile.json` or explicit user confirmation.
2. **Current docs over memory** — check Context7 / official docs before using library APIs.
3. **Token-only styling** — no raw hex/px outside `design/tokens.json` and `src/styles/tokens.css`.
4. **Performance & A11y are features** — 3D never blocks DOM; reduced-motion & no-WebGL fallbacks are mandatory.
5. **Small, reversible Conventional Commits** on `phase-XX/task-YY-slug` branches.

## Delegation Matrix
| Task Domain | Primary Agent | Reviewer / Gate |
|---|---|---|
| Roadmap, phase tracking, checkpoints | `orchestrator` | User checkpoints |
| Profile research & source capture | `content-researcher` | `fact-checker` |
| EN/AZ copy, microcopy, case studies | `copywriter` | `fact-checker` |
| Concepts, art direction, specs | `creative-director` | User Checkpoint 1 |
| Tokens, Tailwind, shadcn/ui, `/dev/ui` | `design-system-engineer` | `qa-visual-engineer` |
| Next.js App Router, i18n, API, CI | `frontend-architect` | `code-reviewer` |
| Three.js, R3F, GLSL, quality tiers | `three-engineer` | `performance-engineer` |
| GSAP, ScrollTrigger, Lenis, transitions | `motion-engineer` | `a11y-auditor` |
| Visual diffing, grid audit, browsers | `qa-visual-engineer` | `orchestrator` |
| Axe, keyboard, screen reader, motion | `a11y-auditor` | `orchestrator` |
| Bundles, Lighthouse, GPU budgets | `performance-engineer` | `orchestrator` |
| Metadata, JSON-LD, OG, sitemap | `seo-analytics-engineer` | `code-reviewer` |
| CSP, form security, deps, secrets | `security-reviewer` | `devops-release` |
| CI/CD, Vercel, domains, release | `devops-release` | `orchestrator` |

## Hand-off Protocol
- Write hand-offs to `docs/handoffs/<task-id>.md` with: **Completed**, **Files Touched**, **Verification Output**, **Open Risks**, **Next Owner**.
- **Parallelization:** Read-only research, review, a11y, and QA agents may run in parallel. Code-writing agents MUST NOT edit the same files concurrently.

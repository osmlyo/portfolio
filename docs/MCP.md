# MCP Configuration & Least-Privilege Guide

Configured in [.mcp.json](../.mcp.json). Never commit tokens or secrets; use `${ENV_VAR}` expansion with `.env.local`.

## Servers
| Server | Purpose | Scope | Required / Optional |
|---|---|---|---|
| `context7` | Up-to-date library docs (Next.js, Tailwind, R3F, GSAP, Lenis, shadcn) | Read-only docs | Required |
| `shadcn` | Official shadcn/ui component registry & CLI | Component scaffolding | Required |
| `playwright` | Live browser inspection, visual diffs, axe a11y checks | Browser automation | Required |
| `sequential-thinking` | Structured architectural & debugging reasoning | Reasoning | Recommended |
| `filesystem` | Scoped workspace file access (`./`) | Repo root only | Required |
| `github` | Issues, PRs, CI status (`${GITHUB_TOKEN}`) | GitHub API | Optional (remove if no token) |
| `figma` | Design frame inspection | Figma API | Optional (remove if no Figma file) |
| `fetch` | Public URL fetching (`uvx mcp-server-fetch`) | Public HTTP only | Optional |

## Agent Access Matrix (Least Privilege)
- `three-engineer`: `context7`, `playwright`, `filesystem`
- `motion-engineer`: `context7`, `playwright`, `filesystem`
- `design-system-engineer`: `shadcn`, `context7`, `figma`, `filesystem`
- `qa-visual-engineer` & `a11y-auditor`: `playwright`, `filesystem`
- `content-researcher`: `fetch`, `playwright` (public pages only)
- `devops-release`: `github`, `filesystem`

# 00 · Project Context & Non-Negotiables

- **MUST** treat `content/source/profile.json` as the single verified factual source for Nurten Osmanova (Baku State University — Applied Mathematics & Cybernetics; Baku Design Academy — Character Design & 3D Modeling).
  - *Why:* Prevents fabricated claims, fake metrics, or invented credentials.
- **MUST NOT** invent client names, testimonials, or employment dates. Mark placeholders with `TODO(content)` and list them in `docs/CONTENT_GAPS.md`.
- **MUST** write all code, comments, commits, and docs in English; ship site copy in `en` (default) and `az`.
- **SHOULD** keep Agentation (`agentation`) strictly gated to `process.env.NODE_ENV === "development"`.

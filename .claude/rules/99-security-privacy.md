# 99 · Security, Privacy & Licenses

- **MUST NOT** commit `.env`, `.env.local`, API keys, or private PII (phone numbers, home address, birth date).
- **MUST** harden `/api/contact` with Zod validation, honeypot field, and in-memory/edge rate limiting.
- **MUST** set strict security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **MUST** record every third-party library, font, and 3D asset license in `docs/LICENSES.md`.

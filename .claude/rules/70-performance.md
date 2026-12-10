# 70 · Performance Budgets

- **MUST** keep initial route JS ≤ 170 KB gzip (excluding lazy 3D chunk) and lazy 3D chunk ≤ 350 KB gzip.
- **MUST** target LCP ≤ 2.0s, CLS ≤ 0.02, INP ≤ 150ms, Lighthouse Desktop ≥ 98 / Mobile ≥ 90, A11y/BP/SEO = 100.
- **MUST** clamp Canvas DPR (`[1, 1.75]` desktop, `[1, 1.25]` mobile) and pause rendering when `document.hidden` or offscreen.
- **MUST NOT** add third-party marketing scripts or cookie banners; use privacy-friendly cookieless analytics only.

# ShipYard

A fast, static-exported product-catalog storefront built with Next.js (App Router) and TypeScript.

- **Live site:** https://mangalam0015k.in/shipyard/
- **Lighthouse Performance (Mobile):** 100 (Accessibility: 100, Best Practices: 100, SEO: 100)

## Lighthouse Report (Mobile)

![ShipYard Mobile Lighthouse Report](./docs/lighthouse-report.png)

| Metric | Value |
| --- | --- |
| Performance | 100 |
| First Contentful Paint (FCP) | 1.2 s |
| Largest Contentful Paint (LCP) | 1.8 s |
| Total Blocking Time (TBT) | 10 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 1.9 s |

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/shipyard` in your browser.

To build the static export (`out/`):

```bash
npm run build
```

## What It Does

- Browse a responsive product catalog grid and open dedicated static product detail pages (`/products/[id]`).
- Optimized with `next/image` (explicit dimensions + eager preloading for LCP images), self-hosted `Inter` via `next/font/google`, lazy-loaded below-the-fold `Reviews` via `next/dynamic`, and per-page static + dynamic metadata (`generateMetadata`).
- Resilient App Router states via `app/loading.tsx`, `app/error.tsx`, and `app/not-found.tsx`.
- Automated static deployment to GitHub Pages via `.github/workflows/deploy.yml`.

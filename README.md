# Nikahly

Nikahly is a responsive wedding-invitation showcase built with Next.js. This repository is configured as a static GitHub Pages demo at `/nikahly-wedding-platform/`.

The demo preserves the public catalogue, pricing, FAQ, printed-card, motion-invitation, and invitation-preview experiences. Server-dependent features display a clear unavailable notice because GitHub Pages cannot run authentication, databases, API mutations, uploads, or payments.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000/nikahly-wedding-platform/](http://localhost:3000/nikahly-wedding-platform/) in your browser.

Create the production export with:

```bash
npm run build:pages
```

The deployable static output is generated in `out/`. Pushes to `main` are deployed by `.github/workflows/deploy-pages.yml`.

## Static demo limitations

- Admin and customer authentication
- Database reads and writes
- RSVP and guest-wish submissions
- File and QR uploads
- Order and payment processing
- Server API mutations

No environment variables are required by the static demo.

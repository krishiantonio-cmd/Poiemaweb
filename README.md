# Poiema Spa

A private home spa booking site, built with [Astro](https://astro.build).

## Project structure

```
src/
├── components/        # Reusable page sections
│   ├── Hero.astro
│   ├── MenuList.astro
│   ├── Packages.astro
│   ├── HouseRules.astro
│   ├── PaymentView.astro
│   └── ConfirmationView.astro
├── data/
│   └── menu.js        # ★ Edit your services, packages, and config here
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro    # The single page that composes everything
├── scripts/
│   └── app.js         # Discount codes, payment flow, view switching
└── styles/
    └── global.css     # All visual styling
public/
└── wise-qr.jpg        # Wise payment QR code
```

## Common edits

| What | Where |
|------|-------|
| Prices, services, package contents | `src/data/menu.js` |
| Calendly URL, WhatsApp number | `src/data/menu.js` (config) |
| Discount codes | `src/scripts/app.js` (CODES) |
| Colors, fonts, layout | `src/styles/global.css` |
| Hero tagline, copy | `src/components/Hero.astro` |
| House rules | `src/data/menu.js` (houseRules) |
| Replace QR | replace `public/wise-qr.jpg` |

## Local development

Requires Node.js 18+.

```bash
npm install
npm run dev       # opens http://localhost:4321
```

## Deploy to Vercel

Vercel auto-detects Astro. Just push to GitHub and connect the repo — no config needed.

```bash
npm run build     # outputs to dist/
npm run preview   # serves the production build locally
```

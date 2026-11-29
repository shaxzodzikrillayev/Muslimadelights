# Home Bakery — Premium Animated QR Menu

A premium, responsive QR menu for Home Bakery. Built with Vite, React, TypeScript, SCSS, Framer Motion and Lucide icons. No cart, checkout, admin panel or backend.

## Scripts

- `npm run dev` — start Vite
- `npm run build` — typecheck and production build
- `npm run preview` — preview the production build
- `npm run typecheck` — TypeScript only

## Features

- Cinematic, asset-aware intro with three-dish showcase and a guaranteed handoff to the menu.
- Sticky blur header with RU/UZ/EN switcher, animated search and QR menu button.
- Parallax hero with floating dessert imagery, gold dust and smooth Explore Menu scrolling.
- Full 17-dish catalog with optimized local photography, UZS prices, badges and details modals.
- Animated category filtering, global search, empty state, staggered cards and scroll reveals.
- Working QR code that opens the current menu URL on a phone.
- Premium footer with logo, tagline, social/contact placeholders and opening hours.
- Reduced-motion support and responsive layouts from 320px upward.

## Structure

```
src/
  assets/            Local optimized food photography and paper texture
  components/        Intro, header, hero, menu, cards, modals, QR menu, footer
  data/              Brand copy, food catalog, imagery and i18n strings
  hooks/             Asset preloader and media query hooks
  styles/            Tokens, mixins, reset, typography and global layout
```

## Deployment

The project is ready for Vercel. `vercel.json` sets the Vite build command, `dist` output directory and a SPA rewrite to `index.html`.

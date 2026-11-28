# Muslima Delights — Foundation + Cinematic Food Showcase

Premium QR menu website foundation: design system, responsive shell, brand emblem, and a cinematic, asset-aware intro that presents three desserts before handing off to the site.

## Scripts

- `npm run dev` — start Vite
- `npm run build` — typecheck and production build
- `npm run preview` — preview the production build
- `npm run typecheck` — TypeScript only

## Structure

```
src/
  assets/images/     Local dessert photography and paper texture
  components/
    BrandLogo/       Emblem + wordmark, shared with the intro
    IntroLoader/     Asset-aware brand intro and stage handoff
    FoodShowcase/    Three-dish cinematic reveal with camera and orbit particles
    SiteHeader/      Sticky compact header with languages and search
    Hero/            Parallax hero with floating dessert imagery
    CategoryNav/     Horizontal category filter with animated active pill
    FoodCard/        Premium animated dish cards with badges and UZS prices
    FoodModal/       Animated dish details dialog (outside / Escape close)
    MenuSection/     Filterable responsive food catalog with empty state
    WelcomeScreen/   Post-intro menu page composition
  data/              Brand copy, imagery, intro geometry and particles
  hooks/             Asset preloader and media-query hook
  styles/            Tokens, mixins, reset, typography, global layout
```

The intro waits for local imagery and web fonts (with a safety timeout), lifts the logo away, then reveals three optimized dessert photographs with slow scale, floating, camera drift and gold orbit particles. `prefers-reduced-motion` receives a single static dish and a fast fade. The post-intro page now includes a sticky blur header (RU/UZ/EN + search), a parallax hero with an Explore Menu scroll button, and a responsive menu section with seven animated categories, filtering and card-ready grid scaffolding. Later stages can replace the skeleton tiles with full menu cards without rewriting the design tokens, logo, or loading system.

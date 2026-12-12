# Roha Global — website

Marketing site for Roha Global, a fragrance development and manufacturing company.
Built with [Astro](https://astro.build) as a fully static site, deployed to Cloudflare Pages.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, about, 14 services (filterable), process, links to Projects/Packaging |
| `/projects/` | Filterable catalogue of past projects (placeholder content) |
| `/projects/[slug]/` | Project detail pages, generated from `src/data/catalog.ts` |
| `/packaging/` | Packaging overview with Bottles / Caps entry tiles |
| `/packaging/bottles/`, `/packaging/caps/` | Packaging sub-catalogues |
| `/contact/` | Contact form (not connected to a backend yet) |

## Develop

Requires Node 22.23+ (`.nvmrc` pins Node 24, which Cloudflare Pages also picks up).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally
```

## Editing content

- **Services** (copy + Roha's own images): `src/data/services.ts`, images in `src/assets/services/`
  (Astro converts them to responsive WebP at build time).
- **Projects, bottles, caps**: `src/data/catalog.ts`. All entries are filler. Photos are placeholder
  Unsplash images loaded from the Unsplash CDN by photo ID; replace them with Roha's own photography
  (put files in `src/assets/` and switch the cards to Astro's `<Image>` for automatic optimisation).
- **Nav, email, tagline**: `src/data/site.ts`.
- **Colours & typography tokens**: `src/styles/global.css`.

## Design options (for feedback)

The default look is **Noir + Modern**: black background, gold accents, Space Grotesk headlines.
A floating **Design options** button stays on the live site so reviewers can compare alternatives:

- Colour direction: **Noir** (black + gold, default), **Ivory** (warm white + gold), **Contrast** (white with black bands)
- Typography: **Modern** (Space Grotesk, uppercase, default) or **Editorial** (Cormorant Garamond serif headlines)

A reviewer's choice is remembered in their browser only; everyone else still sees the default.
Share a specific combination with a link, e.g. `/?theme=ivory&type=serif` (back to default: `/?theme=noir&type=grotesk`).
To retire the switcher later, set `showDesignSwitcher = false` in `src/layouts/Base.astro`.

## Deploy to Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, pick this repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. Deploy. Every push to `main` redeploys; pull requests get preview URLs.
4. Custom domain: Pages project → **Custom domains** → add the domain. Then set `site` in
   `astro.config.mjs` to that URL so canonical links are generated.

`public/_headers` sets long-lived caching for hashed assets and basic security headers.

No database or server functions are needed yet. When the contact form needs to send email or store
leads, a Cloudflare Pages Function (or a Neon-backed endpoint) can be added.

# chanseunglee.com — Astryx test

A test rebuild of chanseunglee.com on [Astryx](https://github.com/facebook/astryx), Meta's React design system.
The live site (al-folio, Jekyll) is not affected by anything here.

## How it is put together

- **Text pages** (Home, Experience, Research projects, Notes list, Publications, Contact) are written with
  Astryx components in `src/pages/`.
- **Figure pages** (Research Interests, Academic projects, the four project pages, the seven notes) keep their
  hand-drawn figures and animations exactly as on the live site. Each article is stored as HTML in `legacy/`,
  styled by the site's own `public/assets/css/custom.css` and `notes.css`, and placed inside the Astryx frame
  (`src/pages/Legacy.tsx`). `public/assets/css/compat.css` supplies the base rules the old theme gave them.
- The look (Roboto, the site's blue, type sizes) is one Astryx theme: `src/themes/site/siteTheme.ts`.

## Build

```sh
npm install
npx astryx theme build src/themes/site/siteTheme.ts   # after editing the theme
npm run build && python3 scripts/assemble.py           # writes dist/, one HTML file per page
```

The site is built for the path `/site-test/`. For a site at the root of its own domain:
`SITE_BASE=/ npm run build && python3 scripts/assemble.py /`.

`scripts/extract_legacy.py <built al-folio site>` refreshes `legacy/` and `public/` from the live site's output.

## Branches

- `astryx`: this source.
- `gh-pages`: the built site that GitHub Pages serves.
- `main`: the earlier al-folio test. Pushing to it runs the old deploy workflow and replaces the Astryx build.

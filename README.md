# dorischen

Personal website of Doris Chen, frontend engineer — a single page built around a
five-row typographic marquee and a solid "sticker" headline.

Live: <https://dorischen.vercel.app/>

## Features

- **Pointer-driven marquee** — five rows of `DORIS CHEN DORIS CHEN` /
  `CHEN DORIS CHEN DORIS`, shifting horizontally with the cursor, direction
  alternating per row. Nothing animates on its own.
- **Role and links** — `Frontend Engineer` with GitHub and LinkedIn, stacked
  under the name inside the same card.
- **Fraunces 900 + Inclusive Sans** — self-hosted variable fonts via Fontsource.
- **LinkedIn blue palette** — defined as Tailwind `@theme` tokens.
- **Dark mode** — System / Light / Dark control, defaulting to the OS
  preference and persisted in `localStorage`.
- **Social metadata** — title, description, canonical URL, Open Graph and
  Twitter card metadata, plus a Fraunces "D" favicon.
- **Accessible by construction** — the marquee is decorative (`aria-hidden`,
  `pointer-events-none`), the `<h1>` is the only exposed name, and motion is
  skipped when `prefers-reduced-motion: reduce` or `pointer: coarse` matches.

## Stack

- Vite 8, React 19, TypeScript 7
- Tailwind CSS 4 (CSS-first, via `@tailwindcss/vite` — no config file)
- Fontsource variable fonts
- Prettier with `prettier-plugin-tailwindcss`, oxlint

## Getting started

```bash
npm install
npm run dev
```

Requires Node 20.19 or newer (Vite 8). Open <http://localhost:5173>.

## Scripts

| Command                | Description                           |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the dev server with HMR         |
| `npm run build`        | Type-check and build to `dist/`       |
| `npm run preview`      | Serve the production build locally    |
| `npm run lint`         | Lint with oxlint                      |
| `npm run format`       | Format with Prettier (sorts Tailwind) |
| `npm run format:check` | Check formatting without writing      |

## Structure

```text
index.html                   document head: title, description, canonical, Open Graph
src/
  main.tsx                   entry; font imports then global CSS
  App.tsx                    page shell; card with h1, role, links
  components/Marquee.tsx     decorative five-row marquee
  components/SocialLinks.tsx GitHub and LinkedIn links
  components/ThemeToggle.tsx System / Light / Dark control
  lib/theme.ts               theme storage, resolution, dark class
  index.css                  Tailwind import, @theme tokens, marquee CSS
public/
  favicon.svg                Fraunces "D" monogram
```

## Accessibility

- The marquee is hidden from assistive tech and never focusable or clickable.
- No autoplay; motion is user-driven and disabled for reduced motion and coarse
  pointers, with transforms reset when disabled.
- No cursor hiding, zoom blocking, or scroll lockdowns.

## Fonts

Fraunces is imported from `@fontsource-variable/fraunces/full.css` rather than
the default `index.css` cut, because the `opsz`/`SOFT`/`WONK` axes are needed at
display sizes. Inclusive Sans is used for body copy.

## Deployment

Deployed on Vercel from `main`. Vercel auto-detects Vite; the build output is
`dist/`, and no additional configuration is required.

## Credits

- [mono mono](https://monomono.studio/)
- [One Page Love](https://onepagelove.com/)
- [By Womxn — Design Research](https://www.design-research.be/by-womxn/)

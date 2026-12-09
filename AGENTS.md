# AGENTS.md

Personal site for Doris Chen: one page, typographic hero, no backend.

## Commands

- `npm install`
- `npm run dev` — http://localhost:5173
- `npm run build` — `tsc -b && vite build` → `dist/`
- `npm run lint` — oxlint, not ESLint
- `npm run format` — Prettier write (includes Tailwind class sorting)
- `npm run format:check` — Prettier check
- `npm run preview` — serve `dist/`

No test runner is configured. Don't add one unless asked.

## Stack

Vite 8, React 19, TypeScript 7, Tailwind CSS 4 (CSS-first, via
`@tailwindcss/vite`), self-hosted Fontsource fonts, Prettier 3 +
`prettier-plugin-tailwindcss`, oxlint. npm with `package-lock.json`.

## Structure

- `index.html` — document head: title, description, canonical, OG/Twitter tags
- `src/main.tsx` — entry; font imports then `./index.css`
- `src/App.tsx` — page shell; the `<h1>` is the accessible name
- `src/components/Marquee.tsx` — decorative five-row marquee
- `src/components/SocialLinks.tsx` — GitHub and LinkedIn links
- `src/components/ThemeToggle.tsx` — System / Light / Dark control, fixed top-right
- `src/lib/theme.ts` — theme storage, resolution, and the `dark` class
- `src/index.css` — Tailwind import, `@theme` tokens, dark overrides, marquee CSS
- `public/favicon.svg` — blue tile with the Fraunces "D" as an outlined path

No router, state library, or data fetching. Keep it that way unless required.

## Styling

- Tailwind v4 has no `tailwind.config.js` or PostCSS config. Add design tokens
  in `@theme` inside `src/index.css`.
- Tokens: `--color-paper`, `--color-paper-deep` (card panel), `--color-ink`,
  `--color-linkedin` (h1 fill), `--color-linkedin-light`,
  `--color-accent` (marquee stroke, link hover and focus), `--color-on-accent`
  (text on the blue block), `--color-shadow` (card). Utilities: `bg-paper`,
  `bg-paper-deep`, `text-ink`, `bg-linkedin`, `text-on-accent`.
- Dark mode is token-level only: `:root.dark` overrides the palette and the
  `dark` class on `<html>` is the single source of truth. Don't add `dark:`
  utilities.
- Font tokens: `--font-sans` (Inclusive Sans) and `--font-display`
  (Fraunces). The headline uses `font-display font-black`.
- Custom breakpoint: `xs` = 30rem.
- Prefer utilities; hand-written CSS only for what utilities can't express
  (currently just `.marquee` / `.marquee__row`).

## Fonts

- Body: Inclusive Sans Variable, weights 300–700.
- Display: Fraunces Variable. Import
  `@fontsource-variable/fraunces/full.css`, not the default `index.css`: the
  full build carries the `opsz`/`SOFT`/`WONK` axes used by the headline and
  marquee.
- No Google Fonts `<link>`; fonts are self-hosted.

## Accessibility (hard constraints)

- The marquee is decorative: `aria-hidden`, `pointer-events-none`,
  `select-none`, never focusable or clickable. Assistive tech should reach only
  the `<h1>`, the role line, and the two links.
- Links are real UI: text labels (icons are `aria-hidden`), ≥44px tall targets,
  a visible `focus-visible` outline, and an underline so the affordance is not
  colour alone.
- The theme control is a real `fieldset` + `legend` + native radios, so the
  group has a name and arrow keys work. Never replace it with icon buttons
  carrying `aria-pressed`.
- No autoplay. Motion is pointer-driven only and must be skipped when
  `(prefers-reduced-motion: reduce)` or `(pointer: coarse)` matches; reset
  transforms when motion is disabled.
- Never add body/zoom/cursor lockdowns: no `overflow: hidden` on body, no
  `maximum-scale`/`user-scalable=no`, no `cursor: none`.
- Keep WCAG AA contrast for real UI (text and controls), not the decoration.

## Conventions

- Function components; named export for components, default export for `App`.
- TypeScript: `noUnusedLocals`/`noUnusedParameters` are on, and
  `npm run build` runs `tsc`, so type errors fail the build.
- Formatting is enforced by Prettier: single quotes, semicolons, 2-space
  indent. Tailwind classes are auto-sorted — don't hand-order them.
- Verify changes with `npm run format:check`, `npm run lint`, and
  `npm run build` before claiming done.

## Gotchas

- `npm run lint` is oxlint; don't add ESLint or Biome.
- Fraunces full latin woff2 is ~121 kB. Avoid adding more families or weights.
- Arbitrary shadows with theme vars work:
  `shadow-[6px_6px_0_var(--color-shadow)]`.
- `@theme` may only contain custom properties and `@keyframes`. Dark overrides
  therefore live in `:root.dark` _outside_ `@theme`; nesting `@media` inside it
  breaks the build and `prettier-plugin-tailwindcss` with it.
- The inline boot script in `index.html` duplicates the resolution logic in
  `src/lib/theme.ts` (it must run before paint). Change both together, and keep
  the storage key `theme` in sync.
- The production URL is hardcoded twice in `index.html` (`canonical` and
  `og:url`). Update both together.
- `favicon.svg` holds a glyph converted to a path, not `<text>`: an SVG favicon
  cannot load a webfont. Don't "simplify" it.

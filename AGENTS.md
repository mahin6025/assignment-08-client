<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project basics
- Next.js App Router app (`next@16.4.6`, React 19, JS/JSX, Tailwind 4 via `@tailwindcss/turbopack`). Package manager: npm (`package-lock.json` present).
- Run commands from `my-app/`:
  - `npm run dev` - dev server
  - `npm run build` - production build
  - `npm run start` - start production server
  - `npm run lint` - ESLint (`eslint-config-next/core-web-vitals`)
- No test or typecheck script is configured. `jsconfig.json` defines `@/*` as `./*`.

## Structure and conventions
- `app/`: App Router entrypoints. `app/layout.js` sets global fonts, metadata, background image (`/bg-image.png`), overlay, and renders `Navbar`.
- `components/`: shared UI (`Navbar.jsx`, `Hero.jsx`, `Footer.jsx`; Hero/Footer are currently empty placeholders).
- `public/`: static assets (`logo.png`, `bg-image.png`).
- Use the `@/*` alias for root-relative imports (e.g. `@/components/Navbar`).

## Gotchas
- Login route is `app/login/page.jsx` (lowercase route path `/login`). `Navbar` links to `/login`; the login page still links to `/register` (no register route present yet). Keep App Router page files as `page.js/jsx/ts/tsx`; `Page.jsx` will not be routed.
- `next.config.mjs` enables `experimental.agentFeedback`, `cacheComponents`, `partialPrefetching`, and a Turbopack rule for `*.css` using `@tailwindcss/turbopack`. Preserve these unless the task requires changing them.
- There is no `src/` directory; add new app code under existing `app/` and `components/` unless restructuring intentionally.

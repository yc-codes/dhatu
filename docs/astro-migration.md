# Next.js to Astro migration

Working notes for the `astro-migration` branch. Delete this file when the migration is merged.

## Status

Every route of `apps/www` now builds and renders on Astro. The old Next.js code is still in the tree as a porting reference and has not been removed yet.

Last checked on 2026-12-11, from the repo root:

| Check               | Result                                                                |
| ------------------- | --------------------------------------------------------------------- |
| `bun run build`     | passes; pages prerendered, `/api/search` bundled as a Vercel function |
| `bun run typecheck` | passes                                                                |
| `bun run lint`      | passes                                                                |
| `bun test`          | 97 pass, 0 fail                                                       |

Not yet done: a deploy to Vercel. Nothing here has run on Vercel itself.

## How it is built

- **Astro 7.5** with `@astrojs/react` islands, `@tailwindcss/vite`, and the official Fumadocs integration `@fumadocs/astro` (replaces `fumadocs-mdx`). `fumadocs-core` and `fumadocs-ui` are unchanged at 16.19.9.
- **Adapter:** `@astrojs/vercel`. All pages are prerendered; only `/api/search` runs on demand.
- **Local production server:** `astro preview` does not support the Vercel adapter, so `bun run start` runs `apps/www/scripts/serve-vercel.ts`, which serves `.vercel/output` and follows its route config. It is enough to test a build; it is not a full Vercel emulator.
- **Registry pipeline** (`build-tokens.ts`, `build-api.ts`, `shadcn build` into `public/r/`) is unchanged and still runs as `predev` / `prebuild`.

### Where things live

| Next.js                                 | Astro                                                                                                                                                     |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/layout.tsx`                    | `src/layouts/Layout.astro`                                                                                                                                |
| `src/app/global.css`                    | `src/styles/global.css`                                                                                                                                   |
| `src/app/docs/**`                       | `src/pages/docs/[...slug].astro`, island `src/components/docs.tsx`, MDX wrapper `src/components/docs-content.tsx`, build-time data `src/lib/docs-page.ts` |
| `source.config` via `fumadocs-mdx`      | `src/content.config.ts`, `src/lib/source.ts`                                                                                                              |
| `src/app/(home)/page.tsx`               | `src/pages/index.astro`, island `src/components/home/home-page.tsx`                                                                                       |
| `src/app/(home)/workspace/**`           | `src/pages/workspace/[...path].astro`, island `src/components/workspace/workspace-page.tsx`                                                               |
| `src/app/(home)/create/**`              | `src/pages/create.astro`, island `src/components/create/create-page.tsx`, `src/components/create/fonts.ts`                                                |
| `src/app/api/search/route.ts`           | `src/pages/api/search.ts`                                                                                                                                 |
| `src/app/llms*.txt`, `llms.mdx`         | `src/pages/llms.txt.ts`, `llms-full.txt.ts`, `llms.mdx/[...path].ts`, `docs.md.ts`, `docs/[...slug].md.ts`, shared `src/lib/llms-files.ts`                |
| `src/app/og/docs/**`                    | `src/pages/og/docs/[...slug]/image.png.ts` (rendered with `takumi-js`)                                                                                    |
| `src/proxy.ts` (Accept negotiation)     | `integrations/markdown-negotiation.ts`                                                                                                                    |
| `next.config.mjs`, `postcss.config.mjs` | deleted; `astro.config.mjs`                                                                                                                               |

### Conventions set by the port

- Each `client:*` component is its own React root, so React context does not cross islands. A page that needs shared context is one island holding its layout and content.
- Wrap an island in `Provider` from `src/components/provider.tsx` (needs `pathname` and `params`) for theme, Fumadocs `Link`, `usePathname` and search.
- The palette selection lives in a module-level store in `src/components/site-palette.tsx`, so separate islands stay in sync. Mount `<SitePalette palettes={...}>` inside each island that uses `useSitePalette`.
- Replace `next/link` and `next/navigation` with `fumadocs-core/link` and `fumadocs-core/framework`.
- Server-only data reaches MDX components as props on `<Content />`, read through `useDocsContent()`.
- Never import `registry/dhatu/examples/index.ts` or `@/lib/api-reference` from client code: they would ship every example, or the 244 KB API JSON, to the browser. `ComponentPreview` loads examples lazily with `import.meta.glob`; example source is read and highlighted at build time.
- Docs and workspace islands use `transition:persist`, so the shell keeps its state across client-side navigation.
- Markdown negotiation (`Accept: text/markdown` on a docs URL returns the `.md` body with `Vary: Accept`): a dev-server middleware in development, and routes written into `.vercel/output/config.json` for Vercel. Vercel matches the header with a regex, which approximates `isMarkdownPreferred()` and ignores `q` weights.

## Verified against the original Next site

Compared with the last commit on `main` (`19de100`) built and served with Next:

- All 91 docs pages: visible text identical. Page height identical on the pages sampled in a browser, with no console or hydration errors.
- `/`, `/create` and every `/workspace/*` page: same status, same `<title>`, same page height, no console errors. Visible text identical except one label on `/workspace` (see open items).
- `/llms.txt`, `/llms-full.txt`, `/docs.md`, `/docs/<page>.md`, `/r/button.json`: byte-identical.
- Negotiation: `Accept: text/markdown` returns Markdown, a browser `Accept` returns HTML.

## Open items

Decisions to confirm:

1. `typescript` is pinned to `7.1.1-rc`. `astro check` refuses TypeScript 7.0, and type-checking `.astro` files through `tsc` needs 7.1. Alternatives: TypeScript 6 with `astro check`, or plain `tsc` with `.astro` files left unchecked.
2. `@fumadocs/astro` is pinned to `0.3.2`. Version 0.4.1 imports `getFolderParams`, which `fumadocs-core` 16.19.9 does not export. Moving to 0.4.x means bumping `fumadocs-core` and `fumadocs-ui` together.

Known differences from Next:

3. `/workspace` shows "Menu" where Next shows "Overview" in the server-rendered HTML. Not yet investigated.
4. An unknown booking id (`/workspace/bookings/nope`) is a 404. Next rendered the "Booking unavailable" state with a 200.
5. There is no custom 404 page; Astro's default is served.
6. One curly quote still appears on `/docs/handbook/forms` where the source has a straight quote. Smart punctuation is otherwise off.
7. OG images come from a different renderer (`takumi-js` instead of `next/og`). Same route and content type; the visual match has not been reviewed.
8. Every docs page ships the whole MDX components module, because `@fumadocs/astro` bundles it into the content island.

Not yet verified:

9. Interactions on the new pages in a browser: client-side navigation between workspace pages keeping shell state, the theme builder's palette, radius and font switching and shared preset links, home page interactive sections.
10. Search and "Copy Markdown" in a browser on the final build.
11. Anything on Vercel: the function for `/api/search`, and the negotiation routes.
12. The two agents that ported the server routes and the home, workspace and theme builder pages were interrupted before they reported. Their output was checked from outside (build, text, height, console errors), but whatever they had left half-done or untested is unknown, so read their files before relying on them: `integrations/markdown-negotiation.ts`, `scripts/serve-vercel.ts`, `src/lib/llms-files.ts`, `src/pages/og/**`, `src/components/home/home-page.tsx`, `src/components/workspace/workspace-page.tsx`, `src/components/create/create-page.tsx` and `src/components/create/fonts.ts`.
13. `/api/search?query=popover` returns JSON of a slightly different size from Next (7692 bytes against 7738). The difference has not been looked at.
14. Whether docs pages still download the static search index and the `orama-static` chunk now that search is back on the server.

Cleanup still to do:

15. Remove `src/app/**`, `src/proxy.ts` and the `next` dependency, then drop the `src/app` exclusion from `tsconfig.json`.
16. Update `README.md`, `AGENTS.md` and `apps/www/AGENTS.md`, which still describe Next.js and link the Fumadocs Next guides.
17. `main` had 83 uncommitted files when this branch was cut (the `<ApiSection>` and `<Examples>` docs work, the theme customizer). None of that is on this branch; it needs porting after it lands on `main`.

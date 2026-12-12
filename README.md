# Dhatu

Dhatu (धातु, "root" or "element") is an open-source set of React components for building application interfaces, designed to be used by people and by coding agents.

Components are copied into your project as source code with the shadcn CLI, so you own and can change every line.

> **Status:** early. Browse the [component catalog](apps/www/content/docs/components/) for forms, navigation, overlays, reports and data display. The [docs and component registry](https://dhatu-9y2.pages.dev) are hosted on Cloudflare Pages.

[Studio](https://dhatu-9y2.pages.dev/workspace) lets you search designs, combine them on a board and export a React layout. See the [Studio guide](apps/www/content/docs/studio.mdx) or read the [design catalogue](https://dhatu-9y2.pages.dev/studio.json) as JSON.

## Stack

- React 19 and TypeScript
- [Base UI](https://base-ui.com) for behaviour and accessibility
- Tailwind CSS v4, with every colour and radius read from CSS variables
- `class-variance-authority` and `tailwind-merge` for variants
- CSS transitions only, no animation library
- A [shadcn-compatible registry](https://ui.shadcn.com/docs/registry) for distribution
- [Fumadocs](https://fumadocs.dev) on Astro for the docs site

## Develop

Requires [Bun](https://bun.sh).

```bash
bun install
bun run dev          # docs site on http://localhost:3000
bun run build        # production build (also rebuilds the registry)
bun run registry:build
bun run typecheck
bun run lint
bun run contrast     # light and dark palette contrast
bun test             # registry, presets and interactive regression tests
```

## Cloudflare Pages

Connect the GitHub repository with production branch `main`. Build from the repository root with `bun run build` and publish `apps/www/dist`. Set `BUN_VERSION` to `1.4.4`. The build includes the Pages function for search, Markdown negotiation and booking links.

To serve the production build locally, run `bun run --cwd apps/www start`.

## Layout

```
apps/www/
  registry.json            every installable item, and the theme tokens
  registry/dhatu/ui/       component source
  registry/dhatu/examples/ examples shown in the docs
  content/docs/            docs pages (MDX)
  scripts/build-tokens.ts  generates src/styles/dhatu.css from registry.json
  public/r/                built registry JSON (generated, not committed)
```

## Try an install locally

With the site running, in any project that has a `components.json`:

```bash
bunx shadcn@latest registry add "@dhatu=http://localhost:3000/r/{name}.json"
bunx shadcn@latest add @dhatu/button
```

## License

[MIT](./LICENSE)

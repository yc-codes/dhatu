# AGENTS.md

Instructions for AI coding agents working in this repo. `CLAUDE.md` imports this file.

## What this is

Dhatu is an open-source React component library distributed as a shadcn-compatible registry. The docs site in `apps/www` also serves the registry. See `README.md` for the layout and commands.

**Package manager:** Bun. Use `bun` / `bunx`, never `npm` / `npx`.

**Verify with:** `bun run build`, `bun run typecheck` and `bun run lint`. Run regression tests with `bun test` and palette contrast checks with `bun run contrast`.

## Stack facts that differ from older training data

- Base UI is imported from `@base-ui/react` (not `@base-ui-components/react`). Its docs ship in `node_modules/@base-ui/react/docs/`; read the component's page before wrapping it.
- Tailwind is v4: CSS-first config, `bg-(--my-var)` for variables, no `tailwind.config.js`.
- The docs site uses Fumadocs on Astro; see `apps/www/AGENTS.md` for its doc links.

## Adding or changing a component

1. Source goes in `apps/www/registry/dhatu/ui/<name>.tsx`. Import `cn` from `@/lib/utils` and sibling components from `@/registry/dhatu/ui/<name>`.
2. Add the item to `apps/www/registry.json` with `title`, `description`, `dependencies`, `registryDependencies` and a short `docs` note.
3. Add examples in `registry/dhatu/examples/<name>-<case>.tsx` and register them in `examples/index.ts`.
4. Add `content/docs/components/<name>.mdx` and list it in `components/meta.json`. Show examples with `<ComponentPreview name="..." />`. A component with more than one part gets an `## Anatomy` section after `## Usage`: a bare JSX tree of every exported part. Examples go first, inside `<Examples>`: the opening preview, then one `## ` section per example with a sentence or two and its preview. The site shows them as tabs named by the headings, so keep a heading short, and they are not in the table of contents. Wrap `## API` and everything under it in `<ApiSection>`, with a blank line after the opening tag and before the closing one; the site shows the section collapsed. Under `## API`, add `### Props` with `<ApiReference name="<name>" />`; its tables are generated from the types by `scripts/build-api.ts`, so describe a prop with a JSDoc comment on its declaration, not in the page.
5. Run `bun run build`.

## Component rules

- **Tokens only.** No raw colours, no `dark:` colour overrides. Use semantic tokens (`bg-primary`, `text-muted-foreground`). New tokens go in `registry.json` (both the `theme` and `tokens` items), then run `bun run registry:build`.
- **Text sizes come from the type scale.** Use `typeScale.caption`, `.label`, `.bodySmall` or `.body` from `@/registry/dhatu/lib/foundations`, not `text-xs`, `text-sm` or `text-base`, and list `@dhatu/foundations` in `registryDependencies`. `typeScale` sets size and line height only; an explicit `leading-*` on the same element must be merged after it with `cn()`.
- **One prop, one job.** Keep axes independent (Button: `variant` for emphasis, `intent` for meaning). Avoid compound variants.
- **No `'use client'` unless the file uses hooks.** Exports such as `buttonVariants` must be callable from server components.
- **Base classes must not conflict with variant classes.** Variant helpers are also used without `cn()`, where nothing resolves the conflict.
- **Every part gets a `data-slot`.**
- **Focus rings are `focus-visible:outline-2 focus-visible:outline-ring`, with no `outline-none`.** In Tailwind v4 `outline-none` sets the outline style to `none`, which also hides the `focus-visible` outline.
- **Set a prop on the Base UI part only when the component has a value for it.** A part passed to `render` (`<DialogTrigger render={<Button />}>`) gets `children`, `disabled` and the rest from its parent, and when it is rendered on the server any value it sets itself, even `undefined` children, replaces them.
- **Motion is CSS transitions only**, timed by tokens and respecting `motion-reduce`. Use `duration-(--dhatu-duration)` for state changes, and `duration-(--dhatu-duration-enter)`, `data-ending-style:duration-(--dhatu-duration-exit)` and `ease-(--dhatu-ease-enter)` for popups. No literal durations.
- **Overlays use `z-(--dhatu-layer-overlay)`.** One shared layer; portal order decides what is on top. A component that uses a motion or layer token lists `@dhatu/tokens` in `registryDependencies`.
- **Accessibility comes from Base UI.** Do not reimplement focus management, keyboard handling or ARIA wiring.
- **Colour pairs must meet WCAG AA** (4.5:1) in light and dark.
- `src/styles/dhatu.css`, `src/generated/` and `public/r/` are generated. Never edit them by hand.

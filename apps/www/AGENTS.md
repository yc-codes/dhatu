# Fumadocs on Astro

The docs routes live in `src/pages/docs/`. Fumadocs loads the MDX collection through `src/content.config.ts` and `src/lib/source.ts`. Register MDX components in `src/components/mdx.tsx`.

Pass build-time data through the Astro page into the React island that needs it. The docs shell and the MDX content hydrate independently. Keep registry JSON, source highlighting and API table generation outside the client bundle.

See the [Fumadocs documentation index](https://fumadocs.dev/llms.txt) for the Astro integration and shared UI guides.

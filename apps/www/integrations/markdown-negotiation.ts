import { readFile, writeFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';

/**
 * Content negotiation for the docs: a docs page requested with an `Accept` header that prefers Markdown
 * (`Accept: text/markdown`) gets its `.md` file instead of HTML, with `Vary: Accept`.
 *
 * Docs pages are prerendered, so Astro middleware never sees their requests in production. Instead:
 * - `astro dev`: a dev server middleware rewrites the request before Astro handles it.
 * - Vercel: routes added to `.vercel/output/config.json` after `@astrojs/vercel` writes it rewrite on the
 *   `accept` header. Vercel matches the header with a regex, so any `Accept` that lists a Markdown type
 *   gets Markdown, an approximation of `isMarkdownPreferred()`, which also weighs `text/html` and `q`.
 */
export function markdownNegotiation({ route = '/docs' }: { route?: string } = {}): AstroIntegration {
  const { rewrite } = rewritePath(`${route}{/*path}`, `${route}{/*path}.md`);
  let root: URL | undefined;

  return {
    name: 'dhatu:markdown-negotiation',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url ?? '/', 'http://localhost');
          const request = new Request(url, { headers: { accept: req.headers.accept ?? '' } });
          const result = !/\.(md|txt)$/.test(url.pathname) && isMarkdownPreferred(request) && rewrite(url.pathname);
          if (result) {
            req.url = result + url.search;
            // this URL has two representations, selected by `Accept`
            res.setHeader('Vary', 'Accept');
          }
          next();
        });
      },
      'astro:build:done': async ({ logger }) => {
        const file = new URL('.vercel/output/config.json', root);
        let config: { routes?: Record<string, unknown>[] };
        try {
          config = JSON.parse(await readFile(file, 'utf8'));
        } catch {
          logger.info('No Vercel build output, skipping the negotiation routes.');
          return;
        }
        const routes = config.routes ?? [];
        const index = routes.findIndex((item) => item.handle === 'filesystem');
        // `/docs` and `/docs/<page>`, never files like `/docs/page.md`
        const pages = `^${route}((?:/[^/.]+)*)/?$`;
        routes.splice(
          index === -1 ? routes.length : index,
          0,
          {
            src: pages,
            headers: { Vary: 'Accept' },
            continue: true,
          },
          {
            src: pages,
            has: [{ type: 'header', key: 'accept', value: '.*text/(markdown|x-markdown|plain).*' }],
            dest: `${route}$1.md`,
          },
        );
        await writeFile(file, `${JSON.stringify({ ...config, routes }, null, 2)}\n`);
        logger.info('Added the Accept negotiation routes to the Vercel build output.');
      },
    },
  };
}

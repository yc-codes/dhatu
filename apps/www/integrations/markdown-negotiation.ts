import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { docsMarkdownPath, isMarkdownPreferred } from './docs-middleware';

/** Apply the same negotiation as Vercel routing middleware during local development. */
export function markdownNegotiation(): AstroIntegration {
  let output: URL;
  return {
    name: 'dhatu:markdown-negotiation',
    hooks: {
      'astro:config:done': ({ config }) => {
        output = new URL('.vercel/output/', config.root);
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url ?? '/', 'http://localhost');
          const path = docsMarkdownPath(url.pathname);
          if (path) {
            res.setHeader('Vary', 'Accept');
            const request = new Request(url, { headers: { accept: req.headers.accept ?? '' } });
            if (isMarkdownPreferred(request)) req.url = path + url.search;
          }
          next();
        });
      },
      // Only requests advertising a Markdown type need to run the preference check.
      'astro:build:done': async () => {
        const fn = new URL('functions/docs-format.func/', output);
        await mkdir(fn, { recursive: true });
        execFileSync('bun', [
          'build',
          fileURLToPath(new URL('./docs-middleware.ts', import.meta.url)),
          '--target=browser',
          '--outfile',
          fileURLToPath(new URL('index.mjs', fn)),
        ]);
        await writeFile(new URL('.vc-config.json', fn), JSON.stringify({ runtime: 'edge', entrypoint: 'index.mjs' }));
        const file = new URL('config.json', output);
        const config = JSON.parse(await readFile(file, 'utf8'));
        config.routes.unshift({
          src: '^/docs(?:/[^/.]+)*/?$',
          has: [
            { type: 'header', key: 'accept', value: '.*(?:[mM][aA][rR][kK][dD][oO][wW][nN]|[pP][lL][aA][iI][nN]).*' },
          ],
          middlewarePath: 'docs-format',
          continue: true,
        });
        await writeFile(file, JSON.stringify(config, null, 2));
      },
    },
  };
}

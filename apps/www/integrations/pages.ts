import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';
import { chartRedirect, docsMarkdownPath, search } from '../cloudflare/worker';

/** Build the Pages advanced-mode worker alongside the static site. */
export function cloudflarePages(): AstroIntegration {
  let dev = false;
  return {
    name: 'dhatu:cloudflare-pages',
    hooks: {
      'astro:config:setup': ({ command }) => {
        dev = command === 'dev';
      },
      'astro:route:setup': ({ route }) => {
        if (dev && route.component.endsWith('workspace/bookings/[id].astro')) route.prerender = false;
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const url = new URL(req.url ?? '/', `http://localhost:${req.socket.localPort}`);
          const destination = chartRedirect(url);
          if (destination) {
            res.writeHead(301, { Location: destination });
            res.end();
            return;
          }
          if (url.pathname === '/api/search') {
            try {
              const response = await search(url);
              res.setHeader('Content-Type', 'application/json');
              res.end(await response.text());
            } catch (error) {
              next(error);
            }
            return;
          }
          const markdown = docsMarkdownPath(url.pathname);
          if (markdown) {
            res.setHeader('Vary', 'Accept');
            if (isMarkdownPreferred(new Request(url, { headers: { accept: req.headers.accept ?? '' } })))
              req.url = markdown + url.search;
          }
          next();
        });
      },
      'astro:build:done': ({ dir }) => {
        execFileSync('bun', [
          'build',
          'cloudflare/worker.ts',
          '--target=browser',
          '--minify',
          '--outfile',
          fileURLToPath(new URL('_worker.js', dir)),
        ]);
      },
    },
  };
}

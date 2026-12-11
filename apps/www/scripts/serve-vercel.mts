/**
 * Serves the Vercel build output (`.vercel/output`, from `bun run build`) locally, as `bun run start`.
 * `astro preview` does not support `@astrojs/vercel`.
 *
 * It follows the routes of `.vercel/output/config.json` (headers, `has` conditions, rewrites, the filesystem
 * phase and the `_render` function), enough to test the build. It is not a full Vercel emulator.
 *
 * Usage: node scripts/serve-vercel.mts [--port 4321]
 */
import { existsSync, openAsBlob, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, sep } from 'node:path';

import { createRequest, writeResponse } from 'astro/app/node';
import { docsMarkdownPath, isMarkdownPreferred } from '../integrations/docs-middleware.ts';

const output = join(import.meta.dirname, '../.vercel/output');
const portFlag = process.argv.indexOf('--port');
const port = Number(portFlag === -1 ? (process.env.PORT ?? 4321) : process.argv[portFlag + 1]);

interface Route {
  src?: string;
  dest?: string;
  headers?: Record<string, string>;
  has?: { type: string; key: string; value?: string }[];
  status?: number;
  continue?: boolean;
  handle?: string;
}

const config: { routes: Route[] } = JSON.parse(readFileSync(join(output, 'config.json'), 'utf8'));

type Handler = { fetch(request: Request): Promise<Response> };
const functions = new Map<string, Promise<Handler>>();

function loadFunction(name: string) {
  let handler = functions.get(name);
  if (!handler) {
    const dir = join(output, 'functions', `${name}.func`);
    const vc: { handler: string } = JSON.parse(readFileSync(join(dir, '.vc-config.json'), 'utf8'));
    handler = import(join(dir, vc.handler)).then((module) => module.default as Handler);
    functions.set(name, handler);
  }
  return handler;
}

const contentTypes: Record<string, string> = {
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function staticFile(pathname: string) {
  let path: string;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return;
  }
  const root = join(output, 'static');
  for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
    const file = join(root, candidate);
    if (file.startsWith(root + sep) && existsSync(file) && statSync(file).isFile()) return file;
  }
}

async function fileResponse(file: string) {
  return new Response(await openAsBlob(file, { type: contentTypes[extname(file)] ?? 'application/octet-stream' }));
}

function matches(route: Route, pathname: string, request: Request) {
  if (!route.src) return null;
  const match = new RegExp(route.src).exec(pathname);
  if (!match) return null;
  for (const condition of route.has ?? []) {
    if (condition.type !== 'header') return null;
    const value = request.headers.get(condition.key);
    if (value === null || (condition.value !== undefined && !new RegExp(condition.value).test(value))) return null;
  }
  return match;
}

async function serve(request: Request) {
  const url = new URL(request.url);
  let pathname = url.pathname;
  const headers = new Headers();
  const markdown = docsMarkdownPath(pathname);
  if (markdown) {
    headers.set('Vary', 'Accept');
    if (isMarkdownPreferred(request)) pathname = markdown;
  }
  let status: number | undefined;

  const respond = async (response: Response) => {
    const out = new Response(response.body, response);
    headers.forEach((value, key) => {
      out.headers.set(key, value);
    });
    if (status) return new Response(out.body, { status, headers: out.headers });
    return out;
  };

  for (const route of config.routes) {
    if (route.handle === 'filesystem') {
      const file = staticFile(pathname);
      if (file) {
        return respond(await fileResponse(file));
      }
      continue;
    }
    if (route.handle) continue;
    const match = matches(route, pathname, request);
    if (!match) continue;
    for (const [key, value] of Object.entries(route.headers ?? {})) headers.set(key, value);
    if (route.status) status = route.status;
    if (route.dest) {
      const dest = route.dest.replace(/\$(\d+)/g, (_, index) => match[Number(index)] ?? '');
      if (!dest.startsWith('/')) {
        // a function, which gets the original request
        const handler = await loadFunction(dest);
        return respond(await handler.fetch(request));
      }
      pathname = dest;
    }
    if (route.dest && !route.continue) {
      const file = staticFile(pathname);
      if (file) {
        return respond(await fileResponse(file));
      }
    }
  }
  return respond(new Response('Not Found', { status: 404 }));
}

createServer(async (req, res) => {
  try {
    await writeResponse(await serve(createRequest(req)), res);
  } catch (error) {
    console.error(error);
    res.writeHead(500).end();
  }
}).listen(port, () => console.log(`Serving ${output} at http://localhost:${port}`));

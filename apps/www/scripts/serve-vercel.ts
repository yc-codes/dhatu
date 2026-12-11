/**
 * Serves the Vercel build output (`.vercel/output`, from `bun run build`) locally, as `bun run start`.
 * `astro preview` does not support `@astrojs/vercel`.
 *
 * It follows the routes of `.vercel/output/config.json` (headers, `has` conditions, rewrites, the filesystem
 * phase and the `_render` function), enough to test the build. It is not a full Vercel emulator.
 *
 * Usage: bun scripts/serve-vercel.ts [--port 4321]
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const output = join(import.meta.dir, '../.vercel/output');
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
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function staticFile(pathname: string) {
  const path = decodeURIComponent(pathname);
  for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
    const file = join(output, 'static', candidate);
    if (file.startsWith(join(output, 'static')) && existsSync(file) && statSync(file).isFile()) return file;
  }
}

function fileResponse(file: string) {
  const body = Bun.file(file);
  return new Response(body, {
    headers: { 'content-type': contentTypes[file.slice(file.lastIndexOf('.'))] ?? body.type },
  });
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

Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = url.pathname;
    const headers = new Headers();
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
          return respond(fileResponse(file));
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
          return respond(fileResponse(file));
        }
      }
    }
    return respond(new Response('Not Found', { status: 404 }));
  },
});

console.log(`Serving ${output} at http://localhost:${port}`);

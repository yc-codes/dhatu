import { isMarkdownPreferred } from 'fumadocs-core/negotiation';
import { staticClient } from 'fumadocs-core/search/client/orama-static';

interface Assets {
  fetch(request: Request): Promise<Response>;
}

/** Preserve links from earlier registry releases, including their Markdown references. */
export function chartRedirect(url: URL) {
  const path = url.pathname.replace(/\/$/, '');
  if (path !== '/docs/components/chart' && path !== '/docs/components/chart.md') return;
  return (path.endsWith('.md') ? '/docs/charts.md' : '/docs/charts') + url.search;
}

export function docsMarkdownPath(path: string) {
  return /^\/docs(?:\/[^/.]+)*\/?$/.test(path) ? `${path.replace(/\/$/, '')}.md` : undefined;
}

export async function search(url: URL) {
  const query = url.searchParams.get('query');
  if (!query) return Response.json([]);
  const limit = Number(url.searchParams.get('limit'));
  const client = staticClient({
    from: new URL('/api/search-index.json', url).href,
    tag: url.searchParams.get('tag')?.split(','),
    locale: url.searchParams.get('locale') ?? undefined,
    search: Number.isInteger(limit) && limit > 0 ? { limit } : undefined,
  });
  return Response.json(await client.search(query));
}

export default {
  async fetch(request: Request, { ASSETS }: { ASSETS: Assets }) {
    const url = new URL(request.url);
    const destination = chartRedirect(url);
    if (destination) return Response.redirect(new URL(destination, url), 301);
    if (url.pathname.replace(/\/$/, '') === '/api/search') return search(url);

    const markdown = docsMarkdownPath(url.pathname);
    if (markdown) {
      const preferred = isMarkdownPreferred(request);
      if (preferred) url.pathname = markdown;
      const asset = await ASSETS.fetch(new Request(url, request));
      const response = new Response(asset.body, asset);
      response.headers.append('Vary', 'Accept');
      if (preferred && response.ok) response.headers.set('Content-Type', 'text/markdown; charset=utf-8');
      return response;
    }

    const asset = await ASSETS.fetch(request);
    if (asset.status === 404 && /^\/workspace\/bookings\/[^/]+\/?$/.test(url.pathname)) {
      url.pathname = '/workspace/booking-unavailable';
      return ASSETS.fetch(new Request(url, request));
    }
    return asset;
  },
};

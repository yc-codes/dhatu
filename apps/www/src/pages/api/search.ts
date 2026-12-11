import type { APIRoute } from 'astro';
import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

const server = createFromSource(source, {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: 'english',
});

// Rendered on demand: the search dialog sends `?query=` and gets the results, not the whole index.
export const prerender = false;
export const GET: APIRoute = ({ request }) => server.GET(request);

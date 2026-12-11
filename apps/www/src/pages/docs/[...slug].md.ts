import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownFiles, serveLlms } from '@/lib/llms-files';

// `/docs/<page>.md`: the Markdown of a page, for the "Copy Markdown" button, agents and `Accept: text/markdown`.
export const prerender = true;

export const getStaticPaths = (async () => {
  const prefix = '/docs/';
  return (await markdownFiles())
    .filter((file) => file.startsWith(prefix))
    .map((file) => ({ params: { slug: file.slice(prefix.length, -'.md'.length) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => serveLlms(`/docs/${params.slug}.md`);

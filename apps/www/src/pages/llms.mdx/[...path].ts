import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownFiles, serveLlms } from '@/lib/llms-files';

// The old Next.js location of the `.md` files, `/llms.mdx/docs/<page>.md`, kept for existing links.
export const prerender = true;

export const getStaticPaths = (async () => {
  return (await markdownFiles()).map((file) => ({ params: { path: file.slice(1) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => serveLlms(`/${params.path}`);

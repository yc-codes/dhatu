import { next, rewrite } from '@vercel/functions/middleware';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

/** A docs page has a static Markdown sibling, including /docs.md for the introduction. */
export function docsMarkdownPath(pathname: string) {
  if (!/^\/docs(?:\/[^/.]+)*\/?$/.test(pathname)) return;
  return `${pathname.replace(/\/$/, '')}.md`;
}

export { isMarkdownPreferred };

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const path = docsMarkdownPath(url.pathname);
  if (!path) return next();
  if (!isMarkdownPreferred(request)) return next();
  url.pathname = path;
  return rewrite(url);
}

import { docsLlms } from '@/lib/source';

/** Serves a file of `docsLlms` (`/llms.txt`, `/llms-full.txt`, `/docs/<page>.md`), or a 404. */
export async function serveLlms(path: string) {
  return (await docsLlms.serve(path)) ?? new Response(null, { status: 404 });
}

/** The `.md` files of the docs pages, such as `/docs.md` and `/docs/components/button.md`. */
export async function markdownFiles() {
  return (await docsLlms.files()).filter((file) => file.endsWith('.md')).map((file) => decodeURI(file));
}

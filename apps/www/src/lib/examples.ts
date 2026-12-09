import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { ExampleName } from '@/registry/dhatu/examples';

/** Source of a docs example, with imports rewritten to the paths a consumer project uses. */
export async function readExampleSource(name: ExampleName | (string & {})) {
  const file = path.join(process.cwd(), 'registry/dhatu/examples', `${name}.tsx`);
  const source = await readFile(file, 'utf8');
  return source
    .replaceAll('@/registry/dhatu/ui/', '@/components/ui/')
    .replaceAll('@/registry/dhatu/lib/', '@/lib/')
    .replaceAll('@/registry/dhatu/blocks/', '@/components/')
    .trim();
}

const previewTag = /<ComponentPreview\s+name="([^"]+)"(?:\s+hint="([^"]*)")?[^>]*\/>/g;

/**
 * Replaces `<ComponentPreview />` tags with the example's code, for the Markdown served to agents.
 * A `hint` follows the code, so an agent can check the behaviour it describes.
 */
export async function inlineExamples(markdown: string) {
  const names = [...new Set([...markdown.matchAll(previewTag)].map((match) => match[1]))];
  const sources = new Map(await Promise.all(names.map(async (name) => [name, await readExampleSource(name)] as const)));
  return markdown.replace(previewTag, (_, name: string, hint?: string) => {
    const code = `\`\`\`tsx\n${sources.get(name)}\n\`\`\``;
    return hint ? `${code}\n\nTry it: ${hint}` : code;
  });
}

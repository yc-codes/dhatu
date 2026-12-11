import { highlightHast } from 'fumadocs-core/highlight';
import { toJsx } from 'fumadocs-core/utils/hast-to-jsx';
import type { Element, ElementContent } from 'hast';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ApiData, PreviewData } from '@/components/docs-content';
import { apiParts, plainParts } from '@/lib/api-reference';
import { readExampleSource } from '@/lib/examples';

// Build-time data for the MDX content island of a docs page. It runs in the frontmatter of
// `src/pages/docs/[...slug].astro`, so the highlighter and the API reference JSON stay out of the browser.

function namesOf(markdown: string, tag: RegExp) {
  return [...new Set([...markdown.matchAll(tag)].map((match) => match[1]))];
}

function isElement(node: ElementContent | undefined, tagName: string): node is Element {
  return node?.type === 'element' && node.tagName === tagName;
}

function classString(value: unknown) {
  return Array.isArray(value) ? value.join(' ') : typeof value === 'string' ? value : undefined;
}

/** An example's source and its highlighted HTML, the output of `ServerCodeBlock` from Fumadocs UI. */
async function previewOf(name: string): Promise<PreviewData> {
  const code = await readExampleSource(name);
  const root = await highlightHast(code, { lang: 'tsx', defaultColor: false });
  const pre = root.children.find((node): node is Element => node.type === 'element' && node.tagName === 'pre');
  const inner = pre?.children.find((node) => isElement(node, 'code'));
  if (!pre || !isElement(inner, 'code')) throw new Error(`Unexpected highlighter output for "${name}".`);
  const { properties } = pre;
  return {
    code,
    pre: {
      className: classString(properties.className),
      style: typeof properties.style === 'string' ? properties.style : undefined,
      tabIndex: typeof properties.tabIndex === 'number' ? properties.tabIndex : undefined,
    },
    html: renderToStaticMarkup(toJsx({ type: 'root', children: inner.children })),
  };
}

/** Previews and API tables used by a page, found in its MDX source. */
export async function contentData(markdown: string) {
  const previewNames = namesOf(markdown, /<ComponentPreview\s+name="([^"]+)"/g);
  const apiNames = namesOf(markdown, /<ApiReference\s+name="([^"]+)"/g);
  const previews: Record<string, PreviewData> = Object.fromEntries(
    await Promise.all(previewNames.map(async (name) => [name, await previewOf(name)] as const)),
  );
  const api: Record<string, ApiData> = Object.fromEntries(
    apiNames.map((name) => [name, { parts: apiParts(name), plain: plainParts(name) }] as const),
  );
  return { previews, api };
}

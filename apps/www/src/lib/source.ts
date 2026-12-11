import { getCollection } from 'astro:content';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { inlineApiReference } from './api-reference';
import { inlineExamples } from './examples';
import { docsRoute } from './shared';

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: toFumadocsSource(await getCollection('docs'), await getCollection('meta')),
  plugins: [lucideIconsPlugin()],
});

// `<Examples>` and `<ApiSection>` only arrange their sections on the site; agents read the sections
// as written.
const withoutLayoutTags = (markdown: string) => markdown.replace(/^<\/?(Examples|ApiSection)>\n*/gm, '').trimEnd();

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${inlineApiReference(await inlineExamples(withoutLayoutTags(await page.data.getText('processed'))))}`,
});

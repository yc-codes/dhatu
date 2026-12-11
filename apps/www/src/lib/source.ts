import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { inlineApiReference } from './api-reference';
import { inlineExamples } from './examples';
import { docsRoute } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

// `<Examples>` and `<ApiSection>` only arrange their sections on the site; agents read the sections
// as written.
const withoutLayoutTags = (markdown: string) => markdown.replace(/^<\/?(Examples|ApiSection)>\n*/gm, '').trimEnd();

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${inlineApiReference(await inlineExamples(withoutLayoutTags(await page.data.getText('processed'))))}`,
});

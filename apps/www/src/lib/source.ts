import { getCollection } from 'astro:content';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import charts from '../../content/docs/charts/meta.json';
import components from '../../content/docs/components/meta.json';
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

export interface ComponentGroup {
  title: string;
  items: { title: string; url: string }[];
}

/** Keep the directory, the homepage and the Markdown indexes in sidebar order. */
export function getComponentGroups() {
  const groups: ComponentGroup[] = [];
  for (const slug of components.pages) {
    const heading = /^---(.+)---$/.exec(slug);
    if (heading) {
      groups.push({ title: heading[1], items: [] });
      continue;
    }
    const page = source.getPage(['components', slug]);
    if (!page) throw new Error(`Missing component page for ${slug}`);
    const group = groups.at(-1);
    if (!group) throw new Error(`Missing category for ${slug}`);
    group.items.push({ title: page.data.title, url: page.url });
  }
  // Chart is one installable component. Both directories link to its own section in the sidebar.
  groups.find(({ title }) => title === 'Display')?.items.push({ title: 'Chart', url: '/docs/charts' });
  return groups;
}

export async function getChartTypes() {
  return Promise.all(
    charts.pages.map(async (slug) => {
      const page = source.getPage(['charts', slug]);
      if (!page) throw new Error(`Missing chart page for ${slug}`);
      const raw = await page.data.getText('raw');
      return {
        title: page.data.title.replace(/ chart$/, ''),
        url: page.url,
        count: raw.match(/<ComponentPreview\s/g)?.length ?? 0,
      };
    }),
  );
}

async function directoryLinks(section: string) {
  if (section === 'components') return getComponentGroups();
  if (section === 'charts') return [{ title: 'Chart types', items: await getChartTypes() }];
}

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const groups = page.slugs.length === 1 && (await directoryLinks(page.slugs[0]));
    const index = groups
      ? groups
          .map(
            ({ title, items }) => `## ${title}\n\n${items.map(({ title, url }) => `- [${title}](${url})`).join('\n')}`,
          )
          .join('\n\n')
      : '';
    const content = inlineApiReference(await inlineExamples(withoutLayoutTags(await page.data.getText('processed'))));
    return [`# ${page.data.title} (${page.url})`, index, content].filter(Boolean).join('\n\n');
  },
});

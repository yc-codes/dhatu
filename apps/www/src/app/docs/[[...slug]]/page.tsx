import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageBreadcrumb,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { ArrowUpRight, CodeXml } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { getPageImageUrl, gitConfig } from '@/lib/shared';
import { source } from '@/lib/source';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import registry from '../../../../registry.json';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const utilityClass = cn(buttonVariants({ variant: 'outline', intent: 'neutral', size: 'sm' }), 'bg-background');
  const markdownUrl = `${page.url}.md`;

  // Every page of the Charts section documents the one `chart` item.
  const itemName =
    params.slug?.[0] === 'components' ? params.slug[1] : params.slug?.[0] === 'charts' ? 'chart' : undefined;
  const item = itemName ? registry.items.find((entry) => entry.name === itemName) : undefined;
  const sourceFile = item?.files?.find((file) => file.type === 'registry:ui');
  const repo = `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/apps/www`;
  const primitiveUrl = item?.dependencies?.some((dependency) => dependency === '@base-ui/react')
    ? (await page.data.getText('processed')).match(/https:\/\/base-ui\.com\/react\/components\/[a-z-]+/)?.[0]
    : undefined;
  const introduction = !page.slugs.length;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      className="shell-page"
      breadcrumb={{ enabled: false }}
      tableOfContent={{ style: 'clerk', container: { className: 'shell-toc' } }}
      footer={{ className: 'shell-pagination' }}
    >
      <nav
        aria-label="Breadcrumb"
        className={cn('shell-crumb flex items-center gap-2 text-muted-foreground', typeScale.caption)}
      >
        <Link href="/docs" className="hover:underline">
          Docs
        </Link>
        <span aria-hidden="true">/</span>
        <PageBreadcrumb includeSeparator className={typeScale.caption} />
      </nav>
      <header className={cn('shell-hero', introduction && 'shell-intro-hero')}>
        <DocsTitle className="shell-title">{page.data.title}</DocsTitle>
        <DocsDescription className={cn(typeScale.body, 'shell-deck')}>{page.data.description}</DocsDescription>
        {introduction && (
          <span className="shell-letter" aria-hidden="true" lang="hi">
            ध
          </span>
        )}
      </header>
      <div className={cn('shell-tools', typeScale.caption)}>
        {item && (
          <div className="flex flex-wrap items-center gap-3">
            <code className="font-mono text-primary">@dhatu/{item.name}</code>
            {sourceFile && (
              <a href={`${repo}/${sourceFile.path}`}>
                <CodeXml size={14} /> Source
              </a>
            )}
            {primitiveUrl && (
              <a href={primitiveUrl}>
                Base UI <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-1">
          <MarkdownCopyButton markdownUrl={markdownUrl} className={utilityClass} />
          <ViewOptionsPopover
            className={utilityClass}
            markdownUrl={markdownUrl}
            githubUrl={`${repo}/content/docs/${encodeURI(page.path)}`}
          />
        </div>
      </div>
      <DocsBody className={cn('shell-prose', introduction && 'shell-intro')}>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}

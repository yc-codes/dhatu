'use client';

import Link from 'fumadocs-core/link';
import { type SerializedPageTree, useFumadocsLoader } from 'fumadocs-core/source/client';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageBreadcrumb,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { ArrowUpRight, CodeXml } from 'lucide-react';
import { ShellContainer, ShellDrawerItem } from '@/components/docs/shell-container';
import { Provider, type ProviderProps } from '@/components/provider';
import { baseOptions } from '@/lib/layout.shared';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';

export interface DocsProps extends ProviderProps {
  tree: SerializedPageTree;
  title: string;
  description?: string;
  toc: TOCItemType[];
  full?: boolean;
  /** The introduction page, with the large letter in its hero. */
  introduction: boolean;
  markdownUrl: string;
  githubUrl: string;
  /** The registry item the page documents. */
  item?: { name: string; sourceUrl?: string; primitiveUrl?: string };
}

/** The React island of docs pages: the docs shell around the page content, which is passed as children. */
export function Docs({
  tree,
  title,
  description,
  toc,
  full,
  introduction,
  markdownUrl,
  githubUrl,
  item,
  children,
  ...props
}: DocsProps) {
  const data = useFumadocsLoader({ tree });
  const { nav } = baseOptions(<ShellDrawerItem />);
  const utilityClass = cn(buttonVariants({ variant: 'outline', intent: 'neutral', size: 'sm' }), 'bg-background');

  return (
    <Provider {...props}>
      <DocsLayout
        tree={data.tree}
        containerProps={{ className: 'shell-layout' }}
        nav={{ enabled: false, component: nav.component }}
        slots={{ container: ShellContainer }}
        sidebar={{ collapsible: true, className: 'shell-sidebar' }}
        searchToggle={{ enabled: false }}
        themeSwitch={{ enabled: false }}
      >
        <DocsPage
          toc={toc}
          full={full}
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
            <DocsTitle className="shell-title">{title}</DocsTitle>
            <DocsDescription className={cn(typeScale.body, 'shell-deck')}>{description}</DocsDescription>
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
                {item.sourceUrl && (
                  <a href={item.sourceUrl}>
                    <CodeXml size={14} /> Source
                  </a>
                )}
                {item.primitiveUrl && (
                  <a href={item.primitiveUrl}>
                    Base UI <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            )}
            <div className="flex flex-wrap gap-1">
              <MarkdownCopyButton markdownUrl={markdownUrl} className={utilityClass} />
              <ViewOptionsPopover className={utilityClass} markdownUrl={markdownUrl} githubUrl={githubUrl} />
            </div>
          </div>
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  );
}

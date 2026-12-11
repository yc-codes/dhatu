'use client';

import Link from 'fumadocs-core/link';
import { type SerializedPageTree, useFumadocsLoader } from 'fumadocs-core/source/client';
import type { TOCItemType } from 'fumadocs-core/toc';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsDescription, DocsPage, DocsTitle, PageBreadcrumb } from 'fumadocs-ui/layouts/docs/page';
import { ArrowUpRight, ChevronRight, CodeXml } from 'lucide-react';
import { CatalogPrint } from '@/components/docs/catalog-print';
import { ShellContainer, ShellDrawerItem } from '@/components/docs/shell-container';
import { ShellFolder } from '@/components/docs/shell-folder';
import { PaletteSwatches } from '@/components/palette-swatches';
import { Provider, type ProviderProps } from '@/components/provider';
import { SitePalette } from '@/components/site-palette';
import { baseOptions } from '@/lib/layout.shared';
import type { Palette } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

export interface DocsProps extends ProviderProps {
  tree: SerializedPageTree;
  title: string;
  description?: string;
  toc: TOCItemType[];
  full?: boolean;
  /** The introduction page, with the Dhatu stamp. */
  introduction: boolean;
  catalogCount?: number;
  palettes: Palette[];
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
  catalogCount,
  palettes,
  item,
  children,
  ...props
}: DocsProps) {
  const catalog = catalogCount !== undefined;
  const charts = item?.name === 'chart';
  const data = useFumadocsLoader({ tree });
  const { nav } = baseOptions(<ShellDrawerItem />);

  return (
    <Provider {...props}>
      <SitePalette palettes={palettes}>
        <DocsLayout
          tree={data.tree}
          containerProps={{ className: 'shell-layout' }}
          nav={{ enabled: false, component: nav.component }}
          slots={{ container: ShellContainer }}
          sidebar={{ collapsible: true, className: 'shell-sidebar', components: { Folder: ShellFolder } }}
          searchToggle={{ enabled: false }}
          themeSwitch={{ enabled: false }}
        >
          <DocsPage
            toc={toc}
            full={full}
            className={cn('shell-page', catalog && 'shell-catalog', charts && 'shell-charts')}
            breadcrumb={{ enabled: false }}
            tableOfContent={{ style: 'clerk', container: { className: 'shell-toc' } }}
            tableOfContentPopover={{ enabled: !catalog && toc.length > 0 }}
            footer={{ className: 'shell-pagination', enabled: !catalog }}
          >
            {!catalog && (
              <div className="shell-meta">
                <nav
                  aria-label="Breadcrumb"
                  className={cn('shell-crumb flex items-center gap-2 text-muted-foreground', typeScale.caption)}
                >
                  <Link href="/docs" className="hover:underline">
                    Docs
                  </Link>
                  <ChevronRight size={14} aria-hidden="true" />
                  <PageBreadcrumb includeSeparator className={typeScale.caption} />
                </nav>
                {item && (
                  <div className={cn('shell-tools', typeScale.caption)}>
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
              </div>
            )}
            <header className="shell-hero">
              <div>
                <DocsTitle className="shell-title">
                  {title}
                  {catalog && (
                    <sup
                      aria-hidden="true"
                      className={cn(
                        typeScale.bodySmall,
                        'ms-3 align-super font-mono tracking-normal text-muted-foreground tabular-nums',
                      )}
                    >
                      {catalogCount}
                    </sup>
                  )}
                  {introduction && (
                    <span className="dhatu-stamp" aria-hidden="true" lang="sa">
                      धातु
                    </span>
                  )}
                </DocsTitle>
                <DocsDescription className={cn(typeScale.body, 'shell-deck')}>{description}</DocsDescription>
              </div>
              {catalog && <CatalogPrint charts={charts} />}
            </header>
            {catalog && charts && (
              <div id="chart-types" className={cn(typeScale.label, 'catalog-controls')}>
                <nav aria-label="Chart reference" className="flex items-center gap-5">
                  <a href="#installation">Installation</a>
                  <a href="#usage">Usage</a>
                  <a href="#api">API</a>
                  {item.sourceUrl && (
                    <a href={item.sourceUrl} className="inline-flex items-center gap-1">
                      Source <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </nav>
                <div className="catalog-palette flex items-center gap-2">
                  <span className={cn(typeScale.caption, 'text-muted-foreground')}>Site palette</span>
                  <PaletteSwatches />
                </div>
              </div>
            )}
            {children}
          </DocsPage>
        </DocsLayout>
      </SitePalette>
    </Provider>
  );
}

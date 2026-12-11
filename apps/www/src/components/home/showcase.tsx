'use client';

import Link from 'fumadocs-core/link';
import { ArrowDown, ArrowRight, ChevronDown, Image, LayoutGrid, PanelsTopLeft, Search, Shapes } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import type { ComponentGroup } from '@/lib/source';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import { Input } from '@/registry/dhatu/ui/input';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { HomeFaq } from './faq';
import { PrintStudio } from './print-studio';

const Workspace = lazy(() => import('./workspace-showcase').then((module) => ({ default: module.WorkspaceShowcase })));
const Gallery = lazy(() => import('./gallery').then((module) => ({ default: module.Gallery })));
const Foundations = lazy(() => import('./foundations').then((module) => ({ default: module.Foundations })));
const exhibits = [
  { id: 'print', title: 'Print studio', icon: Image, exhibit: PrintStudio },
  { id: 'gallery', title: 'Gallery', icon: LayoutGrid, exhibit: Gallery },
  { id: 'workspace', title: 'Workspace', icon: PanelsTopLeft, exhibit: Workspace },
  { id: 'foundations', title: 'Foundations', icon: Shapes, exhibit: Foundations },
];

function ComponentIndex({ groups }: { groups: ComponentGroup[] }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase().replaceAll('-', ' ');
  const filtered = groups
    .map(({ title, items }) => ({
      title,
      items: items.filter(
        (item) =>
          item.title.toLowerCase().includes(term) ||
          item.url.endsWith(`/${term.replaceAll(' ', '-')}`) ||
          title.toLowerCase().includes(term),
      ),
    }))
    .filter((group) => group.items.length);
  const count = filtered.reduce((total, group) => total + group.items.length, 0);
  return (
    <section id="components" aria-labelledby="component-index-title" className="press-index">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h2 id="component-index-title" className="press-heading">
          Components{' '}
          <sup
            className={cn(typeScale.bodySmall, 'align-super font-mono tracking-normal text-muted-foreground')}
            aria-live="polite"
          >
            {count}
          </sup>
        </h2>
        <div className="relative w-full sm:w-60">
          <Search
            aria-hidden="true"
            size={16}
            className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Filter components"
            placeholder="Filter components…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="rounded-lg ps-9 shadow-none"
          />
        </div>
      </header>
      {filtered.map(({ title, items }) => (
        <section
          key={title}
          className={cn(typeScale.bodySmall, 'grid gap-3 border-t border-border py-5 sm:grid-cols-[1fr_4fr] sm:gap-6')}
        >
          <h3 className="font-medium text-muted-foreground">{title}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-3 sm:gap-x-6">
            {items.map(({ title, url }) => (
              <li key={url}>
                <Link href={url} className="press-link">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!count && (
        <p role="status" className="border-t border-border py-5 text-muted-foreground">
          No components match your search.
        </p>
      )}
    </section>
  );
}

export function HomeShowcase({ groups }: { groups: ComponentGroup[] }) {
  const [view, setView] = useState('print');
  useEffect(() => {
    const motion = new URLSearchParams(window.location.search).get('motion');
    if (motion === 'hopf' || motion === 'attractor') setView('foundations');
  }, []);

  return (
    <div className="press-home">
      <header className="press-masthead">
        <h1 className="press-name">
          Dhatu
          <span lang="sa" className="dhatu-stamp">
            धातु
          </span>
        </h1>
        <div className="press-intro">
          <p>Open-source React components built on Base UI. Install the source with the shadcn CLI.</p>
          <div className={cn(typeScale.label, 'flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6')}>
            <Link
              href="/docs/installation"
              className={cn(buttonVariants({ intent: 'neutral' }), 'h-10 rounded-lg px-4')}
            >
              Get started <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="#components" className="press-link font-medium">
              <span className="first-letter:uppercase">
                <span className="max-[23rem]:hidden">Browse </span>components
              </span>{' '}
              <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
      <Tabs value={view} onValueChange={setView} className="gap-0">
        <TabsList aria-label="Live examples" className="press-tabs">
          {exhibits.map(({ id, title, icon: Icon }) => (
            <TabsTab key={id} value={id}>
              <Icon aria-hidden="true" />
              {title}
            </TabsTab>
          ))}
        </TabsList>
        {exhibits.map(({ id, exhibit: Exhibit }) => (
          <TabsPanel key={id} value={id} keepMounted={id === 'print'} className="rounded-none">
            <Suspense
              fallback={
                <p role="status" className="min-h-96 py-10 text-muted-foreground">
                  Loading example…
                </p>
              }
            >
              <Exhibit />
            </Suspense>
          </TabsPanel>
        ))}
      </Tabs>
      <ComponentIndex groups={groups} />
      <details className="press-faq" id="home-faq">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-6 focus-visible:outline-2 focus-visible:outline-ring">
          <h2 className="press-heading">Questions</h2>
          <ChevronDown aria-hidden="true" size={20} />
        </summary>
        <HomeFaq />
      </details>
      <footer
        className={cn(
          typeScale.bodySmall,
          'flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-muted-foreground',
        )}
      >
        <span>
          Dhatu <span aria-hidden="true">·</span> MIT licensed
        </span>
        <div className="flex gap-5">
          <Link className="press-link" href="/docs/agents">
            For agents
          </Link>
          <Link className="press-link" href="/docs/changelog">
            Changelog
          </Link>
        </div>
      </footer>
    </div>
  );
}

'use client';

import { ArrowUpRight, ChevronDown, LayoutGrid, List, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ComponentGroup } from '@/lib/source';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Input } from '@/registry/dhatu/ui/input';
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/registry/dhatu/ui/menu';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { ComponentSpecimen } from './component-specimen';

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s-]+/g, '');
}

export function ComponentCatalog({ groups }: { groups: ComponentGroup[] }) {
  const [filters, setFilters] = useState({ query: '', category: '', view: 'grid' });
  const { query, category, view } = filters;

  // Back restores this directory entry. A fresh visit still starts with the full grid.
  useEffect(() => {
    if (window.history.state?.componentCatalog) setFilters(window.history.state.componentCatalog);
  }, []);

  function update(changes: Partial<typeof filters>) {
    const next = { ...filters, ...changes };
    setFilters(next);
    window.history.replaceState({ ...window.history.state, componentCatalog: next }, '');
  }

  const term = normalize(query);
  const items = groups
    .filter(({ title }) => !category || category === title)
    .flatMap(({ title: group, items }) =>
      items.map((item) => ({ ...item, group, slug: item.url.slice(item.url.lastIndexOf('/') + 1) })),
    )
    .filter(({ title, slug, group }) => [title, slug, group].some((value) => normalize(value).includes(term)));

  return (
    <div>
      <div className={cn(typeScale.label, 'catalog-controls')}>
        <div className="catalog-search relative min-w-0 flex-1">
          <Search aria-hidden="true" size={17} className="absolute top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Filter components"
            placeholder="Filter components…"
            value={query}
            onChange={(event) => update({ query: event.target.value })}
            className="rounded-sm border-0 ps-7 shadow-none"
          />
        </div>
        <div className="flex items-center gap-4">
          <Menu>
            <MenuTrigger
              render={<Button size="sm" variant="ghost" intent="neutral" className="rounded-md font-normal" />}
            >
              {category || 'All categories'} <ChevronDown aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end" className="min-w-52">
              <MenuRadioGroup value={category} onValueChange={(value) => update({ category: value })}>
                <MenuRadioItem closeOnClick value="">
                  All categories
                </MenuRadioItem>
                {groups.map(({ title, items }) => (
                  <MenuRadioItem closeOnClick key={title} value={title}>
                    {title}
                    <span
                      className={cn(typeScale.caption, 'ms-auto ps-4 font-mono text-muted-foreground tabular-nums')}
                    >
                      {items.length}
                    </span>
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuPopup>
          </Menu>
          <ToggleGroup
            variant="ghost"
            size="sm"
            aria-label="Directory view"
            value={[view]}
            onValueChange={(next) => {
              if (next[0]) update({ view: next[0] });
            }}
            className="catalog-view"
          >
            <ToggleItem value="grid" aria-label="Grid view">
              <LayoutGrid />
            </ToggleItem>
            <ToggleItem value="list" aria-label="List view">
              <List />
            </ToggleItem>
          </ToggleGroup>
        </div>
      </div>
      <span className="sr-only" role="status">
        {items.length} {items.length === 1 ? 'component' : 'components'}
      </span>
      {items.length ? (
        <ul aria-label="Components" className={view === 'grid' ? 'catalog-grid' : 'catalog-list'}>
          {items.map(({ title, slug, url, group }) => (
            <li key={slug}>
              <a href={url} className="catalog-entry">
                {view === 'grid' && (
                  <span className="catalog-paper" aria-hidden="true">
                    <span className={cn(typeScale.caption, 'specimen')}>
                      <ComponentSpecimen slug={slug} />
                    </span>
                  </span>
                )}
                <span className={cn(typeScale.bodySmall, 'catalog-caption')}>
                  {title}
                  {view === 'list' && <span className="ms-auto font-normal text-muted-foreground">{group}</span>}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid justify-items-center gap-4 py-16 text-pretty text-center">
          <p>No components match these filters.</p>
          <Button intent="neutral" variant="outline" size="sm" onClick={() => update({ query: '', category: '' })}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}

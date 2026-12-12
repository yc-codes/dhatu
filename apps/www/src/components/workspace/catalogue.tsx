'use client';

import Link from 'fumadocs-core/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Eye,
  GripVertical,
  LayoutGrid,
  PanelsTopLeft,
  Pencil,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { Suspense, useEffect, useRef, useState } from 'react';
import { boardClass, designMatches, templates } from '@/lib/studio';
import type { Design } from '@/lib/studio-catalogue';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';
import { EmptyState, EmptyStateDescription, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';
import { Input } from '@/registry/dhatu/ui/input';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/dhatu/ui/menu';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { DesignExport } from './design-export';
import { designs } from './designs';
import { useBoard } from './use-board';
import './catalogue.css';

const small = { size: 'sm', variant: 'ghost', intent: 'neutral' } as const;
const batch = 12;
const categories = ['All', 'Content', 'Forms', 'Actions', 'Data'] as const;

// Size each grid item from its natural content height. Changing an accordion,
// switching fonts or resizing the preview keeps DOM order and input state intact.
function useGrid(disabled: boolean) {
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = grid.current;
    if (disabled || !list || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const cell = target.parentElement;
        if (cell) cell.style.gridRowEnd = `span ${Math.max(1, Math.ceil(borderBoxSize[0].blockSize / 2))}`;
      }
      list.dataset.measured = 'true';
    });
    for (const cell of list.children) if (cell.firstElementChild) observer.observe(cell.firstElementChild);
    return () => observer.disconnect();
  });
  return grid;
}

function Preview({ item }: { item: Design }) {
  const Component = designs[item.id];
  return (
    <Suspense
      fallback={
        <div
          className="h-48 rounded-xl border border-border bg-card"
          role="status"
          aria-label={`Loading ${item.title}`}
        />
      }
    >
      {item.framed ? (
        <Card className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
          <h2 className={cn(typography.body, 'font-semibold')}>{item.title}</h2>
          <div className="flex min-w-0 flex-wrap items-center gap-2 *:max-w-full">
            <Component />
          </div>
        </Card>
      ) : (
        <Component />
      )}
    </Suspense>
  );
}

export function StudioCatalogue({ catalogue }: { catalogue: Design[] }) {
  const state = useBoard(catalogue);
  const { board, editing, selected, showBoard, sessionOnly, addTemplate, clear, restore } = state;
  const [preview, setPreview] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [limit, setLimit] = useState(batch);
  const browsing = !editing && !selected;
  const entries = selected
    ? [selected]
    : editing
      ? board
      : catalogue.filter((item) => (category === 'All' || item.category === category) && designMatches(item, query));
  const visible = editing ? entries : entries.slice(0, limit);
  const more = visible.length < entries.length;
  const end = useRef<HTMLButtonElement>(null);
  const top = useRef<HTMLElement>(null);
  useEffect(() => {
    const button = end.current;
    if (!more || !button || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLimit(limit + batch);
      },
      { rootMargin: '0px 0px 320px' },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, [more, limit]);
  const count = `${entries.length} ${entries.length === 1 ? 'design' : 'designs'}`;
  function backToCatalogue() {
    setPreview(false);
    showBoard(false);
  }
  function resetFilters() {
    setCategory('All');
    setQuery('');
    setLimit(batch);
  }
  return (
    <main ref={top} tabIndex={-1} className="min-h-full bg-muted/40">
      <div className="mx-auto w-full max-w-[100rem] px-3 pb-4 sm:px-6">
        <h1 className="sr-only">Studio catalogue</h1>
        <header className="studio-controls mb-1 flex flex-wrap items-center gap-3 py-4">
          {!browsing ? (
            <Button {...small} onClick={backToCatalogue}>
              <ArrowLeft />
              Catalogue
            </Button>
          ) : (
            <div className="relative min-w-0 flex-[1_1_13rem] sm:max-w-xs">
              <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                size="sm"
                placeholder="Search designs…"
                aria-label="Search designs"
                className="bg-background ps-8 shadow-none"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setLimit(batch);
                }}
              />
            </div>
          )}
          {browsing && (
            <div className="min-w-0 overflow-x-auto">
              <ToggleGroup
                size="sm"
                variant="ghost"
                aria-label="Filter designs"
                className="min-w-max"
                value={[category]}
                onValueChange={(next) => {
                  if (next[0] && category !== next[0]) {
                    setCategory(next[0]);
                    setLimit(batch);
                  }
                }}
              >
                {categories.map((item) => (
                  <ToggleItem value={item} key={item}>
                    {item}
                  </ToggleItem>
                ))}
              </ToggleGroup>
            </div>
          )}
          <span role="status" className={cn(typography.caption, 'text-muted-foreground tabular-nums')}>
            {selected?.title ?? (editing ? `Board · ${count}` : count)}
          </span>
          <div className="ms-auto flex flex-wrap items-center gap-2">
            {editing && board.length > 0 && (
              <Button
                {...small}
                title={preview ? 'Edit' : 'Preview'}
                aria-label={preview ? 'Edit' : 'Preview'}
                className="max-sm:size-8 max-sm:p-0"
                variant="outline"
                onClick={() => setPreview(!preview)}
              >
                {preview ? (
                  <>
                    <Pencil />
                    <span className="max-sm:hidden">Edit</span>
                  </>
                ) : (
                  <>
                    <Eye />
                    <span className="max-sm:hidden">Preview</span>
                  </>
                )}
              </Button>
            )}
            {browsing && (
              <Link
                href="/workspace/overview"
                className={cn(
                  buttonVariants({ size: 'sm', variant: 'ghost', intent: 'neutral' }),
                  'hidden xl:inline-flex',
                )}
              >
                Booking studio <ArrowUpRight />
              </Link>
            )}
            {!preview && (
              <Menu>
                <MenuTrigger render={<Button {...small} className="max-sm:px-1" />}>
                  <PanelsTopLeft className="max-sm:hidden" />
                  Templates
                  <ChevronDown className="max-[23rem]:hidden" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuGroup>
                    <MenuGroupLabel>{board.length ? 'Add to board' : 'Start a board'}</MenuGroupLabel>
                    {templates.map((template) => (
                      <MenuItem key={template.title} onClick={() => addTemplate(template.items)}>
                        {template.title}
                      </MenuItem>
                    ))}
                  </MenuGroup>
                  <MenuSeparator className={browsing ? 'xl:hidden' : undefined} />
                  <MenuItem className={browsing ? 'xl:hidden' : undefined} render={<Link href="/workspace/overview" />}>
                    Booking studio <ArrowUpRight />
                  </MenuItem>
                </MenuPopup>
              </Menu>
            )}
            {editing ? (
              board.length > 0 && <DesignExport items={board} board />
            ) : (
              <Button
                {...small}
                variant={board.length ? 'soft' : 'outline'}
                intent={board.length ? 'primary' : 'neutral'}
                onClick={() => showBoard(true)}
              >
                <LayoutGrid />
                Board <span className="tabular-nums">{board.length}</span>
              </Button>
            )}
          </div>
        </header>
        {sessionOnly && (
          <p role="status" className={cn(typography.caption, 'mb-3 text-muted-foreground')}>
            Board changes are only available in this session. Copy a board link to keep them.
          </p>
        )}
        {entries.length === 0 && (
          <EmptyState variant="ghost" className="py-16">
            <EmptyStateTitle>{editing ? 'Build your board' : 'No matching designs'}</EmptyStateTitle>
            <EmptyStateDescription>
              {editing
                ? 'Start with a template or add designs from the catalogue. You can rearrange them and export a React layout.'
                : 'Try a different keyword or category.'}
            </EmptyStateDescription>
            {editing && restore && (
              <Button {...small} variant="outline" onClick={restore}>
                Undo clear
              </Button>
            )}
            {editing ? (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {templates.map((template) => (
                  <Button {...small} variant="outline" key={template.title} onClick={() => addTemplate(template.items)}>
                    <Plus />
                    {template.title}
                  </Button>
                ))}
              </div>
            ) : (
              <Button {...small} variant="outline" onClick={resetFilters}>
                Clear filters
              </Button>
            )}
          </EmptyState>
        )}
        <DesignGrid visible={visible} state={state} preview={preview} />
        {editing && !preview && board.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button {...small} variant="outline" onClick={backToCatalogue}>
              <Plus />
              Add designs
            </Button>
            <Button {...small} onClick={clear}>
              Clear board
            </Button>
          </div>
        )}
        {browsing && (
          <footer className="flex flex-wrap items-center justify-center gap-4 py-6">
            {more ? (
              <Button ref={end} variant="outline" intent="neutral" onClick={() => setLimit(limit + batch)}>
                Show more designs
              </Button>
            ) : (
              <>
                <Link href="/docs/components" className={buttonVariants({ variant: 'outline', intent: 'neutral' })}>
                  Browse component docs <ArrowUpRight />
                </Link>
                <Button
                  variant="ghost"
                  intent="neutral"
                  onClick={() => {
                    top.current?.focus({ preventScroll: true });
                    top.current?.parentElement?.scrollTo({ top: 0 });
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <ArrowUp />
                  Back to top
                </Button>
              </>
            )}
          </footer>
        )}
      </div>
    </main>
  );
}

function DesignGrid({
  visible,
  state,
  preview,
}: {
  visible: Design[];
  state: ReturnType<typeof useBoard>;
  preview: boolean;
}) {
  const { board, selected, editing, move, toggle } = state;
  const browsing = !editing && !selected;
  const grid = useGrid(!browsing);
  const [dragging, setDragging] = useState<number>();
  const [over, setOver] = useState<number>();
  return (
    <ul
      ref={grid}
      key={browsing ? 'catalogue' : 'board'}
      className={browsing ? 'studio-gallery' : boardClass(visible.length)}
      aria-label={editing ? 'Board designs' : 'Interactive designs'}
    >
      {visible.map((item, index) => {
        const added = board.some((entry) => entry.id === item.id);
        const label = added ? `Remove ${item.title} from board` : `Add ${item.title} to board`;
        return (
          <li
            key={item.id}
            className={cn('min-w-0 self-start', over === index && 'rounded-xl outline-2 outline-ring')}
            onDragOver={(event) => {
              if (dragging !== undefined) {
                event.preventDefault();
                setOver(index);
              }
            }}
            onDrop={(event) => {
              if (dragging !== undefined) {
                event.preventDefault();
                move(dragging, index);
                setOver(undefined);
                setDragging(undefined);
              }
            }}
          >
            <div className={cn('flow-root', !editing && 'pb-4')}>
              <Preview item={item} />
              {!preview && (
                <div className="mt-1 flex items-center gap-1 px-1">
                  {editing ? (
                    <>
                      <span
                        role="img"
                        aria-label="Drag to reorder"
                        draggable
                        title="Drag to reorder"
                        className="hidden cursor-grab p-2 text-muted-foreground pointer-fine:block"
                        onDragStart={(event) => {
                          event.dataTransfer.setData('text/plain', item.title);
                          event.dataTransfer.effectAllowed = 'move';
                          setDragging(index);
                        }}
                        onDragEnd={() => {
                          setOver(undefined);
                          setDragging(undefined);
                        }}
                      >
                        <GripVertical className="size-4" />
                      </span>
                      <Button
                        {...small}
                        className="size-8 p-0"
                        aria-label={`Move ${item.title} earlier`}
                        focusableWhenDisabled
                        disabled={!index}
                        onClick={() => move(index, index - 1)}
                      >
                        <ArrowLeft />
                      </Button>
                      <Button
                        {...small}
                        className="size-8 p-0"
                        aria-label={`Move ${item.title} later`}
                        focusableWhenDisabled
                        disabled={index === board.length - 1}
                        onClick={() => move(index, index + 1)}
                      >
                        <ArrowRight />
                      </Button>
                    </>
                  ) : (
                    <span className={cn(typography.caption, 'truncate text-muted-foreground')}>{item.category}</span>
                  )}
                  <div className="ms-auto">
                    <DesignExport items={[item]} />
                  </div>
                  <Button
                    {...small}
                    className={cn(typography.caption, 'h-8 px-2')}
                    intent={added && !editing ? 'primary' : 'neutral'}
                    title={label}
                    aria-label={label}
                    onClick={() => toggle(item)}
                  >
                    {editing ? (
                      <X />
                    ) : added ? (
                      <>
                        <Check />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus />
                        Board
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

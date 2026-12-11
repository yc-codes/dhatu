'use client';

import Link from 'fumadocs-core/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { type ComponentType, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import {
  Alerts,
  Booking,
  Checklist,
  Editions,
  Notes,
  Plan,
  Revenue,
  Review,
  Sample,
  Storage,
  Team,
  Ticket,
  TypeSample,
} from './designs';
import './catalogue.css';

type Category = 'Data' | 'Forms' | 'Content' | 'Actions';
type Design = { category: Category; name: string; Design: ComponentType; framed?: boolean };
function example(category: Category, name: string, load: () => Promise<{ default: ComponentType }>): Design {
  return { category, name, Design: lazy(load), framed: category !== 'Data' };
}

const catalogue: Design[] = [
  { category: 'Data', name: 'Revenue', Design: Revenue },
  { category: 'Content', name: 'Editions', Design: Editions },
  { category: 'Actions', name: 'Launch checklist', Design: Checklist },
  { category: 'Forms', name: 'Design review', Design: Booking },
  { category: 'Content', name: 'Team', Design: Team },
  { category: 'Actions', name: 'Notifications', Design: Alerts },
  { category: 'Content', name: 'Ticket', Design: Ticket },
  { category: 'Forms', name: 'Team plan', Design: Plan },
  { category: 'Forms', name: 'Visit rating', Design: Review },
  { category: 'Content', name: 'Type specimen', Design: TypeSample },
  { category: 'Data', name: 'Storage', Design: Storage },
  { category: 'Forms', name: 'Project notes', Design: Notes },
  example('Data', 'Bookings by channel', () => import('@/registry/dhatu/examples/chart-pie-donut')),
  example('Forms', 'Account security', () => import('@/registry/dhatu/examples/verification-code-demo')),
  example('Actions', 'Appointment filters', () => import('@/registry/dhatu/examples/chip-demo')),
  example('Content', 'Common questions', () => import('@/registry/dhatu/examples/accordion-demo')),
  example('Data', 'Weekly bookings', () => import('@/registry/dhatu/examples/chart-bar')),
  example('Forms', 'Sign a document', () => import('@/registry/dhatu/examples/signature-pad-demo')),
  example('Actions', 'Appointment options', () => import('@/registry/dhatu/examples/menu-demo')),
  example('Forms', 'Find a service', () => import('@/registry/dhatu/examples/combobox-demo')),
  example('Content', 'Reservation', () => import('@/registry/dhatu/examples/tabs-demo')),
  example('Data', 'Foot traffic', () => import('@/registry/dhatu/examples/chart-area')),
  example('Forms', 'Records', () => import('@/registry/dhatu/examples/file-picker-demo')),
  example('Actions', 'Availability', () => import('@/registry/dhatu/examples/toggle-group-demo')),
  example('Data', 'Capacity', () => import('@/registry/dhatu/examples/chart-radial-gauge')),
  example('Content', 'Image gallery', () => import('@/registry/dhatu/examples/lightbox-demo')),
  example('Forms', 'Reminder channel', () => import('@/registry/dhatu/examples/radio-group-demo')),
  example('Actions', 'Quick preview', () => import('@/registry/dhatu/examples/preview-card-demo')),
  example('Data', 'Performance', () => import('@/registry/dhatu/examples/chart-radar')),
  example('Forms', 'Personal details', () => import('@/registry/dhatu/examples/calendar-date-picker')),
  example('Content', 'Import appointments', () => import('@/registry/dhatu/examples/disclosure-demo')),
  example('Actions', 'Share a booking', () => import('@/registry/dhatu/examples/dialog-demo')),
  example('Data', 'Daily balance', () => import('@/registry/dhatu/examples/chart-bar-negative')),
  example('Forms', 'Delivery methods', () => import('@/registry/dhatu/examples/checkbox-group-demo')),
  example('Actions', 'More information', () => import('@/registry/dhatu/examples/popover-demo')),
  example('Forms', 'Search', () => import('@/registry/dhatu/examples/autocomplete-demo')),
  example('Data', 'Growth', () => import('@/registry/dhatu/examples/chart-line-multiple')),
  example('Actions', 'Find appointments', () => import('@/registry/dhatu/examples/drawer-demo')),
  example('Forms', 'People', () => import('@/registry/dhatu/examples/combobox-multiple')),
  example('Content', 'Reminders', () => import('@/registry/dhatu/examples/alert-icon')),
  example('Data', 'Distribution', () => import('@/registry/dhatu/examples/chart-pie-rose')),
  example('Actions', 'Toast notification', () => import('@/registry/dhatu/examples/toast-demo')),
  example('Forms', 'Appointment notes', () => import('@/registry/dhatu/examples/rich-text-editor-demo')),
  example('Data', 'Weekly trends', () => import('@/registry/dhatu/examples/chart-bar-grouped')),
  example('Actions', 'Keyboard hints', () => import('@/registry/dhatu/examples/tooltip-demo')),
  example('Content', 'Time zones', () => import('@/registry/dhatu/examples/scroll-area-demo')),
  example('Data', 'Daily visits', () => import('@/registry/dhatu/examples/chart-radial')),
  example('Actions', 'Text formatting', () => import('@/registry/dhatu/examples/toggle-demo')),
];

const batch = 12;
const categories = ['All', 'Content', 'Forms', 'Actions', 'Data'] as const;

// Size each grid item from its natural content height. Changing an accordion,
// switching fonts or resizing the preview keeps DOM order and input state intact.
function useGrid() {
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = grid.current;
    if (!list || typeof ResizeObserver === 'undefined') return;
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

export function StudioCatalogue() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const [limit, setLimit] = useState(batch);
  const entries = catalogue.filter((item) => category === 'All' || item.category === category);
  const visible = entries.slice(0, limit);
  const more = limit < entries.length;
  const grid = useGrid();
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
  return (
    <main ref={top} tabIndex={-1} className="min-h-full bg-muted/40">
      <div className="mx-auto w-full max-w-[100rem] px-3 py-5 sm:px-6">
        <h1 className="sr-only">Studio catalogue</h1>
        <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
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
          <div className="flex items-center gap-3">
            <span role="status" className={cn(typography.caption, 'text-muted-foreground tabular-nums')}>
              {entries.length} designs
            </span>
            <Link
              href="/workspace/overview"
              className={buttonVariants({ size: 'sm', variant: 'outline', intent: 'neutral' })}
            >
              Booking studio <ArrowUpRight />
            </Link>
          </div>
        </header>
        <ul ref={grid} className="studio-gallery" aria-label="Interactive designs">
          {visible.map(({ Design, name, category, framed }) => (
            <li key={category + name} className="min-w-0 self-start">
              <div className="flow-root pb-4">
                <Suspense
                  fallback={
                    <div
                      className="h-48 rounded-xl border border-border bg-card"
                      role="status"
                      aria-label={`Loading ${name}`}
                    />
                  }
                >
                  {framed ? (
                    <Sample title={name}>
                      <div className="flex min-w-0 flex-wrap items-center gap-2 *:max-w-full">
                        <Design />
                      </div>
                    </Sample>
                  ) : (
                    <Design />
                  )}
                </Suspense>
              </div>
            </li>
          ))}
        </ul>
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
      </div>
    </main>
  );
}

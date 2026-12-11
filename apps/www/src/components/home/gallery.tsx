import Link from 'fumadocs-core/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import ComboboxMultiple from '@/registry/dhatu/examples/combobox-multiple';
import FilePickerDropzone from '@/registry/dhatu/examples/file-picker-dropzone';
import NumberFieldDemo from '@/registry/dhatu/examples/number-field-demo';
import RadioGroupDemo from '@/registry/dhatu/examples/radio-group-demo';
import RatingDemo from '@/registry/dhatu/examples/rating-demo';
import TableTotal from '@/registry/dhatu/examples/table-total';
import ToastAction from '@/registry/dhatu/examples/toast-action';
import ToggleGroupDemo from '@/registry/dhatu/examples/toggle-group-demo';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';
import { TableContainer } from '@/registry/dhatu/ui/table';
import { Capacity } from './capacity';
import { ReleaseConsole } from './release-console';
import { StudioPreview } from './studio-preview';
import { sectionTitle } from './styles';

function Tile({
  title,
  category,
  docs,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  category: string;
  docs: string[];
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <article
      className={cn(
        '@container flex min-w-0 flex-col rounded-xl border border-border bg-card text-card-foreground',
        className,
      )}
    >
      <header className="grid gap-1 px-4 pt-4 sm:px-5">
        <p className={cn(typeScale.caption, 'font-mono text-muted-foreground')}>{category}</p>
        <h3 className="text-balance text-lg font-semibold">{title}</h3>
      </header>
      <div className={cn('grid min-w-0 flex-1 grid-cols-1 content-start gap-form-gap p-4 sm:p-5', bodyClassName)}>
        {children}
      </div>
      <footer className="flex flex-wrap gap-x-3 gap-y-1 rounded-b-xl border-t border-border bg-muted/25 px-4 py-2 sm:px-5">
        {docs.map((doc) => (
          <Link
            key={doc}
            href={`/docs/components/${doc}`}
            className={cn(
              typeScale.caption,
              'inline-flex items-center gap-0.5 rounded-sm py-1 font-mono hover:underline focus-visible:outline-2 focus-visible:outline-ring',
            )}
          >
            {doc}
            <ArrowUpRight aria-hidden="true" size={12} />
          </Link>
        ))}
      </footer>
    </article>
  );
}

export function Gallery() {
  return (
    <section id="components" className="scroll-mt-20 border-t border-border py-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={sectionTitle}>Component gallery</h2>
      </div>
      <div className="grid items-stretch gap-3 md:grid-cols-2 xl:grid-cols-12">
        <Tile
          title="Deployment console"
          category="Navigation & overlays"
          className="bg-muted/40 md:col-span-2 xl:col-span-5 xl:row-span-2"
          bodyClassName="content-stretch pt-3"
          docs={['tabs', 'dialog', 'stepper']}
        >
          <ReleaseConsole />
        </Tile>
        <Tile
          title="Session details"
          category="Forms"
          className="xl:col-span-4"
          bodyClassName="content-between"
          docs={['combobox', 'number-field', 'toggle-group']}
        >
          <ComboboxMultiple />
          <div className={cn(typeScale.bodySmall, 'flex flex-wrap items-center justify-between gap-2')}>
            <span>Duration (min)</span>
            <NumberFieldDemo />
          </div>
          <div className="grid gap-1">
            <p className={typeScale.bodySmall}>Available days</p>
            <ToggleGroupDemo />
          </div>
        </Tile>
        <Tile title="Studio capacity" category="Reporting" className="xl:col-span-3" docs={['meter', 'toggle-group']}>
          <Capacity />
        </Tile>
        <Tile
          title="Follow-up"
          category="Feedback"
          className="md:col-span-2 xl:col-span-7"
          bodyClassName="@lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @lg:items-stretch"
          docs={['rating', 'radio-group', 'file-picker', 'toast']}
        >
          <div className="flex min-w-0 flex-col gap-form-gap">
            <div>
              <p className={cn(typeScale.bodySmall, 'mb-1')}>Visit experience</p>
              <RatingDemo />
            </div>
            <RadioGroupDemo />
            <div className="mt-auto pt-1">
              <ToastAction />
            </div>
          </div>
          <div className="min-w-0">
            <FilePickerDropzone />
          </div>
        </Tile>
        <Tile title="Session invoice" category="Data display" className="xl:col-span-7" docs={['table', 'disclosure']}>
          <Disclosure open variant="ghost">
            <DisclosureSummary>Itemised charges</DisclosureSummary>
            <DisclosureContent>
              <TableContainer aria-label="Session invoice items" className="[&_table]:max-w-none">
                <TableTotal />
              </TableContainer>
            </DisclosureContent>
          </Disclosure>
        </Tile>
        <Tile
          title="Studio preferences"
          category="Settings"
          className="xl:col-span-5"
          docs={['field', 'input', 'button']}
        >
          <StudioPreview />
        </Tile>
      </div>
    </section>
  );
}

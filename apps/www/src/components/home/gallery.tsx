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
import { body, panel, section, sectionHeader, sectionTitle } from './styles';

function Tile({
  title,
  docs,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  docs: string[];
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <article className={cn(panel, '@container flex flex-col gap-5 p-5 sm:p-6', className)}>
      <h3 className={cn(typeScale.body, 'text-balance font-semibold')}>{title}</h3>
      <div className={cn('grid min-w-0 flex-1 grid-cols-1 content-start gap-form-gap', bodyClassName)}>{children}</div>
      <footer className="flex flex-wrap gap-x-3 gap-y-1">
        {docs.map((doc) => (
          <Link
            key={doc}
            href={`/docs/components/${doc}`}
            className={cn(
              typeScale.caption,
              'inline-flex items-center gap-0.5 rounded-sm font-mono text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring',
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
    <section id="components" className={cn(section, 'scroll-mt-20')}>
      <header className={sectionHeader}>
        <h2 className={sectionTitle}>Component gallery</h2>
        <p className={body}>Small screens made from a few components each. Every name links to its page.</p>
      </header>
      <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-12">
        <Tile
          title="Deployment console"
          className="md:col-span-2 xl:col-span-5 xl:row-span-2"
          bodyClassName="content-stretch"
          docs={['tabs', 'dialog', 'stepper']}
        >
          <ReleaseConsole />
        </Tile>
        <Tile
          title="Session details"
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
        <Tile title="Studio capacity" className="xl:col-span-3" docs={['meter', 'toggle-group']}>
          <Capacity />
        </Tile>
        <Tile
          title="Follow-up"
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
        <Tile title="Session invoice" className="xl:col-span-7" docs={['table', 'disclosure']}>
          <Disclosure open variant="ghost">
            <DisclosureSummary>Itemised charges</DisclosureSummary>
            <DisclosureContent>
              <TableContainer aria-label="Session invoice items" className="[&_table]:max-w-none">
                <TableTotal />
              </TableContainer>
            </DisclosureContent>
          </Disclosure>
        </Tile>
        <Tile title="Studio preferences" className="xl:col-span-5" docs={['field', 'input', 'button']}>
          <StudioPreview />
        </Tile>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import ComboboxMultiple from '@/registry/dhatu/examples/combobox-multiple';
import FilePickerDropzone from '@/registry/dhatu/examples/file-picker-dropzone';
import NumberFieldDemo from '@/registry/dhatu/examples/number-field-demo';
import RadioGroupDemo from '@/registry/dhatu/examples/radio-group-demo';
import RatingDemo from '@/registry/dhatu/examples/rating-demo';
import TableTotal from '@/registry/dhatu/examples/table-total';
import ToastAction from '@/registry/dhatu/examples/toast-action';
import ToggleGroupDemo from '@/registry/dhatu/examples/toggle-group-demo';
import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';
import { Capacity } from './capacity';
import { ReleaseConsole } from './release-console';
import { sectionTitle } from './styles';

function Tile({
  title,
  category,
  docs,
  children,
  className = '',
}: {
  title: string;
  category: string;
  docs: string[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`flex min-w-0 flex-col rounded-xl border border-border bg-card text-card-foreground ${className}`}
    >
      <header className="px-5 pt-5">
        <p className="font-mono text-xs text-muted-foreground">{category}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">{title}</h3>
      </header>
      <div className="grid content-start gap-form-gap p-5">{children}</div>
      <footer className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border px-5 py-2">
        {docs.map((doc) => (
          <Link
            key={doc}
            href={`/docs/components/${doc}`}
            className="inline-flex items-center gap-0.5 rounded-sm py-1 font-mono text-xs hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {doc}
            <ArrowUpRight size={12} />
          </Link>
        ))}
      </footer>
    </article>
  );
}

export function Gallery() {
  return (
    <section className="border-t border-border py-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={sectionTitle}>Component gallery</h2>
        <p className="text-sm text-muted-foreground">Explore each composition, then inspect its parts.</p>
      </div>
      <div className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-[5fr_4fr_3fr]">
        <Tile
          title="Deployment console"
          category="Navigation & overlays"
          className="bg-muted/50"
          docs={[
            'tabs',
            'dialog',
            'popover',
            'stepper',
            'calendar',
            'tooltip',
            'select',
            'switch',
            'progress',
            'metric',
            'password-input',
            'verification-code',
            'color-picker',
            'alert',
            'field',
            'input',
            'button',
            'toast',
          ]}
        >
          <p className="text-sm text-muted-foreground">
            Open a deployment review and press Escape. Base UI returns focus to the trigger.
          </p>
          <div className="rounded-lg border border-border">
            <ReleaseConsole />
          </div>
        </Tile>
        <div className="contents xl:grid xl:min-w-0 xl:gap-3">
          {' '}
          <Tile title="Session details" category="Forms" docs={['combobox', 'number-field', 'toggle-group']}>
            <ComboboxMultiple />
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>Duration (min)</span>
              <NumberFieldDemo />
            </div>
            <div className="grid gap-1">
              <p className="text-sm">Available days</p>
              <ToggleGroupDemo />
            </div>
          </Tile>
          <Tile title="Session invoice" category="Data display" docs={['table', 'disclosure']}>
            <Disclosure open variant="ghost">
              <DisclosureSummary>Itemised charges</DisclosureSummary>
              <DisclosureContent>
                <TableTotal />
              </DisclosureContent>
            </Disclosure>
          </Tile>
        </div>
        <div className="contents xl:grid xl:min-w-0 xl:gap-3">
          {' '}
          <Tile title="Follow-up" category="Feedback" docs={['rating', 'radio-group', 'file-picker', 'toast']}>
            <div>
              <p className="mb-1 text-sm">Visit experience</p>
              <RatingDemo />
            </div>
            <RadioGroupDemo />
            <FilePickerDropzone />
            <div>
              <ToastAction />
            </div>
          </Tile>
          <Tile title="Studio capacity" category="Reporting" docs={['meter', 'toggle-group']}>
            <Capacity />
          </Tile>
        </div>{' '}
      </div>
    </section>
  );
}

import Link from 'fumadocs-core/link';
import { CopyAction } from '@/components/copy-action';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { PairContrast } from './guideline-measurements';

const frame = 'not-prose my-5 overflow-hidden rounded-xl border border-border bg-card text-card-foreground';
const keyStyle = 'font-mono text-xs text-muted-foreground';
const linkStyle = 'w-fit rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring';

export function ScreenAnatomy() {
  return (
    <figure className={frame}>
      <figcaption className="border-b border-border bg-muted px-page-gutter py-2 text-sm text-muted-foreground">
        Anatomy of the Studio agenda
      </figcaption>
      <div className="grid gap-section-gap px-page-gutter py-page-gutter">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className={typography.pageTitle}>Agenda</span>
          <span className={keyStyle}>Screen title</span>
        </div>
        <div className="grid gap-form-gap">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className={typography.sectionTitle}>Thursday, 10 December</span>
            <span className={keyStyle}>Date group</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-form-gap border-y border-border py-form-gap">
            <div className="grid gap-field-gap">
              <Link className={linkStyle} href="/workspace/bookings/bk-01">
                Mira Shah
              </Link>
              <span className={typography.caption}>09:30 · Design review</span>
            </div>
            <Badge intent="success" variant="solid">
              Confirmed
            </Badge>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-page-gutter py-3 text-sm">
        The guest name opens the record. The badge answers a separate question about its status.
      </div>
    </figure>
  );
}

const samples = {
  pageTitle: 'Studio agenda',
  sectionTitle: 'Thursday appointments',
  body: 'Choose a time for the review.',
  bodySmall: '09:30 · Design review',
  label: 'Guest name',
  caption: 'Updated this morning',
} as const;

export function TypeSpecimen() {
  return (
    <figure className={frame}>
      <figcaption className="border-b border-border bg-muted px-4 py-3 text-sm font-medium text-muted-foreground">
        Type scale · Six roles in a booking screen
      </figcaption>
      <dl>
        {(Object.keys(samples) as (keyof typeof samples)[]).map((role) => (
          <div
            key={role}
            className="grid grid-cols-[minmax(5rem,1fr)_minmax(0,3fr)] items-baseline gap-x-4 gap-y-1 border-b border-border px-page-gutter py-3 last:border-0"
          >
            <dt className={keyStyle}>{role}</dt>
            <dd className={typography[role]}>{samples[role]}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function SpacingSpecimen() {
  return (
    <figure className={frame}>
      <figcaption className="border-b border-border bg-muted px-4 py-3 text-sm font-medium text-muted-foreground">
        Layout intervals · Brackets show the actual distance
      </figcaption>
      <dl className="divide-y divide-border">
        {[
          ['Field parts', 'field-gap', 'w-field-gap'],
          ['Fields', 'form-gap', 'w-form-gap'],
          ['Sections', 'section-gap', 'w-section-gap'],
          ['Outer inset', 'page-gutter', 'w-page-gutter'],
        ].map(([name, token, width]) => (
          <div key={token} className="grid grid-cols-[minmax(6rem,1fr)_minmax(0,2fr)] items-center gap-4 px-4 py-3">
            <dt>
              <strong className="block text-sm">{name}</strong>
              <code className={keyStyle}>{token}</code>
            </dt>
            <dd className="flex h-8 items-center" aria-hidden>
              <span className="h-full flex-1 rounded-s-md border border-input bg-muted" />
              <span className={`h-4 border-x-2 border-primary bg-primary/15 ${width}`} />
              <span className="h-full flex-1 rounded-e-md border border-input bg-muted" />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

const pairs = [
  ['background', 'foreground', 'Page canvas', 'bg-background text-foreground'],
  ['card', 'card-foreground', 'Appointments', 'bg-card text-card-foreground'],
  ['popover', 'popover-foreground', 'Date picker', 'bg-popover text-popover-foreground'],
  ['muted', 'muted-foreground', 'Last updated', 'bg-muted text-muted-foreground'],
  ['primary', 'primary-foreground', 'Save changes', 'bg-primary text-primary-foreground'],
  ['success', 'success-foreground', 'Confirmed', 'bg-success text-success-foreground'],
  ['warning', 'warning-foreground', 'Needs review', 'bg-warning text-warning-foreground'],
  ['destructive', 'destructive-foreground', 'Cancel booking', 'bg-destructive text-destructive-foreground'],
];

export function TokenSwatches() {
  return (
    <div className={frame}>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-px bg-border">
        {pairs.map(([fill, ink, example, style]) => (
          <div key={fill} className="min-w-0 bg-card text-card-foreground">
            <div className={`grid min-h-24 content-between gap-3 p-3 ${style}`}>
              <PairContrast />
              <span className={typography.label}>{example}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 p-3">
              <code className="grid min-w-0 select-all break-all text-xs">
                <span>--{fill}</span>
                <span>--{ink}</span>
              </code>
              <CopyAction
                compact
                label={`Copy CSS for ${fill}`}
                value={`background-color: var(--${fill});\ncolor: var(--${ink});`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 border-t border-border p-4">
        {[
          ['border', 'border-border'],
          ['input', 'border-input'],
          ['ring', 'border-ring'],
        ].map(([name, line]) => (
          <span key={name} className="flex items-center gap-2 font-mono text-xs">
            <span aria-hidden className={`size-4 rounded-sm border-2 ${line}`} />
            --{name}
          </span>
        ))}
      </div>
    </div>
  );
}

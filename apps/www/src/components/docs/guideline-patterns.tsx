import { CircleCheck, CircleX } from 'lucide-react';
import type { ReactNode } from 'react';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/dhatu/ui/alert-dialog';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { EmptyState, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/dhatu/ui/popover';
import { Skeleton } from '@/registry/dhatu/ui/skeleton';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { MotionLab } from './guideline-measurements';

function Comparison({
  good,
  poor,
  reasons,
  interactive = false,
}: {
  good: ReactNode;
  poor: ReactNode;
  reasons: readonly [string, string];
  interactive?: boolean;
}) {
  return (
    <div className="not-prose my-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-px overflow-hidden rounded-xl border border-border bg-border">
      {[good, poor].map((sample, index) => {
        const good = index === 0;
        const Icon = good ? CircleCheck : CircleX;
        return (
          <div key={good ? 'do' : 'avoid'} className="flex flex-col bg-card text-card-foreground">
            <div className="flex items-center gap-2 px-4 pt-4 font-medium">
              <Icon aria-hidden className={`size-5 ${good ? 'text-success' : 'text-destructive'}`} />
              {good ? 'Do' : 'Avoid'}
            </div>
            <div
              inert={!interactive || undefined}
              className="mx-4 my-3 grid flex-1 content-center rounded-md border border-border bg-background p-3 text-foreground"
            >
              {sample}
            </div>
            <p className="px-4 pb-4 text-sm text-muted-foreground">{reasons[index]}</p>
          </div>
        );
      })}
    </div>
  );
}
export function ActionComparison() {
  return (
    <Comparison
      reasons={[
        'One solid action makes the next step clear.',
        'Equal emphasis makes Cancel compete with the save action.',
      ]}
      good={
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Save changes</Button>
          <Button size="sm" variant="ghost" intent="neutral">
            Cancel
          </Button>
        </div>
      }
      poor={
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Submit</Button>
          <Button size="sm">Cancel</Button>
        </div>
      }
    />
  );
}

export function FieldComparison() {
  return (
    <Comparison
      reasons={['The message shows how to finish the address.', 'The message repeats the error without a correction.']}
      interactive
      good={
        <Field>
          <FieldLabel>Guest email</FieldLabel>
          <Input type="email" readOnly aria-invalid defaultValue="mira@" />
          <FieldDescription>Include a domain, such as studio.com.</FieldDescription>
        </Field>
      }
      poor={
        <Field>
          <FieldLabel>Guest email</FieldLabel>
          <Input type="email" readOnly aria-invalid defaultValue="mira@" />
          <FieldDescription>Invalid value.</FieldDescription>
        </Field>
      }
    />
  );
}

function Confirmation({ specific }: { specific: boolean }) {
  return (
    <AlertDialog>
      <div className="mb-3">
        <strong className="block">{specific ? 'Cancel Mira Shah’s booking?' : 'Are you sure?'}</strong>
        <p className="text-sm text-muted-foreground">
          {specific ? 'This releases the 09:30 design review slot.' : 'Please confirm your choice.'}
        </p>
      </div>
      <AlertDialogTrigger render={<Button size="sm" variant="outline" intent="destructive" />}>
        Preview confirmation
      </AlertDialogTrigger>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{specific ? 'Cancel Mira Shah’s booking?' : 'Are you sure?'}</AlertDialogTitle>
          <AlertDialogDescription>
            {specific ? 'This releases the 09:30 design review slot.' : 'Please confirm your choice.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button intent="neutral" variant="outline" />}>Cancel</AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            {specific ? 'Cancel booking' : 'OK'}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}

export function DialogComparison() {
  return (
    <Comparison
      reasons={[
        'The record and the released time slot are explicit.',
        'The question could apply to any record or action.',
      ]}
      interactive
      good={<Confirmation specific />}
      poor={<Confirmation specific={false} />}
    />
  );
}

export function MotionSpecimen() {
  return (
    <>
      <MotionLab />
      <div className="not-prose my-5 flex flex-wrap items-center justify-between gap-form-gap rounded-xl border border-border bg-card p-page-gutter text-card-foreground">
        <div>
          <div className={typography.label}>Control and surface timing</div>
          <p className={typography.bodySmall}>Open the details, then press Escape to return.</p>
        </div>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" intent="neutral" />}>Timing details</PopoverTrigger>
          <PopoverPopup>
            <PopoverTitle>Surface timing</PopoverTitle>
            <PopoverDescription>Opening uses the enter duration. Dismissal uses the exit duration.</PopoverDescription>
            <PopoverClose render={<Button size="sm" variant="outline" intent="neutral" />}>Close</PopoverClose>
          </PopoverPopup>
        </Popover>
      </div>
    </>
  );
}

export function StateRow({
  state,
  children,
}: {
  state: 'Loading' | 'No records' | 'No matches' | 'Failure' | 'Success';
  children: ReactNode;
}) {
  const examples = {
    Loading: (
      <div className="grid gap-field-gap">
        <span>Loading bookings…</span>
        <Skeleton className="h-control-sm animate-none" />
      </div>
    ),
    'No records': (
      <EmptyState size="sm">
        <EmptyStateTitle>No bookings yet</EmptyStateTitle>
        <Button size="sm">Add booking</Button>
      </EmptyState>
    ),
    'No matches': (
      <div className="grid justify-items-start gap-field-gap">
        <span>No guests match “Mira”.</span>
        <Button size="sm" variant="outline" intent="neutral">
          Clear filters
        </Button>
      </div>
    ),
    Failure: (
      <div className="grid justify-items-start gap-field-gap">
        <span>Couldn’t save the booking. Your draft is here.</span>
        <Button size="sm" variant="outline" intent="neutral">
          Try again
        </Button>
      </div>
    ),
    Success: (
      <Badge intent="success" variant="solid">
        Booking saved
      </Badge>
    ),
  };
  const avoid = {
    Loading: (
      <div>
        <strong>Today’s bookings</strong>
        <p>Refreshing list…</p>
        <Badge>0 appointments</Badge>
      </div>
    ),
    'No records': (
      <EmptyState size="sm">
        <EmptyStateTitle>No results found</EmptyStateTitle>
        <span>Try a different search.</span>
      </EmptyState>
    ),
    'No matches': (
      <EmptyState size="sm">
        <EmptyStateTitle>No bookings yet</EmptyStateTitle>
        <Button size="sm">Add booking</Button>
      </EmptyState>
    ),
    Failure: (
      <div className="grid justify-items-start gap-2">
        <strong>Request failed</strong>
        <span>Error code 500</span>
        <Button size="sm">Dismiss</Button>
      </div>
    ),
    Success: (
      <div className="flex flex-wrap items-center gap-2">
        <span className="size-3 rounded-full bg-success" />
        <span>Mira Shah · 09:30</span>
      </div>
    ),
  };
  const reasons = {
    Loading: ['The row keeps its place as records arrive.', 'A zero count suggests the list has already loaded.'],
    'No records': ['The first booking has a clear entry point.', 'A new collection has nothing to search yet.'],
    'No matches': ['The query and recovery action stay visible.', 'Adding a record leaves the filter in place.'],
    Failure: ['The draft survives and the save can be retried.', 'Dismiss leaves the failed save unresolved.'],
    Success: ['The result names the operation that finished.', 'A green dot could also mean the guest is available.'],
  } as const;
  return (
    <TabsPanel value={state} className="min-w-0">
      <div className="px-4 text-sm [&>p]:my-0">{children}</div>
      <Comparison good={examples[state]} poor={avoid[state]} reasons={reasons[state]} />
    </TabsPanel>
  );
}

export function StateMatrix({ children }: { children: ReactNode }) {
  return (
    <figure className="not-prose my-5 min-w-0">
      <figcaption className="mb-3 font-medium">One booking list across five states</figcaption>
      <Tabs defaultValue="Loading">
        <TabsList aria-label="Booking list state" className="flex-wrap">
          {['Loading', 'No records', 'No matches', 'Failure', 'Success'].map((state) => (
            <TabsTab key={state} value={state}>
              {state}
            </TabsTab>
          ))}
        </TabsList>
        {children}
      </Tabs>
    </figure>
  );
}

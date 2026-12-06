'use client';

import { CalendarDays, Pencil } from 'lucide-react';
import { type ReactNode, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { DataTable, type DataTableColumn } from '@/registry/dhatu/ui/data-table';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/dhatu/ui/drawer';
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';

export interface Booking {
  id: string;
  guest: string;
  service: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending';
}

type BookingsWorkspaceProps = {
  bookings: readonly Booking[];
  onSave: (booking: Booking) => Promise<void>;
  locale?: string;
  renderDetailsLink?: (booking: Booking) => ReactNode;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
};

function watchLocale(notify: () => void) {
  window.addEventListener('languagechange', notify);
  return () => window.removeEventListener('languagechange', notify);
}

export function BookingsWorkspace({
  bookings,
  onSave,
  locale,
  renderDetailsLink,
  loading,
  error,
  onRetry,
}: BookingsWorkspaceProps) {
  const browserLocale = useSyncExternalStore(
    watchLocale,
    () => navigator.language,
    () => 'en',
  );
  const displayLocale = locale ?? browserLocale;
  const dates = useMemo(
    () => new Intl.DateTimeFormat(displayLocale, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
    [displayLocale],
  );
  const formatDate = (iso: string) => dates.format(new Date(`${iso}T00:00:00Z`));
  const workspace = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const savedGuest = useRef('');
  const [announcement, setAnnouncement] = useState('');
  const [draft, setDraft] = useState<Booking | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setError] = useState('');
  const columns: DataTableColumn<Booking>[] = [
    {
      id: 'guest',
      header: 'Guest',
      compare: (a, b) => a.guest.localeCompare(b.guest),
      cell: (booking) => (
        <div className="grid justify-items-start gap-0.5">
          <DrawerTrigger
            data-booking-id={booking.id}
            aria-label={`Edit booking for ${booking.guest}`}
            render={
              <Button
                variant="link"
                size="sm"
                intent="neutral"
                className="h-auto min-h-6 justify-start gap-1.5 whitespace-normal p-0 text-start underline decoration-current/40 underline-offset-4"
              />
            }
          >
            {booking.guest}
            <Pencil aria-hidden="true" className="size-3" />
          </DrawerTrigger>
          <span className={cn(typography.caption, 'text-muted-foreground')}>{booking.service}</span>
        </div>
      ),
    },
    {
      id: 'time',
      header: 'Session',
      compare: (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
      cell: (booking) => (
        <time dateTime={`${booking.date}T${booking.time}`} className="grid gap-0.5 font-mono text-sm">
          {booking.time}
          <span className={cn(typography.caption, 'text-muted-foreground')}>{formatDate(booking.date)}</span>
        </time>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      cell: (booking) => (
        <Badge variant="soft" intent={booking.status === 'Confirmed' ? 'success' : 'warning'}>
          {booking.status}
        </Badge>
      ),
    },
  ];
  if (renderDetailsLink) columns.push({ id: 'details', header: 'Details', cell: renderDetailsLink });
  return (
    <section
      ref={workspace}
      aria-label="Bookings workspace"
      data-slot="bookings-workspace"
      className="min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground"
    >
      <header data-slot="bookings-header" className="border-b border-border px-5 py-4">
        <p className="flex items-center gap-2 font-mono text-xs">
          <CalendarDays aria-hidden="true" className="size-4" /> Studio calendar
        </p>
        <h2
          ref={heading}
          tabIndex={-1}
          className={cn(
            typography.sectionTitle,
            'mt-1 w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-ring',
          )}
        >
          Bookings
        </h2>
      </header>
      <Drawer
        open={open}
        onOpenChange={(next, details) => {
          if (saving) {
            details.cancel();
            return;
          }
          if (next && details.trigger instanceof HTMLElement) {
            const id = details.trigger.dataset.bookingId;
            const booking = bookings.find((row) => row.id === id);
            if (!booking) {
              details.cancel();
              return;
            }
            trigger.current = details.trigger;
            setDraft(booking);
            setAnnouncement('');
            setError('');
          }
          setOpen(next);
        }}
        onOpenChangeComplete={(next) => {
          if (next || !savedGuest.current) return;
          const message = `Saved booking for ${savedGuest.current}.`;
          setAnnouncement(
            trigger.current?.isConnected ? message : `${message} It is no longer in the current results.`,
          );
          savedGuest.current = '';
        }}
      >
        <DataTable
          className="p-3 sm:p-5"
          label="Bookings"
          rows={bookings}
          columns={columns}
          rowKey={(booking) => booking.id}
          searchText={(booking) => `${booking.guest} ${booking.service} ${booking.status}`}
          filter={{
            label: 'Filter by date',
            formatValue: formatDate,
            portalContainer: workspace,
            allLabel: 'All dates',
            values: [...new Set(bookings.map((booking) => booking.date))].sort(),
            valueOf: (booking) => booking.date,
          }}
          pageSize={3}
          emptyMessage="No bookings scheduled."
          loading={loading}
          error={error}
          onRetry={onRetry}
        />
        {draft && (
          <DrawerPopup
            portalContainer={workspace}
            finalFocus={() => (trigger.current?.isConnected ? trigger.current : heading.current)}
          >
            <DrawerHeader>
              <DrawerTitle>Edit booking</DrawerTitle>
              <DrawerDescription>
                {draft.guest} · {draft.service}
              </DrawerDescription>
            </DrawerHeader>
            <form
              className="flex min-h-0 flex-1 flex-col gap-form-gap"
              onSubmit={async (event) => {
                event.preventDefault();
                if (saving) return;
                setSaving(true);
                setError('');
                try {
                  await onSave(draft);
                  savedGuest.current = draft.guest;
                  setOpen(false);
                } catch (cause) {
                  setError(cause instanceof Error ? cause.message : 'Could not save the booking. Try again.');
                } finally {
                  setSaving(false);
                }
              }}
            >
              <DrawerBody className="grid content-start gap-form-gap">
                <Field>
                  <FieldLabel>Date</FieldLabel>
                  <Input
                    type="date"
                    required
                    disabled={saving}
                    value={draft.date}
                    onChange={(event) => setDraft({ ...draft, date: event.target.value })}
                  />
                </Field>
                <Field>
                  <FieldLabel>Start time</FieldLabel>
                  <Input
                    type="time"
                    required
                    disabled={saving}
                    value={draft.time}
                    onChange={(event) => setDraft({ ...draft, time: event.target.value })}
                  />
                </Field>
                {saveError && (
                  <p role="alert" className="text-sm text-destructive">
                    {saveError}
                  </p>
                )}
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose render={<Button variant="outline" intent="neutral" disabled={saving} />}>
                  Cancel
                </DrawerClose>
                <Button type="submit" loading={saving}>
                  Save changes
                </Button>
              </DrawerFooter>
            </form>
          </DrawerPopup>
        )}
      </Drawer>
      <p role="status" className="px-3 pb-3 text-sm text-muted-foreground empty:sr-only sm:px-5">
        {announcement}
      </p>
    </section>
  );
}

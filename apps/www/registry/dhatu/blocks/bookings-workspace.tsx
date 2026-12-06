'use client';

import { CalendarDays } from 'lucide-react';
import { useState } from 'react';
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
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
};

function EditBooking({ booking, onSave }: { booking: Booking; onSave: BookingsWorkspaceProps['onSave'] }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(booking);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        if (saving) return;
        if (next) {
          setDraft(booking);
          setError('');
        }
        setOpen(next);
      }}
    >
      <DrawerTrigger
        render={
          <Button
            variant="link"
            size="sm"
            intent="neutral"
            className="h-auto justify-start whitespace-normal p-0 text-start"
          />
        }
        aria-label={`Edit booking for ${booking.guest}`}
      >
        {booking.guest}
      </DrawerTrigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Edit booking</DrawerTitle>
          <DrawerDescription>
            {booking.guest} · {booking.service}
          </DrawerDescription>
        </DrawerHeader>
        <form
          className="flex min-h-0 flex-1 flex-col gap-5"
          onSubmit={async (event) => {
            event.preventDefault();
            if (saving) return;
            setSaving(true);
            setError('');
            try {
              await onSave(draft);
              setOpen(false);
            } catch (cause) {
              setError(cause instanceof Error ? cause.message : 'Could not save the booking. Try again.');
            } finally {
              setSaving(false);
            }
          }}
        >
          <DrawerBody className="grid content-start gap-4">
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
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" intent="neutral" disabled={saving} />}>Cancel</DrawerClose>
            <Button type="submit" loading={saving}>
              Save changes
            </Button>
          </DrawerFooter>
        </form>
      </DrawerPopup>
    </Drawer>
  );
}

export function BookingsWorkspace({ bookings, onSave, loading, error, onRetry }: BookingsWorkspaceProps) {
  const columns: DataTableColumn<Booking>[] = [
    {
      id: 'guest',
      header: 'Guest',
      compare: (a, b) => a.guest.localeCompare(b.guest),
      cell: (booking) => (
        <div className="grid justify-items-start gap-0.5">
          <EditBooking booking={booking} onSave={onSave} />
          <span className="text-xs text-muted-foreground">{booking.service}</span>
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
          <span className="text-xs text-muted-foreground">{booking.date.slice(5).replace('-', '/')}</span>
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
  return (
    <section
      aria-label="Bookings workspace"
      data-slot="bookings-workspace"
      className="min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
    >
      <header className="relative isolate overflow-hidden bg-primary px-5 py-6 text-primary-foreground sm:px-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background:repeating-radial-gradient(ellipse_at_105%_145%,transparent_0_9px,var(--primary-foreground)_10px_11px,transparent_12px_18px)] [mask-image:linear-gradient(to_right,transparent_25%,currentColor_80%)]"
        />
        <p className="flex items-center gap-2 font-mono text-xs">
          <CalendarDays aria-hidden="true" className="size-4" /> Studio calendar
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Bookings</h2>
      </header>
      <DataTable
        className="p-3 sm:p-5"
        label="Bookings"
        rows={bookings}
        columns={columns}
        rowKey={(booking) => booking.id}
        searchText={(booking) => `${booking.guest} ${booking.service} ${booking.status}`}
        filter={{
          label: 'Filter by date',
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
    </section>
  );
}

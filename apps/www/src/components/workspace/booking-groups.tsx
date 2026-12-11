'use client';

import Link from 'fumadocs-core/link';
import { CalendarX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@/registry/dhatu/ui/meter';
import { isoDate, money, serviceOf, TODAY } from './data';
import { BookingStatus, PageHeader, Person } from './parts';
import { useStudio } from './studio';

export default function BookingGroups({ groupBy }: { groupBy: 'date' | 'service' }) {
  const {
    bookings,
    preferences: { locale, compact, showCounts },
  } = useStudio();
  const agenda = groupBy === 'date';
  const sorted = [...bookings].sort(
    (a, b) =>
      a[groupBy].localeCompare(b[groupBy], locale) || a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
  );
  const groups = new Map<string, typeof bookings>();
  for (const booking of sorted) {
    const key = booking[groupBy];
    const group = groups.get(key);
    if (group) group.push(booking);
    else groups.set(key, [booking]);
  }
  const value = (rows: typeof bookings) => rows.reduce((sum, row) => sum + serviceOf(row).price, 0);
  const total = value(bookings);

  return (
    <>
      <PageHeader
        title={agenda ? 'Agenda' : 'Services'}
        description={
          agenda
            ? 'Every booking in the order it happens. Row density and counts follow the workspace settings.'
            : `What guests are booking, and each service’s share of ${money(locale, total)} in scheduled revenue.`
        }
      />
      {groups.size === 0 && (
        <EmptyState>
          <EmptyStateIcon>
            <CalendarX />
          </EmptyStateIcon>
          <EmptyStateTitle>No bookings scheduled</EmptyStateTitle>
          <EmptyStateDescription>New bookings appear here as guests make them.</EmptyStateDescription>
        </EmptyState>
      )}
      {Array.from(groups, ([key, rows]) => {
        const { price, minutes } = serviceOf({ service: key });
        return (
          <section key={key} className="grid gap-form-gap">
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div className="grid gap-field-gap">
                <h2 className={typography.sectionTitle}>
                  {agenda ? isoDate(locale, key, 'full') : key}
                  {agenda && key === TODAY && <span className={cn(typography.label, 'ms-2 text-primary')}>Today</span>}
                </h2>
                <p className={cn(typography.bodySmall, 'text-muted-foreground')}>
                  {!agenda && (price ? `${money(locale, price)} · ${minutes} min` : 'Not on the price list')}
                  {!agenda && showCounts && ' · '}
                  {showCounts && `${rows.length} ${rows.length === 1 ? 'booking' : 'bookings'}`}
                  {agenda && showCounts && ` · ${money(locale, value(rows))}`}
                </p>
              </div>
              {!agenda && total > 0 && (
                <Meter value={value(rows)} max={total} size="sm" className="w-full sm:w-56">
                  <MeterLabel>Share of revenue</MeterLabel>
                  <MeterValue>{() => money(locale, value(rows))}</MeterValue>
                  <MeterTrack>
                    <MeterIndicator />
                  </MeterTrack>
                </Meter>
              )}
            </header>
            <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground shadow-xs">
              {rows.map((row) => (
                <li key={row.id} className={cn('flex flex-wrap items-center gap-3 px-4', compact ? 'py-1.5' : 'py-3')}>
                  <time
                    dateTime={`${row.date}T${row.time}`}
                    className={cn(typography.label, 'text-muted-foreground tabular-nums', agenda ? 'w-12' : 'w-28')}
                  >
                    {agenda ? row.time : `${isoDate(locale, row.date).replace(/,? \d{4}$/, '')}, ${row.time}`}
                  </time>
                  {!compact && <Person name={row.guest} />}
                  <div className="grid min-w-0 flex-1">
                    <Link
                      href={`/workspace/bookings/${encodeURIComponent(row.id)}`}
                      className={cn(
                        typography.label,
                        'w-fit rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring',
                      )}
                    >
                      {row.guest}
                    </Link>
                    {agenda && !compact && (
                      <span className={cn(typography.caption, 'text-muted-foreground')}>
                        {row.service} · {serviceOf(row).minutes} min
                      </span>
                    )}
                  </div>
                  {agenda && compact && (
                    <span className={cn(typography.caption, 'text-muted-foreground')}>{row.service}</span>
                  )}
                  <BookingStatus status={row.status} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

'use client';

import Link from 'next/link';
import { useStudio } from '@/components/workspace/studio';
import { typography } from '@/registry/dhatu/lib/foundations';

export default function BookingGroups({ groupBy }: { groupBy: 'date' | 'service' }) {
  const {
    bookings,
    preferences: { locale, compact, showCounts },
  } = useStudio();
  const agenda = groupBy === 'date';
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' });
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

  return (
    <>
      <h1 className={typography.pageTitle}>{agenda ? 'Agenda' : 'Services'}</h1>
      {groups.size === 0 && <p>No bookings scheduled.</p>}
      {Array.from(groups, ([key, rows]) => (
        <section key={key} className="grid gap-form-gap">
          <header className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className={typography.sectionTitle}>{agenda ? dates.format(new Date(key)) : key}</h2>
            {showCounts && (
              <span className="text-sm text-muted-foreground">
                {rows.length} {rows.length === 1 ? 'booking' : 'bookings'}
              </span>
            )}
          </header>
          <ul className="divide-y divide-border rounded-lg border border-border bg-card text-card-foreground">
            {rows.map((row) => (
              <li
                key={row.id}
                className={`flex flex-wrap items-baseline justify-between gap-2 px-4 ${compact ? 'py-1' : 'py-3'}`}
              >
                <div className="grid gap-field-gap">
                  <Link
                    href={`/workspace/bookings/${encodeURIComponent(row.id)}`}
                    className="w-fit rounded-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {row.guest}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    <time dateTime={`${row.date}T${row.time}`}>
                      {!agenda && `${dates.format(new Date(row.date))} · `}
                      {row.time}
                    </time>
                    {agenda && ` · ${row.service}`}
                  </p>
                </div>
                <span className={typography.label}>{row.status}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

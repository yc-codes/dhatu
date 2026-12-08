'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type Booking, BookingsWorkspace } from '@/registry/dhatu/blocks/bookings-workspace';
import { studioSchedule } from '@/registry/dhatu/examples/bookings-workspace-demo';
import { typography } from '@/registry/dhatu/lib/foundations';

export type StudioPreferences = {
  name: string;
  locale: string;
  compact: boolean;
  showCounts: boolean;
};

const StudioContext = createContext<{
  bookings: Booking[];
  save: (booking: Booking) => Promise<void>;
  preferences: StudioPreferences;
  setPreferences: (preferences: StudioPreferences) => void;
} | null>(null);

export function useStudio() {
  const value = useContext(StudioContext);
  if (!value) throw new Error('Studio screens require StudioShell');
  return value;
}

const sections = [
  ['/workspace/bookings', 'Bookings'],
  ['/workspace/agenda', 'Agenda'],
  ['/workspace/services', 'Services'],
  ['/workspace/incidents', 'Incident queue'],
  ['/workspace/settings', 'Settings'],
] as const;

export function StudioShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [bookings, setBookings] = useState(studioSchedule);
  const [preferences, setPreferences] = useState<StudioPreferences>({
    name: 'Studio',
    locale: 'en-GB',
    compact: false,
    showCounts: true,
  });
  async function save(updated: Booking) {
    if (bookings.some((row) => row.id !== updated.id && row.date === updated.date && row.time === updated.time)) {
      throw new Error('That time is already booked. Choose another start time.');
    }
    setBookings((current) => current.map((row) => (row.id === updated.id ? updated : row)));
  }
  return (
    <StudioContext.Provider value={{ bookings, save, preferences, setPreferences }}>
      <div className="mx-auto grid w-full max-w-6xl gap-section-gap px-4 py-6 sm:px-page-gutter lg:grid-cols-[12rem_minmax(0,1fr)]">
        <aside className="min-w-0 border-b border-border pb-3 lg:border-b-0 lg:border-e lg:pe-4">
          <p className={cn(typography.sectionTitle, 'mb-4 wrap-anywhere')}>{preferences.name}</p>
          <nav aria-label={`${preferences.name} workspace`} className="flex flex-wrap gap-1 lg:flex-col">
            {sections.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? 'page' : undefined}
                className={cn(
                  typography.label,
                  'rounded-md px-3 py-2 focus-visible:outline-2 focus-visible:outline-ring hover:bg-muted',
                  path.startsWith(href) && 'bg-muted text-foreground',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="grid min-w-0 grid-cols-1 content-start gap-section-gap">{children}</main>
      </div>
    </StudioContext.Provider>
  );
}

// The shared list layout survives detail navigation, retaining the table's query, sort and page.
export function BookingPages({ children }: { children: ReactNode }) {
  const path = usePathname();
  const onList = path === '/workspace/bookings';
  const origin = useRef<HTMLAnchorElement>(null);
  const {
    bookings,
    save,
    preferences: { locale, name },
  } = useStudio();
  useEffect(() => {
    if (onList && origin.current?.isConnected) origin.current.focus();
  }, [onList]);
  return (
    <>
      <div hidden={!onList} className="min-w-0">
        <h1 className={cn(typography.pageTitle, 'mb-form-gap')}>{name} schedule</h1>
        <BookingsWorkspace
          bookings={bookings}
          onSave={save}
          locale={locale}
          renderDetailsLink={(booking) => (
            <Link
              href={`/workspace/bookings/${encodeURIComponent(booking.id)}`}
              onClick={(event) => {
                origin.current = event.currentTarget;
              }}
              className="rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              aria-label={`View details for ${booking.guest}`}
            >
              View
            </Link>
          )}
        />
      </div>
      {children}
    </>
  );
}

export function BookingDetail({ id }: { id: string }) {
  const {
    bookings,
    preferences: { locale },
  } = useStudio();
  const booking = bookings.find((row) => row.id === id);
  return (
    <>
      <Link
        href="/workspace/bookings"
        className="w-fit rounded-sm text-primary underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        Back to bookings
      </Link>
      <h1 className={typography.pageTitle}>{booking?.guest ?? 'Booking unavailable'}</h1>
      {booking && (
        <dl className="grid gap-form-gap">
          {Object.entries({
            Service: booking.service,
            Date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
              new Date(`${booking.date}T00:00:00Z`),
            ),
            'Studio time': booking.time,
            Status: booking.status,
          }).map(([label, value]) => (
            <div key={label} className="grid gap-field-gap">
              <dt className={cn(typography.label, 'text-muted-foreground')}>{label}</dt>
              <dd className={typography.body}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

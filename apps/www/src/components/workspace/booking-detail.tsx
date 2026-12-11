'use client';

import { useRouter } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import { CalendarX, Check, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  Breadcrumb,
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/registry/dhatu/ui/breadcrumb';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/registry/dhatu/ui/empty-state';
import { Stepper, StepperDescription, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';
import { useToastManager } from '@/registry/dhatu/ui/toast';
import { emailOf, isoDate, money, serviceOf, TODAY } from './data';
import { BookingStatus, Person } from './parts';
import { useStudio } from './studio';

function BookingLink({ href, children }: { href: string; children: string }) {
  const router = useRouter();
  return (
    <BreadcrumbLink
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        router.push(href);
      }}
    >
      {children}
    </BreadcrumbLink>
  );
}

export function BookingDetail({ id }: { id: string }) {
  const {
    bookings,
    save,
    threads,
    preferences: { locale },
  } = useStudio();
  const toasts = useToastManager();
  const [confirming, setConfirming] = useState(false);
  const booking = bookings.find((row) => row.id === id);

  if (!booking) {
    return (
      <EmptyState size="lg">
        <EmptyStateIcon>
          <CalendarX />
        </EmptyStateIcon>
        <EmptyStateTitle>
          <h1>Booking unavailable</h1>
        </EmptyStateTitle>
        <EmptyStateDescription>
          {id && `No booking has the reference “${id}”. `}It may have been removed, or the link may be mistyped.
        </EmptyStateDescription>
        <EmptyStateActions>
          <Link href="/workspace/bookings" className={buttonVariants({ size: 'sm' })}>
            Back to bookings
          </Link>
        </EmptyStateActions>
      </EmptyState>
    );
  }

  const { price, minutes } = serviceOf(booking);
  const thread = threads.find((item) => item.bookingId === booking.id);
  const visits = bookings.filter((row) => row.guest === booking.guest).length;
  const confirmed = booking.status === 'Confirmed';
  const held = booking.date < TODAY;
  const facts = {
    Service: booking.service,
    Date: isoDate(locale, booking.date, 'full'),
    'Studio time': `${booking.time}, ${minutes} minutes`,
    Price: price ? money(locale, price) : 'Not on the price list',
    Reference: booking.id.toUpperCase(),
  };

  async function confirm() {
    if (!booking) return;
    setConfirming(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    await save({ ...booking, status: 'Confirmed' });
    setConfirming(false);
    toasts.add({
      type: 'success',
      title: 'Booking confirmed',
      description: `${booking.guest} has been told by email.`,
    });
  }

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BookingLink href="/workspace/bookings">Bookings</BookingLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbCurrent>{booking.guest}</BreadcrumbCurrent>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="flex flex-wrap items-center justify-between gap-form-gap">
        <div className="flex min-w-0 items-center gap-3">
          <Person name={booking.guest} size="lg" />
          <div className="grid min-w-0 gap-1">
            <h1 className={cn(typography.pageTitle, 'wrap-anywhere')}>{booking.guest}</h1>
            <div className={cn(typography.bodySmall, 'flex flex-wrap items-center gap-2 text-muted-foreground')}>
              <BookingStatus status={booking.status} />
              {booking.service} · {isoDate(locale, booking.date)} at {booking.time}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {thread && (
            <Link
              href={`/workspace/inbox?thread=${thread.id}`}
              className={buttonVariants({ variant: 'outline', intent: 'neutral' })}
            >
              <MessageSquare />
              Message
            </Link>
          )}
          {!confirmed && (
            <Button loading={confirming} onClick={confirm}>
              <Check data-icon="inline-start" />
              Confirm booking
            </Button>
          )}
        </div>
      </header>

      <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Session</CardTitle>
            <CardDescription>What the guest booked and what it costs.</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-x-6 gap-y-form-gap sm:grid-cols-2">
              {Object.entries(facts).map(([label, value]) => (
                <div key={label} className="grid gap-field-gap">
                  <dt className={cn(typography.caption, 'text-muted-foreground')}>{label}</dt>
                  <dd className={typography.body}>{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <div className="grid gap-3">
          <Card>
            <CardHeader>
              <CardTitle>Guest</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-form-gap">
                <div className="grid gap-field-gap">
                  <dt className={cn(typography.caption, 'text-muted-foreground')}>Email</dt>
                  <dd className={cn(typography.body, 'wrap-anywhere')}>{emailOf(booking.guest)}</dd>
                </div>
                <div className="grid gap-field-gap">
                  <dt className={cn(typography.caption, 'text-muted-foreground')}>Bookings this week</dt>
                  <dd className={typography.body}>{visits}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <Stepper orientation="vertical" size="sm" aria-label="Booking progress">
                <StepperItem status="complete">
                  <StepperTitle>Requested</StepperTitle>
                  <StepperDescription>The guest chose a time online.</StepperDescription>
                </StepperItem>
                <StepperItem status={confirmed ? 'complete' : 'current'}>
                  <StepperTitle>Confirmed</StepperTitle>
                  <StepperDescription>
                    {confirmed ? 'The guest has a confirmation email.' : 'Waiting for the studio to confirm.'}
                  </StepperDescription>
                </StepperItem>
                <StepperItem status={!confirmed ? 'upcoming' : held ? 'complete' : 'current'}>
                  <StepperTitle>Session</StepperTitle>
                  <StepperDescription>
                    {isoDate(locale, booking.date)} at {booking.time}
                  </StepperDescription>
                </StepperItem>
                <StepperItem>
                  <StepperTitle>Invoiced</StepperTitle>
                  <StepperDescription>Sent the morning after the session.</StepperDescription>
                </StepperItem>
              </Stepper>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

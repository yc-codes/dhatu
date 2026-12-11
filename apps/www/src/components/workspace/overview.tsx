'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import Link from 'fumadocs-core/link';
import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/dhatu/ui/meter';
import { Metric, MetricDelta, MetricDescription, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
import { useToastManager } from '@/registry/dhatu/ui/toast';
import {
  dateTime,
  earlierThisWeek,
  isoDate,
  lastWeek,
  money,
  serviceOf,
  services,
  TODAY,
  weeklyCapacityHours,
} from './data';
import { BookingStatus, PageHeader, Person } from './parts';
import { useStudio } from './studio';

const signed = (value: number, format: (value: number) => string = String) =>
  `${value > 0 ? '+' : value < 0 ? '−' : ''}${format(Math.abs(value))}`;

export default function Overview() {
  const { bookings, save, preferences, members, invoices, threads, activity } = useStudio();
  const { locale, name } = preferences;
  const toasts = useToastManager();
  const [confirming, setConfirming] = useState<string>();
  const [checked, setChecked] = useState<string[]>([]);

  // The week is the three days already held plus whatever the live schedule holds, so editing a
  // booking anywhere in the studio moves these figures.
  const week = useMemo(
    () =>
      ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'].map((date) => {
        const held = earlierThisWeek.find((day) => day.date === date)?.sessions.map((service) => ({ service })) ?? [];
        const sessions = [...held, ...bookings.filter((row) => row.date === date)];
        return {
          date,
          day: new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(new Date(date)),
          count: sessions.length,
          revenue: sessions.reduce((sum, session) => sum + serviceOf(session).price, 0),
          minutes: sessions.reduce((sum, session) => sum + serviceOf(session).minutes, 0),
        };
      }),
    [bookings, locale],
  );
  const sessionsChart = useMemo(
    () =>
      defineChart({
        marks: [barY(week, { x: 'day', y: 'count', maxThickness: 36, radius: { end: 4 } })],
        scales: {
          x: { scale: () => scaleBand().padding(0.3) },
          y: {
            scale: scaleLinear,
            nice: true,
            grid: true,
            axis: { ticks: { format: (value) => (Number.isInteger(value) ? String(value) : '') } },
          },
        },
        tooltip,
      }),
    [week],
  );
  const sessions = week.reduce((sum, day) => sum + day.count, 0);
  const revenue = week.reduce((sum, day) => sum + day.revenue, 0);
  const hours = week.reduce((sum, day) => sum + day.minutes, 0) / 60;
  const pending = bookings.filter((row) => row.status === 'Pending');
  const today = bookings.filter((row) => row.date === TODAY).sort((a, b) => a.time.localeCompare(b.time));

  const steps = [
    { id: 'services', label: 'Add your services and prices', href: '/workspace/services', done: true },
    {
      id: 'team',
      label: 'Invite a teammate',
      href: '/workspace/team',
      done: members.length > 1,
    },
    {
      id: 'confirm',
      label: 'Confirm every pending booking',
      href: '/workspace/bookings',
      done: pending.length === 0,
    },
    {
      id: 'inbox',
      label: 'Reply to unread guest messages',
      href: '/workspace/inbox',
      done: threads.every((thread) => !thread.unread),
    },
    {
      id: 'invoice',
      label: 'Pay the December invoice',
      href: '/workspace/billing',
      done: invoices.every((invoice) => invoice.status === 'Paid'),
    },
    { id: 'policy', label: 'Read the cancellation policy', manual: true, done: checked.includes('policy') },
  ];
  const done = steps.filter((step) => step.done).length;

  async function confirm(id: string) {
    const booking = bookings.find((row) => row.id === id);
    if (!booking) return;
    setConfirming(id);
    // A short wait stands in for the request, so the button's loading state is visible.
    await new Promise((resolve) => setTimeout(resolve, 500));
    await save({ ...booking, status: 'Confirmed' });
    setConfirming(undefined);
    toasts.add({ type: 'success', title: 'Booking confirmed', description: `${booking.guest}, ${booking.time}.` });
  }

  return (
    <>
      <PageHeader
        title={`${name} overview`}
        description={`${isoDate(locale, TODAY, 'full')}. ${today.length} ${today.length === 1 ? 'session' : 'sessions'} today, ${pending.length} awaiting confirmation this week.`}
      >
        <Link href="/workspace/bookings" className={buttonVariants({ variant: 'outline', intent: 'neutral' })}>
          <CalendarCheck />
          Open schedule
        </Link>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric className="content-start">
          <MetricLabel>Sessions this week</MetricLabel>
          <MetricValue>{sessions}</MetricValue>
          <MetricDelta intent={sessions >= lastWeek.sessions ? 'success' : 'destructive'}>
            {signed(sessions - lastWeek.sessions)} vs last week
          </MetricDelta>
          <MetricDescription>Monday to Friday, held and scheduled</MetricDescription>
        </Metric>
        <Metric className="content-start">
          <MetricLabel>Booked revenue</MetricLabel>
          <MetricValue>{money(locale, revenue)}</MetricValue>
          <MetricDelta intent={revenue >= lastWeek.revenue ? 'success' : 'destructive'}>
            {signed(revenue - lastWeek.revenue, (value) => money(locale, value))} vs last week
          </MetricDelta>
          <MetricDescription>Priced from the services list</MetricDescription>
        </Metric>
        <Metric className="content-start">
          <MetricLabel>Awaiting confirmation</MetricLabel>
          <MetricValue>{pending.length}</MetricValue>
          <MetricDelta>
            {pending.length
              ? `${money(
                  locale,
                  pending.reduce((sum, row) => sum + serviceOf(row).price, 0),
                )} not yet secured`
              : 'Nothing waiting'}
          </MetricDelta>
          <MetricDescription>Guests hear back once you confirm</MetricDescription>
        </Metric>
        <Metric className="content-start">
          <MetricLabel>Room utilisation</MetricLabel>
          <MetricValue>{Math.round((hours / weeklyCapacityHours) * 100)}%</MetricValue>
          <Meter
            value={hours}
            max={weeklyCapacityHours}
            size="sm"
            aria-label="Booked hours this week"
            aria-valuetext={`${hours} of ${weeklyCapacityHours} hours booked`}
          >
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
          <MetricDescription>
            {hours} of {weeklyCapacityHours} bookable hours
          </MetricDescription>
        </Metric>
      </div>

      <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Today</CardTitle>
            <CardDescription>{isoDate(locale, TODAY, 'long')}</CardDescription>
            <CardAction>
              <Link
                href="/workspace/agenda"
                className={buttonVariants({ variant: 'ghost', intent: 'neutral', size: 'sm' })}
              >
                Agenda <ArrowRight />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            {today.length === 0 ? (
              <EmptyState variant="ghost" size="sm">
                <EmptyStateIcon>
                  <CalendarCheck />
                </EmptyStateIcon>
                <EmptyStateTitle>No sessions today</EmptyStateTitle>
                <EmptyStateDescription>Bookings moved to today appear here.</EmptyStateDescription>
              </EmptyState>
            ) : (
              <ul className="divide-y divide-border">
                {today.map((row) => (
                  <li key={row.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0">
                    <time
                      dateTime={`${row.date}T${row.time}`}
                      className={cn(typography.label, 'w-12 text-muted-foreground tabular-nums')}
                    >
                      {row.time}
                    </time>
                    <Person name={row.guest} />
                    <div className="grid min-w-0 flex-1">
                      <Link
                        href={`/workspace/bookings/${row.id}`}
                        className={cn(
                          typography.label,
                          'w-fit rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring',
                        )}
                      >
                        {row.guest}
                      </Link>
                      <span className={cn(typography.caption, 'text-muted-foreground')}>
                        {row.service} · {serviceOf(row).minutes} min
                      </span>
                    </div>
                    {row.status === 'Pending' ? (
                      <Button
                        size="sm"
                        variant="soft"
                        loading={confirming === row.id}
                        onClick={() => confirm(row.id)}
                        aria-label={`Confirm ${row.guest}`}
                      >
                        <Check data-icon="inline-start" />
                        Confirm
                      </Button>
                    ) : (
                      <BookingStatus status={row.status} />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Finish setting up</CardTitle>
            <CardDescription>Steps tick themselves off as you do them in the studio.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-form-gap">
            <Progress
              value={done}
              max={steps.length}
              size="sm"
              aria-valuetext={`${done} of ${steps.length} steps done`}
            >
              <ProgressLabel>Setup</ProgressLabel>
              <ProgressValue>{() => `${done} of ${steps.length}`}</ProgressValue>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
            <ul className="grid gap-2">
              {steps.map((step) => (
                <li key={step.id} className={cn(typography.bodySmall, 'flex items-center gap-2')}>
                  {step.manual ? (
                    <label className="flex items-center gap-2">
                      <Checkbox
                        checked={step.done}
                        onCheckedChange={(value) =>
                          setChecked((current) =>
                            value ? [...current, step.id] : current.filter((id) => id !== step.id),
                          )
                        }
                      />
                      <span className={cn(step.done && 'text-muted-foreground line-through')}>{step.label}</span>
                    </label>
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid size-4 shrink-0 place-items-center rounded-full border border-border',
                          step.done && 'border-transparent bg-success text-success-foreground',
                        )}
                      >
                        {step.done && <Check className="size-3" />}
                      </span>
                      <span className="sr-only">{step.done ? 'Done: ' : 'To do: '}</span>
                      {step.done ? (
                        <span className="text-muted-foreground line-through">{step.label}</span>
                      ) : (
                        <Link
                          href={step.href ?? '/workspace'}
                          className="rounded-sm underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          {step.label}
                        </Link>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Chart
          title="Sessions per day"
          description={`This week, ${sessions} sessions worth ${money(locale, revenue)}`}
          definition={sessionsChart}
        >
          <ChartTable
            columns={['Day', 'Sessions', 'Revenue']}
            rows={week.map((day) => [day.day, day.count, money(locale, day.revenue)])}
          />
        </Chart>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardAction>
              <Link
                href="/workspace/activity"
                className={buttonVariants({ variant: 'ghost', intent: 'neutral', size: 'sm' })}
              >
                View all <ArrowRight />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-3">
              {activity.slice(0, 4).map((entry) => (
                <li key={entry.id} className="flex gap-3">
                  <Person name={entry.actor} />
                  <div className="grid min-w-0">
                    <span className={typography.bodySmall}>
                      <span className="font-medium">{entry.actor}</span> {entry.text.charAt(0).toLowerCase()}
                      {entry.text.slice(1)}
                    </span>
                    <time dateTime={entry.at} className={cn(typography.caption, 'text-muted-foreground')}>
                      {dateTime(locale, entry.at)}
                    </time>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <p className={cn(typography.caption, 'text-muted-foreground')}>
        Prices:{' '}
        {Object.entries(services)
          .map(([service, { price, minutes }]) => `${service} ${money(locale, price)} for ${minutes} min`)
          .join(' · ')}
        .
      </p>
    </>
  );
}

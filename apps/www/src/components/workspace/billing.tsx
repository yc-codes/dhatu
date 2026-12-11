'use client';

import { CircleCheck, Clock, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/dhatu/ui/card';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from '@/registry/dhatu/ui/dialog';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@/registry/dhatu/ui/meter';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';
import { useToastManager } from '@/registry/dhatu/ui/toast';
import { bookingsEarlierThisMonth, CURRENT_USER, earlierThisWeek, isoDate, money, plans, storageUsedGb } from './data';
import { PageHeader } from './parts';
import { useStudio } from './studio';

export default function Billing() {
  const {
    plan,
    setPlan,
    members,
    bookings,
    invoices,
    setInvoices,
    record,
    preferences: { locale },
  } = useStudio();
  const toasts = useToastManager();
  const [choosing, setChoosing] = useState(false);
  const [choice, setChoice] = useState(plan.id);
  const [paying, setPaying] = useState<string>();
  const due = invoices.filter((invoice) => invoice.status === 'Due');
  const paid = invoices
    .filter((invoice) => invoice.status === 'Paid')
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const monthBookings =
    bookingsEarlierThisMonth + earlierThisWeek.reduce((sum, day) => sum + day.sessions.length, 0) + bookings.length;
  const usage = [
    { label: 'Seats', value: members.length, max: plan.seats, text: `${members.length} of ${plan.seats}` },
    {
      label: 'Bookings in December',
      value: monthBookings,
      max: plan.bookings,
      text: `${monthBookings} of ${plan.bookings}`,
    },
    {
      label: 'File storage',
      value: storageUsedGb,
      max: plan.storageGb,
      text: `${storageUsedGb} of ${plan.storageGb} GB`,
    },
  ];
  // A plan cannot be chosen while the workspace already uses more than it allows.
  const blocker = (id: string) => {
    const option = plans.find((item) => item.id === id);
    if (!option) return undefined;
    if (members.length > option.seats) return `Needs ${option.seats} people or fewer. You have ${members.length}.`;
    if (storageUsedGb > option.storageGb) return `Needs ${option.storageGb} GB or less. You use ${storageUsedGb} GB.`;
    return undefined;
  };

  async function pay(id: string) {
    setPaying(id);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setInvoices((current) => current.map((invoice) => (invoice.id === id ? { ...invoice, status: 'Paid' } : invoice)));
    record('Billing', `Paid invoice ${id} with Visa ending 4242`);
    setPaying(undefined);
    toasts.add({ type: 'success', title: 'Payment received', description: `${id} is paid.` });
  }

  return (
    <>
      <PageHeader title="Billing" description="Your plan, what you use of it, and every invoice." />

      {due.length > 0 && (
        <Alert intent="warning">
          <AlertTitle>{due.length === 1 ? `Invoice ${due[0].id} is due` : `${due.length} invoices are due`}</AlertTitle>
          <AlertDescription>
            {money(
              locale,
              due.reduce((sum, invoice) => sum + invoice.amount, 0),
            )}{' '}
            is payable by {isoDate(locale, '2026-12-15', 'long')}. Pay it from the invoice list below.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader>
            <CardTitle>{plan.name} plan</CardTitle>
            <CardDescription>
              {plan.price ? `${money(locale, plan.price)} a month` : 'Free'} · renews{' '}
              {isoDate(locale, '2027-01-01', 'long')}
            </CardDescription>
            <CardAction>
              <Button
                size="sm"
                variant="outline"
                intent="neutral"
                onClick={() => {
                  setChoice(plan.id);
                  setChoosing(true);
                }}
              >
                Change plan
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-form-gap">
            {usage.map((item) => {
              const ratio = item.value / item.max;
              return (
                <Meter
                  key={item.label}
                  value={item.value}
                  max={item.max}
                  intent={ratio >= 1 ? 'destructive' : ratio >= 0.8 ? 'warning' : 'primary'}
                >
                  <MeterLabel>{item.label}</MeterLabel>
                  <MeterValue>{() => item.text}</MeterValue>
                  <MeterTrack>
                    <MeterIndicator />
                  </MeterTrack>
                </Meter>
              );
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Payment method</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <CreditCard aria-hidden="true" className="size-5" />
            </span>
            <div className="grid">
              <span className={typography.label}>Visa ending 4242</span>
              <span className={cn(typography.caption, 'text-muted-foreground')}>Expires 08/2027 · {CURRENT_USER}</span>
            </div>
          </CardContent>
          <CardFooter className={cn(typography.bodySmall, 'text-muted-foreground')}>
            Paid so far in 2026: {money(locale, paid)}
          </CardFooter>
        </Card>
      </div>

      <TableContainer aria-label="Invoices">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Issued</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Amount</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium whitespace-nowrap">{invoice.id}</TableCell>
                <TableCell className="whitespace-nowrap">{isoDate(locale, invoice.issued)}</TableCell>
                <TableCell>
                  <Badge intent={invoice.status === 'Paid' ? 'success' : 'warning'}>
                    {invoice.status === 'Paid' ? <CircleCheck /> : <Clock />}
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-end tabular-nums">{money(locale, invoice.amount)}</TableCell>
                <TableCell className="text-end">
                  {invoice.status === 'Due' && (
                    <Button
                      size="sm"
                      loading={paying === invoice.id}
                      onClick={() => pay(invoice.id)}
                      aria-label={`Pay invoice ${invoice.id}`}
                    >
                      Pay now
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableHead scope="row" colSpan={3}>
                Total invoiced
              </TableHead>
              <TableCell className="text-end tabular-nums">
                {money(
                  locale,
                  invoices.reduce((sum, invoice) => sum + invoice.amount, 0),
                )}
              </TableCell>
              <TableCell />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>

      <Dialog open={choosing} onOpenChange={setChoosing}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Change plan</DialogTitle>
            <DialogDescription>The new price applies from the next invoice on 1 January.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <RadioGroup aria-label="Plan" value={choice} onValueChange={(value) => setChoice(String(value))}>
              {plans.map((option) => {
                const reason = blocker(option.id);
                return (
                  <label
                    key={option.id}
                    htmlFor={`plan-${option.id}`}
                    className={cn(
                      'flex items-start gap-3 rounded-lg border border-border p-3 has-data-checked:border-primary',
                      reason && 'text-muted-foreground',
                    )}
                  >
                    <Radio
                      id={`plan-${option.id}`}
                      value={option.id}
                      disabled={Boolean(reason)}
                      aria-describedby={`plan-${option.id}-detail`}
                      className="mt-0.5"
                    />
                    <span className="grid flex-1 gap-0.5">
                      <span className={cn(typography.label, 'flex flex-wrap items-center justify-between gap-2')}>
                        <span className="flex items-center gap-2">
                          {option.name}
                          {option.id === plan.id && <Badge>Current</Badge>}
                        </span>
                        <span className="tabular-nums">
                          {option.price ? `${money(locale, option.price)} / month` : 'Free'}
                        </span>
                      </span>
                      <span id={`plan-${option.id}-detail`} className={cn(typography.caption, 'text-muted-foreground')}>
                        {reason ??
                          `${option.summary}. ${option.seats} seats, ${option.bookings} bookings a month, ${option.storageGb} GB.`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </RadioGroup>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
            <DialogClose
              render={<Button disabled={choice === plan.id} focusableWhenDisabled />}
              onClick={() => {
                const next = plans.find((item) => item.id === choice);
                if (!next || next.id === plan.id) return;
                setPlan(next);
                record('Billing', `Changed plan from ${plan.name} to ${next.name}`);
                toasts.add({ type: 'success', title: `You are on the ${next.name} plan` });
              }}
            >
              Confirm plan
            </DialogClose>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </>
  );
}

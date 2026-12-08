'use client';

import { ArrowUpRight, Layers3 } from 'lucide-react';
import { useState } from 'react';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';
import { Metric, MetricDelta, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

const invoices = [
  { name: 'Forma Foundry', work: 'Type catalogue', initials: 'FF', amount: '$4,800', status: 'Paid' },
  { name: 'Common Ground', work: 'Brand identity', initials: 'CG', amount: '$3,200', status: 'Pending' },
  { name: 'Edition Office', work: 'Digital archive', initials: 'EO', amount: '$6,400', status: 'Paid' },
  { name: 'Parallel Press', work: 'Editorial design', initials: 'PP', amount: '$2,100', status: 'Overdue' },
] as const;
const periods = {
  'This week': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [2200, 3500, 2950, 4900, 3800, 2700, 4800],
  },
  'Last week': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [1800, 2800, 2100, 4200, 3400, 2500, 4750],
  },
};
export function Dashboard() {
  const [period, setPeriod] = useState<keyof typeof periods>('This week');
  const { labels, values } = periods[period];
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className={typography.sectionTitle}>Studio overview</h2>
        <Select value={period} onValueChange={(v) => v && setPeriod(v)}>
          <SelectTrigger aria-label="Revenue period">
            <SelectValue />
            <SelectIcon />
          </SelectTrigger>
          <SelectPopup>
            <SelectList>
              {(Object.keys(periods) as (keyof typeof periods)[]).map((key) => (
                <SelectItem key={key} value={key}>
                  <SelectItemText>{key}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectList>
          </SelectPopup>
        </Select>
      </div>
      <div className="grid gap-3 @3xl:grid-cols-[1.8fr_1fr]">
        <section className="grid gap-5 rounded-xl bg-primary p-5 text-primary-foreground items-end gap-3 sm:p-6">
          <div>
            <h3 className={typography.label}>Studio revenue</h3>
            <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
              ${values.reduce((a, b) => a + b, 0).toLocaleString('en-US')}
            </p>
            <p className="mt-1 text-xs">Across all projects</p>
          </div>
          <figure aria-label="Daily studio revenue" className="grid min-w-0 grid-cols-7 gap-2">
            {values.map((amount, i) => (
              <div key={labels[i]} className="grid justify-items-center gap-1.5">
                <div className="flex h-24 w-full items-end border-b border-primary-foreground/50">
                  <div
                    className="mx-auto w-4/5 rounded-t-sm bg-primary-foreground"
                    style={{ height: `${amount / 50}%` }}
                    title={`${labels[i]} · $${amount}`}
                  />
                </div>
                <span className="font-mono text-[10px]">
                  {labels[i]}
                  <span className="sr-only"> ${amount}</span>
                </span>
              </div>
            ))}
          </figure>
        </section>
        <Card className="grid content-between gap-4 p-5">
          <div>
            <h3 className={typography.label}>Billable hours</h3>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{period === 'This week' ? 128 : 116} h</p>
          </div>
          <div className="grid gap-3">
            {['Design', 'Engineering', 'Strategy'].map((label, i) => {
              const hours = (period === 'This week' ? [64, 48, 16] : [56, 38, 22])[i];
              return (
                <div key={label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>{label}</span>
                    <span className="font-mono">{hours} h</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-primary" style={{ width: `${(hours / 80) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <div className="grid gap-3 @md:grid-cols-3">
        {(period === 'This week'
          ? [
              ['Active projects', '18', '3 in review'],
              ['Utilisation', '84%', 'Across three disciplines'],
              ['Invoices paid', '12', '2 awaiting payment'],
            ]
          : [
              ['Active projects', '16', '2 in review'],
              ['Utilisation', '76%', 'Across three disciplines'],
              ['Invoices paid', '10', '4 awaiting payment'],
            ]
        ).map(([label, value, note]) => (
          <Metric key={label}>
            <MetricLabel>{label}</MetricLabel>
            <MetricValue>{value}</MetricValue>
            <MetricDelta>{note}</MetricDelta>
          </Metric>
        ))}
      </div>
      <Card className="min-w-0 gap-0 overflow-hidden py-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className={typography.label}>Recent invoices</h3>
          <span className="font-mono text-xs text-muted-foreground">USD</span>
        </div>
        <TableContainer aria-label="Recent invoices">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((item) => (
                <TableRow key={item.name}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar size="sm" className="hidden sm:inline-flex">
                        <AvatarFallback>{item.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <Dialog>
                          <DialogTrigger
                            aria-label={`View invoice for ${item.name}`}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-start font-medium hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            {item.name}
                            <ArrowUpRight aria-hidden="true" className="size-3" />
                          </DialogTrigger>
                          <DialogPopup size="sm">
                            <DialogHeader>
                              <DialogTitle>{item.name}</DialogTitle>
                              <DialogDescription>Invoice from Index Studio</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 rounded-lg border border-border bg-card p-4">
                              <div className="flex items-center justify-between gap-2">
                                <span className={typography.label}>{item.work}</span>
                                <Badge variant="outline">{item.status}</Badge>
                              </div>
                              <div className="flex items-baseline justify-between border-t border-border pt-3">
                                <span className="text-xs text-muted-foreground">Total in USD</span>
                                <strong className="text-2xl tabular-nums">{item.amount}</strong>
                              </div>
                            </div>
                            <DialogFooter>
                              <DialogClose render={<Button size="sm" />}>Done</DialogClose>
                            </DialogFooter>
                          </DialogPopup>
                        </Dialog>
                        <p className="text-xs text-muted-foreground">{item.work}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="soft"
                      intent={
                        item.status === 'Paid' ? 'success' : item.status === 'Pending' ? 'warning' : 'destructive'
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-end font-mono">{item.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </div>
  );
}

export function StudioHeader() {
  return (
    <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-foreground text-background">
          <Layers3 size={17} />
        </span>
        <span className={typography.label}>Index Studio</span>
      </div>
      <Avatar size="sm">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    </div>
  );
}

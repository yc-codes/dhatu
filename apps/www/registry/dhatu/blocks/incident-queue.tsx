'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { DataTable } from '@/registry/dhatu/ui/data-table';
import { Switch } from '@/registry/dhatu/ui/switch';

const events = [
  { id: 'INC-101', name: 'Checkout latency', service: 'Payments', alerts: 12 },
  { id: 'INC-102', name: 'Delayed delivery', service: 'Messaging', alerts: 3 },
  { id: 'INC-103', name: 'Elevated timeouts', service: 'Search', alerts: 8 },
  { id: 'INC-104', name: 'Worker backlog', service: 'Exports', alerts: 5 },
  { id: 'INC-105', name: 'Index lag', service: 'Catalog', alerts: 17 },
  { id: 'INC-106', name: 'Connection retries', service: 'Storage', alerts: 9 },
];

export function IncidentQueue({ heading: Heading = 'h2' }: { heading?: 'h1' | 'h2' | 'h3' }) {
  const [count, setCount] = useState(3);
  const [live, setLive] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [acknowledged, setAcknowledged] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    if (!live || count >= events.length) return;
    const timer = window.setTimeout(() => {
      setCount(count + 1);
      setAnnouncement(`Received ${events[count].id}.`);
      if (count + 1 === events.length) setLive(false);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [count, live]);
  const rows = events
    .slice(0, count)
    .reverse()
    .map((event) => ({ ...event, status: acknowledged.includes(event.id) ? 'Acknowledged' : 'Open' }));
  return (
    <section data-slot="incident-queue" className="grid w-full gap-form-gap">
      <Heading className={typography.pageTitle}>Incident queue</Heading>
      <div className="flex flex-wrap items-center justify-between gap-form-gap">
        <label className={cn(typography.label, 'flex items-center gap-2')}>
          <Switch checked={live} disabled={count === events.length} onCheckedChange={setLive} />
          Simulate live arrivals
        </label>
        <Button
          size="sm"
          disabled={!selected.length}
          focusableWhenDisabled
          onClick={() => {
            setAcknowledged((current) => [...new Set([...current, ...selected])]);
            setAnnouncement(`Acknowledged ${selected.length} selected incident${selected.length === 1 ? '' : 's'}.`);
            setSelected([]);
          }}
        >
          Acknowledge selected ({selected.length})
        </Button>
      </div>
      <DataTable
        label="Incidents"
        rows={rows}
        rowKey={(row) => row.id}
        searchText={(row) => `${row.id} ${row.name} ${row.service}`}
        pageSize={4}
        filter={{
          label: 'Filter by status',
          allLabel: 'All statuses',
          values: ['Open', 'Acknowledged'],
          valueOf: (row) => row.status,
        }}
        columns={[
          {
            id: 'select',
            header: 'Select',
            cell: (row) => (
              <Checkbox
                aria-label={`Select ${row.id}`}
                disabled={row.status === 'Acknowledged'}
                checked={selected.includes(row.id)}
                onCheckedChange={(checked) =>
                  setSelected((current) =>
                    checked ? [...new Set([...current, row.id])] : current.filter((id) => id !== row.id),
                  )
                }
              />
            ),
          },
          {
            id: 'incident',
            header: 'Incident',
            cell: (row) => (
              <div className="grid gap-1">
                <span className={typography.label}>{row.name}</span>
                <span className={cn(typography.caption, 'text-muted-foreground')}>
                  {row.id} · {row.service}
                </span>
              </div>
            ),
          },
          {
            id: 'alerts',
            header: 'Alerts',
            align: 'end',
            cell: (row) => row.alerts,
            compare: (a, b) => a.alerts - b.alerts,
          },
          {
            id: 'status',
            header: 'Status',
            cell: (row) => (
              <Badge variant="soft" intent={row.status === 'Open' ? 'warning' : 'neutral'}>
                {row.status}
              </Badge>
            ),
          },
        ]}
      />
      <p role="status" className={typography.bodySmall}>
        {announcement}
      </p>
    </section>
  );
}

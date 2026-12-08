'use client';

import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { DataTable } from '@/registry/dhatu/ui/data-table';
import { type ActivityType, activityTypes, dateTime } from './data';
import { PageHeader, Person } from './parts';
import { useStudio } from './studio';

const intents: Record<ActivityType, 'primary' | 'success' | 'warning' | 'neutral'> = {
  Booking: 'primary',
  Team: 'success',
  Billing: 'warning',
  Settings: 'neutral',
};

export default function ActivityScreen() {
  const {
    activity,
    preferences: { locale },
  } = useStudio();
  return (
    <>
      <PageHeader
        title="Activity"
        description="Who changed what. Confirm a booking, invite someone or pay an invoice elsewhere in the studio and it is logged here."
      />
      <DataTable
        label="Activity log"
        rows={activity}
        rowKey={(row) => row.id}
        searchText={(row) => `${row.actor} ${row.text} ${row.type}`}
        pageSize={8}
        emptyMessage="No activity matches."
        filter={{
          label: 'Filter by area',
          allLabel: 'All areas',
          values: activityTypes,
          valueOf: (row) => row.type,
        }}
        columns={[
          {
            id: 'event',
            header: 'Event',
            cell: (row) => (
              <div className="flex items-center gap-3">
                <Person name={row.actor} />
                <div className="grid">
                  <span className={typography.label}>{row.text}</span>
                  <span className={cn(typography.caption, 'text-muted-foreground')}>{row.actor}</span>
                </div>
              </div>
            ),
            compare: (a, b) => a.actor.localeCompare(b.actor),
          },
          {
            id: 'area',
            header: 'Area',
            cell: (row) => (
              <Badge variant="outline" intent={intents[row.type]}>
                {row.type}
              </Badge>
            ),
          },
          {
            id: 'when',
            header: 'When',
            align: 'end',
            cell: (row) => (
              <time dateTime={row.at} className="whitespace-nowrap tabular-nums">
                {dateTime(locale, row.at)}
              </time>
            ),
            compare: (a, b) => a.at.localeCompare(b.at),
          },
        ]}
      />
    </>
  );
}

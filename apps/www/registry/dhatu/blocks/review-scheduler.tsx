'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Card } from '@/registry/dhatu/ui/card';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
export default function ReviewScheduler() {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('10:30');
  return (
    <Card data-slot="review-scheduler" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>Design review</h2>
        <Badge>30 min</Badge>
      </div>
      <div className="flex justify-center">
        <Calendar mode="single" size="sm" aria-label="Review date" selected={date} onSelect={setDate} />
      </div>
      <ToggleGroup
        size="sm"
        className="grid grid-cols-3"
        aria-label="Start time"
        value={[time]}
        onValueChange={(v) => v[0] && setTime(v[0])}
      >
        {['10:30', '13:00', '15:30'].map((t) => (
          <ToggleItem key={t} value={t}>
            {t}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <p className={quiet} role="status">
        {date ? `${date.toLocaleDateString('en-GB', { dateStyle: 'long' })} at ${time}` : 'Choose a date and time.'}
      </p>
    </Card>
  );
}

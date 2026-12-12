'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
export default function EventTicket() {
  const [going, setGoing] = useState(false);
  return (
    <Card data-slot="event-ticket" className="overflow-hidden">
      <div className="relative isolate overflow-hidden bg-primary px-5 py-6 text-primary-foreground">
        <svg
          aria-hidden="true"
          className="absolute -end-12 -top-12 -z-10 size-60 opacity-40"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 26 }, (_, i) => i * 7).map((angle) => (
            <ellipse key={angle} cx="100" cy="100" rx="94" ry="38" transform={`rotate(${angle} 100 100)`} />
          ))}
        </svg>
        <p className={typography.label}>Open studio · 04</p>
        <h2 className={cn(typography.pageTitle, 'mt-8')}>Type & form</h2>
      </div>
      <div className={cn(row, 'border-t border-dashed border-border p-5')}>
        <div className={typography.label}>
          16 Jan · 18:00<p className={quiet}>Bengaluru</p>
        </div>
        <Button size="sm" variant={going ? 'soft' : 'outline'} aria-pressed={going} onClick={() => setGoing(!going)}>
          {going ? (
            <>
              <Check /> Going
            </>
          ) : (
            'RSVP'
          )}
        </Button>
      </div>
    </Card>
  );
}

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Card } from '@/registry/dhatu/ui/card';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/dhatu/ui/number-field';
import { Switch } from '@/registry/dhatu/ui/switch';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
export default function PlanCalculator() {
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(4);
  return (
    <Card data-slot="plan-calculator" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>Team plan</h2>
        <Badge intent="primary">Pro</Badge>
      </div>
      <div>
        <strong className={typography.pageTitle}>£{seats * (annual ? 96 : 10)}</strong>
        <span className={quiet}> / {annual ? 'year' : 'month'}</span>
      </div>
      <div className={row}>
        Seats
        <NumberField value={seats} onValueChange={(value) => value && setSeats(value)} min={1} max={20}>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Remove seat" />
            <NumberFieldInput className="w-12" aria-label="Seats" />
            <NumberFieldIncrement aria-label="Add seat" />
          </NumberFieldGroup>
        </NumberField>
      </div>
      <label className={row}>
        Annual billing · Save 20%
        <Switch checked={annual} onCheckedChange={setAnnual} />
      </label>
    </Card>
  );
}

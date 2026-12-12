'use client';

import { TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Card } from '@/registry/dhatu/ui/card';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
const sales = {
  '7D': [18, 34, 28, 37, 55, 48, 72],
  '30D': [
    14, 20, 19, 30, 25, 33, 42, 30, 32, 26, 37, 50, 49, 56, 39, 46, 41, 46, 71, 68, 58, 61, 53, 62, 57, 72, 84, 78, 81,
    94,
  ],
  '1Y': [36, 55, 38, 46, 51, 63, 51, 64, 72, 80, 65, 92],
};
export default function RevenueCard() {
  const [range, setRange] = useState<keyof typeof sales>('30D');
  const values = sales[range];
  const points = values.map((value, i) => `${(i * 300) / (values.length - 1)},${100 - value}`).join(' ');
  return (
    <Card data-slot="revenue-card" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>Revenue</h2>
        <ToggleGroup
          variant="ghost"
          size="sm"
          aria-label="Revenue period"
          value={[range]}
          onValueChange={(next) => next[0] && setRange(next[0])}
        >
          {Object.keys(sales).map((label) => (
            <ToggleItem key={label} value={label}>
              {label}
            </ToggleItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <strong className={cn(typography.pageTitle, 'tabular-nums')}>
          £{{ '7D': '2,640', '30D': '12,480', '1Y': '136,250' }[range]}
        </strong>
        <Badge intent="success">
          <TrendingUp />+{{ '7D': '8.1', '30D': '12.6', '1Y': '24.5' }[range]}%
        </Badge>
      </div>
      <svg viewBox="0 0 300 104" className="w-full text-primary" aria-hidden="true">
        {[15, 55, 95].map((y) => (
          <path key={y} d={`M0 ${y}H300`} stroke="var(--border)" strokeDasharray="3 4" />
        ))}
        <polygon points={`0,104 ${points} 300,104`} fill="currentColor" opacity=".1" />
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className={quiet}>
        Compared with the previous {range === '7D' ? 'week' : range === '30D' ? '30 days' : 'year'}
      </span>
    </Card>
  );
}

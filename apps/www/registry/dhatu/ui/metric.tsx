import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Metric({ className, ...props }: ComponentProps<'dl'>) {
  return (
    <dl
      data-slot="metric"
      {...props}
      className={cn('grid gap-2 rounded-xl border bg-card p-5 text-card-foreground', className)}
    />
  );
}

function MetricLabel({ className, ...props }: ComponentProps<'dt'>) {
  return <dt data-slot="metric-label" {...props} className={cn('text-sm text-muted-foreground', className)} />;
}

function MetricValue({ className, ...props }: ComponentProps<'dd'>) {
  return (
    <dd
      data-slot="metric-value"
      {...props}
      className={cn('text-2xl font-semibold tracking-tight tabular-nums', className)}
    />
  );
}

export { Metric, MetricLabel, MetricValue };

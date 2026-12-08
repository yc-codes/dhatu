import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the padding here and the value's font size through --metric-value, which MetricValue reads.
const metricVariants = cva('grid gap-2 rounded-xl border border-border bg-card text-card-foreground', {
  variants: {
    size: {
      sm: 'p-4 [--metric-value:var(--text-xl)]',
      md: 'p-5 [--metric-value:var(--text-2xl)]',
      lg: 'p-6 [--metric-value:var(--text-3xl)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type MetricProps = ComponentProps<'dl'> & VariantProps<typeof metricVariants>;

function Metric({ className, size, ...props }: MetricProps) {
  return <dl data-slot="metric" {...props} className={cn(metricVariants({ size }), className)} />;
}

type MetricLabelProps = ComponentProps<'dt'>;

function MetricLabel({ className, ...props }: MetricLabelProps) {
  return <dt data-slot="metric-label" {...props} className={cn(typeScale.label, 'text-muted-foreground', className)} />;
}

type MetricValueProps = ComponentProps<'dd'>;

function MetricValue({ className, ...props }: MetricValueProps) {
  return (
    <dd
      data-slot="metric-value"
      {...props}
      className={cn('text-(length:--metric-value) leading-tight font-semibold tracking-tight tabular-nums', className)}
    />
  );
}

// Plain text on the card surface, so the intents are the ones whose colour passes AA as text.
const metricDeltaVariants = cva(
  [
    'inline-flex w-fit items-center gap-1 font-medium tabular-nums',
    typeScale.label,
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      intent: {
        neutral: 'text-muted-foreground',
        success: 'text-success',
        destructive: 'text-destructive',
      },
    },
    defaultVariants: {
      intent: 'neutral',
    },
  },
);

type MetricDeltaProps = ComponentProps<'dd'> & VariantProps<typeof metricDeltaVariants>;

function MetricDelta({ className, intent, ...props }: MetricDeltaProps) {
  return <dd data-slot="metric-delta" {...props} className={cn(metricDeltaVariants({ intent }), className)} />;
}

type MetricDescriptionProps = ComponentProps<'dd'>;

function MetricDescription({ className, ...props }: MetricDescriptionProps) {
  return (
    <dd
      data-slot="metric-description"
      {...props}
      className={cn(typeScale.bodySmall, 'text-muted-foreground', className)}
    />
  );
}

export {
  Metric,
  MetricDelta,
  type MetricDeltaProps,
  MetricDescription,
  type MetricDescriptionProps,
  MetricLabel,
  type MetricLabelProps,
  type MetricProps,
  MetricValue,
  type MetricValueProps,
  metricDeltaVariants,
  metricVariants,
};

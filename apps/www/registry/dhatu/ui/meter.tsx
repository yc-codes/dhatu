import { Meter as Primitive } from '@base-ui/react/meter';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// The same model as Progress. Both axes are set on the root and reach the track and the indicator
// through local variables: `intent` sets the bar colour (--meter) and `size` its thickness (--meter-height).
const meterVariants = cva(['grid w-full grid-cols-[1fr_auto] gap-2', typeScale.label], {
  variants: {
    intent: {
      primary: '[--meter:var(--primary)]',
      neutral: '[--meter:var(--foreground)]',
      destructive: '[--meter:var(--destructive)]',
      success: '[--meter:var(--success)]',
      warning: '[--meter:var(--warning)]',
    },
    size: {
      sm: '[--meter-height:--spacing(1)]',
      md: '[--meter-height:--spacing(2)]',
      lg: '[--meter-height:--spacing(3)]',
    },
  },
  defaultVariants: {
    intent: 'primary',
    size: 'md',
  },
});

type MeterProps = Primitive.Root.Props & VariantProps<typeof meterVariants>;

function Meter({ className, intent, size, ...props }: MeterProps) {
  return <Primitive.Root data-slot="meter" {...props} className={cn(meterVariants({ intent, size }), className)} />;
}

type MeterLabelProps = Primitive.Label.Props;

function MeterLabel({ className, ...props }: MeterLabelProps) {
  return <Primitive.Label data-slot="meter-label" {...props} className={cn('font-medium', className)} />;
}

type MeterValueProps = Primitive.Value.Props;

function MeterValue({ className, ...props }: MeterValueProps) {
  return (
    <Primitive.Value
      data-slot="meter-value"
      {...props}
      className={cn('text-muted-foreground tabular-nums', className)}
    />
  );
}

type MeterTrackProps = Primitive.Track.Props;

function MeterTrack({ className, ...props }: MeterTrackProps) {
  return (
    <Primitive.Track
      data-slot="meter-track"
      {...props}
      className={cn('col-span-full h-(--meter-height) overflow-hidden rounded-full bg-muted', className)}
    />
  );
}

type MeterIndicatorProps = Primitive.Indicator.Props;

function MeterIndicator({ className, ...props }: MeterIndicatorProps) {
  return (
    <Primitive.Indicator
      data-slot="meter-indicator"
      {...props}
      className={cn(
        'h-full rounded-full bg-(--meter) transition-[width] duration-(--dhatu-duration) motion-reduce:transition-none',
        className,
      )}
    />
  );
}

export {
  Meter,
  MeterIndicator,
  type MeterIndicatorProps,
  MeterLabel,
  type MeterLabelProps,
  type MeterProps,
  MeterTrack,
  type MeterTrackProps,
  MeterValue,
  type MeterValueProps,
  meterVariants,
};

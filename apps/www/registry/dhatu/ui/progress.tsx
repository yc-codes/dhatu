import { Progress as Primitive } from '@base-ui/react/progress';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Both axes are set on the root and reach the track and the indicator through local variables:
// `intent` sets the bar colour (--progress) and `size` sets its thickness (--progress-height).
const progressVariants = cva(['grid w-full grid-cols-[1fr_auto] gap-2', typeScale.label], {
  variants: {
    intent: {
      primary: '[--progress:var(--primary)]',
      neutral: '[--progress:var(--foreground)]',
      destructive: '[--progress:var(--destructive)]',
      success: '[--progress:var(--success)]',
      warning: '[--progress:var(--warning)]',
    },
    size: {
      sm: '[--progress-height:--spacing(1)]',
      md: '[--progress-height:--spacing(2)]',
      lg: '[--progress-height:--spacing(3)]',
    },
  },
  defaultVariants: {
    intent: 'primary',
    size: 'md',
  },
});

type ProgressProps = Primitive.Root.Props & VariantProps<typeof progressVariants>;

function Progress({ className, intent, size, ...props }: ProgressProps) {
  return (
    <Primitive.Root data-slot="progress" {...props} className={cn(progressVariants({ intent, size }), className)} />
  );
}

type ProgressLabelProps = Primitive.Label.Props;

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return <Primitive.Label data-slot="progress-label" {...props} className={cn('font-medium', className)} />;
}

type ProgressValueProps = Primitive.Value.Props;

function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <Primitive.Value
      data-slot="progress-value"
      {...props}
      className={cn('text-muted-foreground tabular-nums', className)}
    />
  );
}

type ProgressTrackProps = Primitive.Track.Props;

function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  return (
    <Primitive.Track
      data-slot="progress-track"
      {...props}
      className={cn('col-span-full h-(--progress-height) overflow-hidden rounded-full bg-muted', className)}
    />
  );
}

type ProgressIndicatorProps = Primitive.Indicator.Props;

function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <Primitive.Indicator
      data-slot="progress-indicator"
      {...props}
      className={cn(
        'h-full rounded-full bg-(--progress) transition-[width] duration-(--dhatu-duration) motion-reduce:transition-none',
        className,
      )}
    />
  );
}

export {
  Progress,
  ProgressIndicator,
  type ProgressIndicatorProps,
  ProgressLabel,
  type ProgressLabelProps,
  type ProgressProps,
  ProgressTrack,
  type ProgressTrackProps,
  ProgressValue,
  type ProgressValueProps,
  progressVariants,
};

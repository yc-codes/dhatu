import { Progress as Primitive } from '@base-ui/react/progress';
import { cn } from '@/lib/utils';

function Progress({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="progress"
      {...props}
      className={cn('grid w-full grid-cols-[1fr_auto] gap-2 text-sm', className)}
    />
  );
}

function ProgressLabel({ className, ...props }: Primitive.Label.Props) {
  return <Primitive.Label data-slot="progress-label" {...props} className={cn('font-medium', className)} />;
}

function ProgressValue({ className, ...props }: Primitive.Value.Props) {
  return (
    <Primitive.Value
      data-slot="progress-value"
      {...props}
      className={cn('tabular-nums text-muted-foreground', className)}
    />
  );
}

function ProgressTrack({ className, ...props }: Primitive.Track.Props) {
  return (
    <Primitive.Track
      data-slot="progress-track"
      {...props}
      className={cn('col-span-full h-2 overflow-hidden rounded-full bg-muted', className)}
    />
  );
}

function ProgressIndicator({ className, ...props }: Primitive.Indicator.Props) {
  return (
    <Primitive.Indicator
      data-slot="progress-indicator"
      {...props}
      className={cn(
        'h-full rounded-full bg-primary transition-[width] duration-150 motion-reduce:transition-none',
        className,
      )}
    />
  );
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };

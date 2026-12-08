import { Slider as Primitive } from '@base-ui/react/slider';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Both axes are set on the root and reach the track, the fill and the thumbs through local
// variables: `intent` sets the fill colour (--slider) and `size` sets the track thickness
// (--slider-track) and the thumb diameter (--slider-thumb). Every layout class is scoped to an
// orientation, so the horizontal and vertical rules never meet on one element.
const sliderVariants = cva(
  [
    'gap-2 data-disabled:opacity-50',
    typeScale.label,
    'data-[orientation=horizontal]:grid data-[orientation=horizontal]:w-full data-[orientation=horizontal]:grid-cols-[1fr_auto]',
    'data-[orientation=vertical]:inline-flex data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-center',
  ],
  {
    variants: {
      intent: {
        primary: '[--slider:var(--primary)]',
        neutral: '[--slider:var(--foreground)]',
        destructive: '[--slider:var(--destructive)]',
        success: '[--slider:var(--success)]',
        warning: '[--slider:var(--warning)]',
      },
      size: {
        sm: '[--slider-thumb:--spacing(4)] [--slider-track:--spacing(1)]',
        md: '[--slider-thumb:--spacing(5)] [--slider-track:--spacing(1.5)]',
        lg: '[--slider-thumb:--spacing(6)] [--slider-track:--spacing(2)]',
      },
    },
    defaultVariants: {
      intent: 'primary',
      size: 'md',
    },
  },
);

type SliderProps<Value extends number | readonly number[] = number | readonly number[]> = Primitive.Root.Props<Value> &
  VariantProps<typeof sliderVariants>;

function Slider<Value extends number | readonly number[]>({ className, intent, size, ...props }: SliderProps<Value>) {
  return <Primitive.Root data-slot="slider" {...props} className={cn(sliderVariants({ intent, size }), className)} />;
}

type SliderLabelProps = Primitive.Label.Props;

function SliderLabel({ className, ...props }: SliderLabelProps) {
  return <Primitive.Label data-slot="slider-label" {...props} className={cn('font-medium', className)} />;
}

type SliderValueProps = Primitive.Value.Props;

function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <Primitive.Value
      data-slot="slider-value"
      {...props}
      className={cn('text-muted-foreground tabular-nums', className)}
    />
  );
}

type SliderControlProps = Primitive.Control.Props;

// The control is as thick as a thumb, so a thumb never hangs outside the row it sits in. A vertical
// control is at least 8rem long and grows to fill a Slider that has a height.
function SliderControl({ className, ...props }: SliderControlProps) {
  return (
    <Primitive.Control
      data-slot="slider-control"
      {...props}
      className={cn(
        'flex touch-none select-none data-disabled:cursor-not-allowed',
        'data-[orientation=horizontal]:col-span-full data-[orientation=horizontal]:h-(--slider-thumb) data-[orientation=horizontal]:items-center',
        'data-[orientation=vertical]:min-h-32 data-[orientation=vertical]:w-(--slider-thumb) data-[orientation=vertical]:flex-1 data-[orientation=vertical]:justify-center',
        className,
      )}
    />
  );
}

type SliderTrackProps = Primitive.Track.Props;

function SliderTrack({ className, ...props }: SliderTrackProps) {
  return (
    <Primitive.Track
      data-slot="slider-track"
      {...props}
      className={cn(
        'rounded-full bg-muted',
        'data-[orientation=horizontal]:h-(--slider-track) data-[orientation=horizontal]:w-full',
        'data-[orientation=vertical]:w-(--slider-track)',
        className,
      )}
    />
  );
}

type SliderIndicatorProps = Primitive.Indicator.Props;

// Base UI sets the indicator's position and length inline and makes its thickness inherit from the track.
function SliderIndicator({ className, ...props }: SliderIndicatorProps) {
  return (
    <Primitive.Indicator
      data-slot="slider-indicator"
      {...props}
      className={cn('rounded-full bg-(--slider)', className)}
    />
  );
}

type SliderThumbProps = Primitive.Thumb.Props;

// Focus lands on the range input inside the thumb, so the ring is drawn with `has-[:focus-visible]`.
function SliderThumb({ className, ...props }: SliderThumbProps) {
  return (
    <Primitive.Thumb
      data-slot="slider-thumb"
      {...props}
      className={cn(
        'size-(--slider-thumb) rounded-full border-2 border-(--slider) bg-background shadow-sm',
        'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
        className,
      )}
    />
  );
}

export {
  Slider,
  SliderControl,
  type SliderControlProps,
  SliderIndicator,
  type SliderIndicatorProps,
  SliderLabel,
  type SliderLabelProps,
  type SliderProps,
  SliderThumb,
  type SliderThumbProps,
  SliderTrack,
  type SliderTrackProps,
  SliderValue,
  type SliderValueProps,
  sliderVariants,
};

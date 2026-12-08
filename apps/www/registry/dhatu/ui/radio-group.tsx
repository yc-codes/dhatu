import { Radio as Primitive } from '@base-ui/react/radio';
import { RadioGroup as Group } from '@base-ui/react/radio-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// `orientation` only lays the options out. Base UI moves between radios with every arrow key either way.
const radioGroupVariants = cva('flex', {
  variants: {
    orientation: {
      vertical: 'flex-col gap-2',
      horizontal: 'flex-row flex-wrap gap-x-4 gap-y-2',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

type RadioGroupProps<Value> = Group.Props<Value> & VariantProps<typeof radioGroupVariants>;

function RadioGroup<Value>({ className, orientation, ...props }: RadioGroupProps<Value>) {
  return (
    <Group
      data-slot="radio-group"
      data-orientation={orientation ?? 'vertical'}
      {...props}
      className={cn(radioGroupVariants({ orientation }), className)}
    />
  );
}

// `size` sets the circle and, through --radio-dot, the dot inside it.
const radioVariants = cva(
  [
    'inline-grid shrink-0 place-items-center rounded-full border border-input',
    'transition-[background-color,border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'data-checked:border-primary data-checked:bg-primary',
    'data-invalid:border-destructive aria-invalid:border-destructive',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'size-4 [--radio-dot:--spacing(1.5)]',
        md: 'size-5 [--radio-dot:--spacing(2)]',
        lg: 'size-6 [--radio-dot:--spacing(2.5)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type RadioProps = Omit<Primitive.Root.Props, 'children'> & VariantProps<typeof radioVariants>;

function Radio({ className, size, ...props }: RadioProps) {
  return (
    <Primitive.Root data-slot="radio" {...props} className={cn(radioVariants({ size }), className)}>
      <Primitive.Indicator
        data-slot="radio-indicator"
        className="size-(--radio-dot) rounded-full bg-primary-foreground"
      />
    </Primitive.Root>
  );
}

export { Radio, RadioGroup, type RadioGroupProps, type RadioProps, radioGroupVariants, radioVariants };

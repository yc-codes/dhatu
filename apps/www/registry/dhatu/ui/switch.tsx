import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Every track is two thumbs wide plus its padding, so the thumb travels exactly its own width.
// --switch-thumb is therefore both the thumb's size and the distance it moves when checked.
const switchVariants = cva(
  [
    'inline-flex shrink-0 items-center rounded-full bg-input p-0.5',
    'transition-[background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'data-checked:bg-primary',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'h-4 w-7 [--switch-thumb:--spacing(3)]',
        md: 'h-5 w-9 [--switch-thumb:--spacing(4)]',
        lg: 'h-6 w-11 [--switch-thumb:--spacing(5)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type SwitchProps = Omit<SwitchPrimitive.Root.Props, 'children'> & VariantProps<typeof switchVariants>;

// The thumb changes colour with the track, so it stays visible in both states and both themes
// without a `dark:` override: muted-foreground on input when off, primary-foreground on primary when on.
function Switch({ className, size, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root data-slot="switch" {...props} className={cn(switchVariants({ size }), className)}>
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'size-(--switch-thumb) rounded-full bg-muted-foreground',
          'transition-[translate,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
          'data-checked:translate-x-(--switch-thumb) rtl:data-checked:-translate-x-(--switch-thumb) data-checked:bg-primary-foreground',
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch, type SwitchProps, switchVariants };

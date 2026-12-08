import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Group } from '@base-ui/react/toggle-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// `size` sets three variables on the group and every item reads them, so the items never take a size
// of their own. `variant` paints the container only; the items look the same in both.
const toggleGroupVariants = cva('inline-flex flex-wrap gap-1 data-[orientation=vertical]:flex-col', {
  variants: {
    variant: {
      outline: 'rounded-lg border border-border p-1',
      ghost: '',
    },
    size: {
      sm: '[--toggle-h:--spacing(8)] [--toggle-px:--spacing(2.5)] [--toggle-text:var(--dhatu-label)]',
      md: '[--toggle-h:--spacing(9)] [--toggle-px:--spacing(3)] [--toggle-text:var(--dhatu-label)]',
      lg: '[--toggle-h:--spacing(11)] [--toggle-px:--spacing(4)] [--toggle-text:var(--dhatu-body)]',
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type ToggleGroupProps<Value extends string> = Group.Props<Value> & VariantProps<typeof toggleGroupVariants>;

function ToggleGroup<Value extends string>({ className, variant, size, ...props }: ToggleGroupProps<Value>) {
  return (
    <Group data-slot="toggle-group" {...props} className={cn(toggleGroupVariants({ variant, size }), className)} />
  );
}

type ToggleItemProps = Toggle.Props;

// The fallbacks are the `md` values, for an item used outside a ToggleGroup.
function ToggleItem({ className, ...props }: ToggleItemProps) {
  return (
    <Toggle
      data-slot="toggle-item"
      {...props}
      className={cn(
        'inline-flex min-h-(--toggle-h,--spacing(9)) shrink-0 items-center justify-center gap-1.5 rounded-md px-(--toggle-px,--spacing(3))',
        'text-(length:--toggle-text,var(--dhatu-label)) whitespace-nowrap select-none',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-pressed:not-data-disabled:bg-muted data-pressed:bg-primary data-pressed:text-primary-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

export { ToggleGroup, type ToggleGroupProps, ToggleItem, type ToggleItemProps, toggleGroupVariants };

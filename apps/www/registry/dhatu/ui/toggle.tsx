import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// The hover and pressed looks are ToggleItem's, so a lone Toggle and one in a ToggleGroup match.
// `variant` only decides whether the border shows at rest; `size` uses the form control heights.
const toggleVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border whitespace-nowrap select-none',
    'transition-[color,background-color,border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'hover:not-data-pressed:not-data-disabled:bg-muted data-pressed:bg-primary data-pressed:text-primary-foreground',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        ghost: 'border-transparent',
        outline: 'border-border data-pressed:border-transparent',
      },
      size: {
        sm: ['h-8 px-2.5', typeScale.label],
        md: ['h-9 px-3', typeScale.label],
        lg: ['h-11 px-4', typeScale.body],
      },
    },
    defaultVariants: {
      variant: 'ghost',
      size: 'md',
    },
  },
);

type ToggleProps = TogglePrimitive.Props & VariantProps<typeof toggleVariants>;

function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return <TogglePrimitive data-slot="toggle" {...props} className={cn(toggleVariants({ variant, size }), className)} />;
}

export { Toggle, type ToggleProps, toggleVariants };

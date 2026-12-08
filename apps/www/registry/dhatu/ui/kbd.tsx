import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `min-w` equals the height, so a single character sits in a square key.
const kbdVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-1 rounded-sm border border-border bg-muted',
    'font-mono font-medium whitespace-nowrap text-muted-foreground select-none',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      size: {
        sm: ['h-5 min-w-5 px-1', typeScale.caption],
        md: ['h-6 min-w-6 px-1.5', typeScale.label],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type KbdProps = ComponentProps<'kbd'> & VariantProps<typeof kbdVariants>;

function Kbd({ className, size, ...props }: KbdProps) {
  return <kbd data-slot="kbd" {...props} className={cn(kbdVariants({ size }), className)} />;
}

type KbdGroupProps = ComponentProps<'kbd'>;

// In HTML a `<kbd>` that contains other `<kbd>` elements stands for one combination of keys. Text
// between the keys, such as "+" or "then", takes the group's style.
function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <kbd
      data-slot="kbd-group"
      {...props}
      className={cn(typeScale.caption, 'inline-flex items-center gap-1 font-sans text-muted-foreground', className)}
    />
  );
}

export { Kbd, KbdGroup, type KbdGroupProps, type KbdProps, kbdVariants };

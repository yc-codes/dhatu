import { Button as Primitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Same colour model as Badge: `intent` sets --chip, --chip-fg and --chip-ink, and `variant` decides
// which of them are painted. `size` also sets --chip-remove, the diameter of the remove button.
const chipVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center gap-1 rounded-full border whitespace-nowrap text-(--chip-text)',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  ],
  {
    variants: {
      variant: {
        outline: '[--chip-text:var(--chip-ink)] border-(--chip)/30',
        soft: '[--chip-text:var(--chip-ink)] border-transparent bg-(--chip)/10',
        solid: '[--chip-text:var(--chip-fg)] border-transparent bg-(--chip)',
      },
      intent: {
        neutral: '[--chip:var(--foreground)] [--chip-fg:var(--background)] [--chip-ink:var(--foreground)]',
        primary: '[--chip:var(--primary)] [--chip-fg:var(--primary-foreground)] [--chip-ink:var(--primary)]',
        destructive:
          '[--chip:var(--destructive)] [--chip-fg:var(--destructive-foreground)] [--chip-ink:var(--destructive)]',
        success: '[--chip:var(--success)] [--chip-fg:var(--success-foreground)] [--chip-ink:var(--success)]',
        warning:
          '[--chip:var(--warning)] [--chip-fg:var(--warning-foreground)] [--chip-ink:color-mix(in_oklab,var(--warning)_50%,var(--foreground))]',
      },
      size: {
        sm: ['h-6 px-2 [--chip-remove:--spacing(4)]', typeScale.caption],
        md: ['h-7 px-2.5 [--chip-remove:--spacing(5)]', typeScale.label],
      },
    },
    defaultVariants: {
      variant: 'outline',
      intent: 'neutral',
      size: 'md',
    },
  },
);

type ChipProps = ComponentProps<'span'> & VariantProps<typeof chipVariants>;

function Chip({ className, variant, intent, size, ...props }: ChipProps) {
  return <span data-slot="chip" {...props} className={cn(chipVariants({ variant, intent, size }), className)} />;
}

type ChipRemoveProps = Primitive.Props & { 'aria-label': string };

function ChipRemove({ className, ...props }: ChipRemoveProps) {
  return (
    <Primitive
      data-slot="chip-remove"
      {...props}
      className={cn(
        // Everything is drawn in the chip's own text colour, so the button stays legible on every
        // fill. That includes the focus ring: `outline-ring` would vanish on a solid primary chip.
        'relative -me-1 inline-grid size-(--chip-remove) shrink-0 place-items-center rounded-full',
        'transition-[background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'after:absolute after:-inset-1 hover:not-data-disabled:bg-current/15',
        'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-current',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    />
  );
}

export { Chip, type ChipProps, ChipRemove, type ChipRemoveProps, chipVariants };

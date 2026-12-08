import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Same two-axis model as Button. `intent` sets three local colours: the fill (--badge), the text
// that sits on the fill (--badge-fg) and the text used on a tint or on the page (--badge-ink).
// `variant` decides which of them are painted. Warning is too light to read as text, so its ink is
// mixed with the foreground colour to reach AA contrast in light and dark.
const badgeVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-full border px-2 py-0.5',
    typeScale.caption,
    'font-medium tabular-nums whitespace-nowrap text-(--badge-text)',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        solid: '[--badge-text:var(--badge-fg)] border-transparent bg-(--badge)',
        soft: '[--badge-text:var(--badge-ink)] border-transparent bg-(--badge)/10',
        outline: '[--badge-text:var(--badge-ink)] border-(--badge)/30',
      },
      intent: {
        neutral: '[--badge:var(--foreground)] [--badge-fg:var(--background)] [--badge-ink:var(--foreground)]',
        primary: '[--badge:var(--primary)] [--badge-fg:var(--primary-foreground)] [--badge-ink:var(--primary)]',
        destructive:
          '[--badge:var(--destructive)] [--badge-fg:var(--destructive-foreground)] [--badge-ink:var(--destructive)]',
        success: '[--badge:var(--success)] [--badge-fg:var(--success-foreground)] [--badge-ink:var(--success)]',
        warning:
          '[--badge:var(--warning)] [--badge-fg:var(--warning-foreground)] [--badge-ink:color-mix(in_oklab,var(--warning)_50%,var(--foreground))]',
      },
    },
    defaultVariants: {
      variant: 'soft',
      intent: 'neutral',
    },
  },
);

type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, intent, ...props }: BadgeProps) {
  return <span data-slot="badge" {...props} className={cn(badgeVariants({ variant, intent }), className)} />;
}

export { Badge, type BadgeProps, badgeVariants };

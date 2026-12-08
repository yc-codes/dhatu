import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Same two-axis model as Badge. `intent` sets the fill (--alert), the text on the fill (--alert-fg)
// and the text on a tint or on the page (--alert-ink). `variant` decides which are painted and sets
// the two text colours the parts read, --alert-title and --alert-desc: `text-muted-foreground` is
// right for a description on a tint but is not legible on a solid fill.
const alertVariants = cva(
  [
    'grid gap-x-3 gap-y-1 rounded-lg border p-4 text-(--alert-title)',
    // An svg passed as a direct child becomes a leading icon in its own column, in the title colour.
    'has-[>svg]:grid-cols-[auto_minmax(0,1fr)] [&>svg~*]:col-start-2',
    "[&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:translate-y-0.5 [&>svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        // 8%, not Badge's 10%: muted description text falls below AA on a 10% neutral tint.
        soft: '[--alert-title:var(--alert-ink)] [--alert-desc:var(--muted-foreground)] border-(--alert)/20 bg-(--alert)/8',
        outline: '[--alert-title:var(--alert-ink)] [--alert-desc:var(--muted-foreground)] border-(--alert)/30',
        solid: '[--alert-title:var(--alert-fg)] [--alert-desc:var(--alert-fg)] border-transparent bg-(--alert)',
      },
      intent: {
        neutral: '[--alert:var(--foreground)] [--alert-fg:var(--background)] [--alert-ink:var(--foreground)]',
        primary: '[--alert:var(--primary)] [--alert-fg:var(--primary-foreground)] [--alert-ink:var(--primary)]',
        destructive:
          '[--alert:var(--destructive)] [--alert-fg:var(--destructive-foreground)] [--alert-ink:var(--destructive)]',
        success: '[--alert:var(--success)] [--alert-fg:var(--success-foreground)] [--alert-ink:var(--success)]',
        warning:
          '[--alert:var(--warning)] [--alert-fg:var(--warning-foreground)] [--alert-ink:color-mix(in_oklab,var(--warning)_50%,var(--foreground))]',
      },
    },
    defaultVariants: {
      variant: 'soft',
      intent: 'neutral',
    },
  },
);

type AlertProps = ComponentProps<'div'> & VariantProps<typeof alertVariants>;

function Alert({ className, variant, intent, ...props }: AlertProps) {
  return <div data-slot="alert" {...props} className={cn(alertVariants({ variant, intent }), className)} />;
}

type AlertTitleProps = ComponentProps<'div'>;

function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <div data-slot="alert-title" {...props} className={cn(typeScale.label, 'font-semibold', className)} />;
}

type AlertDescriptionProps = ComponentProps<'div'>;

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      {...props}
      className={cn(typeScale.bodySmall, 'text-(--alert-desc)', className)}
    />
  );
}

type AlertActionsProps = ComponentProps<'div'>;

function AlertActions({ className, ...props }: AlertActionsProps) {
  return (
    <div data-slot="alert-actions" {...props} className={cn('mt-2 flex flex-wrap items-center gap-2', className)} />
  );
}

export {
  Alert,
  AlertActions,
  type AlertActionsProps,
  AlertDescription,
  type AlertDescriptionProps,
  type AlertProps,
  AlertTitle,
  type AlertTitleProps,
  alertVariants,
};

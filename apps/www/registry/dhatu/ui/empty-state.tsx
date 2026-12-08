import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the padding here and, through local variables, the title size and the icon tile.
// The border is always present so the three variants have the same outer dimensions.
const emptyStateVariants = cva('grid justify-items-center rounded-lg border text-center', {
  variants: {
    variant: {
      outline: '[--empty-state-tile:var(--muted)] border-dashed border-border',
      soft: '[--empty-state-tile:var(--background)] border-transparent bg-muted',
      ghost: '[--empty-state-tile:var(--muted)] border-transparent',
    },
    size: {
      sm: '[--empty-state-icon:--spacing(8)] [--empty-state-title:var(--dhatu-label)] gap-1.5 p-4',
      md: '[--empty-state-icon:--spacing(10)] [--empty-state-title:var(--dhatu-body)] gap-2 p-6',
      lg: '[--empty-state-icon:--spacing(12)] [--empty-state-title:var(--text-lg)] gap-3 p-10',
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type EmptyStateProps = ComponentProps<'div'> & VariantProps<typeof emptyStateVariants>;

function EmptyState({ className, variant, size, ...props }: EmptyStateProps) {
  return <div data-slot="empty-state" {...props} className={cn(emptyStateVariants({ variant, size }), className)} />;
}

type EmptyStateIconProps = ComponentProps<'div'>;

function EmptyStateIcon({ className, ...props }: EmptyStateIconProps) {
  return (
    <div
      data-slot="empty-state-icon"
      {...props}
      className={cn(
        'grid size-(--empty-state-icon) place-items-center rounded-lg bg-(--empty-state-tile) text-muted-foreground',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-1/2",
        className,
      )}
    />
  );
}

type EmptyStateTitleProps = ComponentProps<'div'>;

function EmptyStateTitle({ className, ...props }: EmptyStateTitleProps) {
  return (
    <div
      data-slot="empty-state-title"
      {...props}
      className={cn('text-(length:--empty-state-title) font-medium', className)}
    />
  );
}

type EmptyStateDescriptionProps = ComponentProps<'div'>;

function EmptyStateDescription({ className, ...props }: EmptyStateDescriptionProps) {
  return (
    <div
      data-slot="empty-state-description"
      {...props}
      className={cn(typeScale.bodySmall, 'max-w-prose text-muted-foreground', className)}
    />
  );
}

type EmptyStateActionsProps = ComponentProps<'div'>;

function EmptyStateActions({ className, ...props }: EmptyStateActionsProps) {
  return (
    <div
      data-slot="empty-state-actions"
      {...props}
      className={cn('mt-2 flex flex-wrap items-center justify-center gap-2', className)}
    />
  );
}

export {
  EmptyState,
  EmptyStateActions,
  type EmptyStateActionsProps,
  EmptyStateDescription,
  type EmptyStateDescriptionProps,
  EmptyStateIcon,
  type EmptyStateIconProps,
  type EmptyStateProps,
  EmptyStateTitle,
  type EmptyStateTitleProps,
  emptyStateVariants,
};

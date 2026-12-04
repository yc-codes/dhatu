import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function EmptyState({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-state"
      {...props}
      className={cn('grid justify-items-center gap-2 rounded-lg border border-dashed p-6 text-center', className)}
    />
  );
}

function EmptyStateTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-state-title" {...props} className={cn('font-medium', className)} />;
}

function EmptyStateDescription({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-state-description"
      {...props}
      className={cn('max-w-prose text-sm text-muted-foreground', className)}
    />
  );
}

export { EmptyState, EmptyStateDescription, EmptyStateTitle };

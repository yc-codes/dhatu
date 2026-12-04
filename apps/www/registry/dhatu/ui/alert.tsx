import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Alert({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert"
      {...props}
      className={cn('grid gap-1 rounded-lg border border-border bg-muted p-4 text-foreground', className)}
    />
  );
}

function AlertTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="alert-title" {...props} className={cn('text-sm font-semibold', className)} />;
}

function AlertDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="alert-description" {...props} className={cn('text-sm text-muted-foreground', className)} />;
}

export { Alert, AlertDescription, AlertTitle };

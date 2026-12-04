import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      {...props}
      className={cn('w-full rounded-xl border bg-card text-card-foreground shadow-xs', className)}
    />
  );
}

function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-header" {...props} className={cn('grid gap-1 px-5 pt-5', className)} />;
}

function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" {...props} className={cn('p-5', className)} />;
}

function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      {...props}
      className={cn('flex flex-wrap items-center gap-2 border-t px-5 py-3', className)}
    />
  );
}

export { Card, CardContent, CardFooter, CardHeader };

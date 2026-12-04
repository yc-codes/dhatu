import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Pagination({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      {...props}
      className={cn('flex flex-wrap items-center gap-1', className)}
    />
  );
}

function PaginationLink({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      data-slot="pagination-link"
      {...props}
      className={cn(
        'inline-flex min-h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm hover:bg-muted aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { Pagination, PaginationLink };

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Breadcrumb({ className, ...props }: ComponentProps<'nav'>) {
  return <nav data-slot="breadcrumb" aria-label="Breadcrumb" {...props} className={cn('text-sm', className)} />;
}

function BreadcrumbList({ className, ...props }: ComponentProps<'ol'>) {
  return <ol data-slot="breadcrumb-list" {...props} className={cn('flex flex-wrap items-center gap-2', className)} />;
}

function BreadcrumbItem({ className, ...props }: ComponentProps<'li'>) {
  return <li data-slot="breadcrumb-item" {...props} className={cn('inline-flex items-center gap-2', className)} />;
}

function BreadcrumbLink({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      data-slot="breadcrumb-link"
      {...props}
      className={cn(
        'rounded-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function BreadcrumbCurrent({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span data-slot="breadcrumb-current" aria-current="page" {...props} className={cn('font-medium', className)} />
  );
}

export { Breadcrumb, BreadcrumbCurrent, BreadcrumbItem, BreadcrumbLink, BreadcrumbList };

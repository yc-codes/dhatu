import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="skeleton" aria-hidden="true" {...props} className={cn('rounded-md bg-muted', className)} />;
}

export { Skeleton };

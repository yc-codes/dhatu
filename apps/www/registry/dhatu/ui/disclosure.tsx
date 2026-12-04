import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Disclosure({ className, ...props }: ComponentProps<'details'>) {
  return <details data-slot="disclosure" {...props} className={cn('w-full rounded-md border p-3', className)} />;
}

function DisclosureSummary({ className, ...props }: ComponentProps<'summary'>) {
  return (
    <summary
      data-slot="disclosure-summary"
      {...props}
      className={cn(
        'cursor-pointer rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function DisclosureContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div data-slot="disclosure-content" {...props} className={cn('pt-3 text-sm text-muted-foreground', className)} />
  );
}

export { Disclosure, DisclosureContent, DisclosureSummary };

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function FilePicker({ className, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <input
      data-slot="file-picker"
      {...props}
      type="file"
      className={cn(
        'block w-full rounded-md border border-input bg-background text-sm text-foreground file:me-3 file:border-0 file:border-e file:bg-muted file:px-3 file:py-2 file:font-medium file:text-foreground disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { FilePicker };

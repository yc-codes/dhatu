import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function ColorPicker({ className, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <input
      data-slot="color-picker"
      {...props}
      type="color"
      className={cn(
        'h-9 w-14 cursor-pointer rounded-md border border-input bg-background p-1 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { ColorPicker };

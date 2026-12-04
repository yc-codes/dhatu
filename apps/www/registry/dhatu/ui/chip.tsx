import { Button as Primitive } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Chip({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="chip"
      {...props}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border ps-2.5 pe-2 py-0.5 text-sm text-foreground',
        className,
      )}
    />
  );
}
function ChipRemove({ className, ...props }: Primitive.Props & { 'aria-label': string }) {
  return (
    <Primitive
      data-slot="chip-remove"
      {...props}
      className={cn(
        'inline-grid size-6 place-items-center rounded-full hover:bg-muted data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { Chip, ChipRemove };

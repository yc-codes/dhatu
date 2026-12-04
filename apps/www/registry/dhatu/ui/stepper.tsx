import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Stepper({ className, ...props }: ComponentProps<'ol'>) {
  return <ol data-slot="stepper" {...props} className={cn('flex flex-wrap gap-x-5 gap-y-2', className)} />;
}

function StepperItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      data-slot="stepper-item"
      {...props}
      className={cn(
        'list-inside list-decimal text-sm text-muted-foreground aria-[current=step]:font-semibold aria-[current=step]:text-foreground',
        className,
      )}
    />
  );
}

export { Stepper, StepperItem };

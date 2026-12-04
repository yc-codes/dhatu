'use client';
import { useId } from 'react';
import { DayPicker, type DayPickerProps } from 'react-day-picker';
import { cn } from '@/lib/utils';

const navButton =
  'grid size-9 place-items-center rounded-md hover:bg-muted disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
function Calendar({ className, classNames, ...props }: DayPickerProps) {
  const id = useId();
  return (
    <DayPicker
      data-slot="calendar"
      id={id}
      {...props}
      className={cn('relative w-fit max-w-full rounded-lg border bg-card p-3 text-card-foreground', className)}
      classNames={{
        months: 'relative flex flex-wrap gap-5',
        month_caption: 'flex h-9 items-center ps-1 pe-20 text-sm font-semibold',
        nav: 'absolute end-0 top-0 flex items-center gap-1',
        button_previous: navButton,
        button_next: navButton,
        chevron: 'size-4 fill-current',
        month_grid: 'w-full border-collapse',
        weekday: 'h-8 text-xs font-normal text-muted-foreground',
        day: 'p-0 text-center',
        day_button:
          'grid size-9 place-items-center rounded-md text-sm tabular-nums hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        selected: '[&>button]:bg-primary [&>button]:text-primary-foreground',
        today: 'font-bold underline underline-offset-4',
        disabled: 'opacity-50',
        outside: 'text-muted-foreground',
        ...classNames,
      }}
    />
  );
}

export { Calendar };

'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import { useId } from 'react';
import { DayPicker, type DayPickerProps } from 'react-day-picker';
import { cn } from '@/lib/utils';

// `size` sets one variable, --calendar-cell. Every day cell, both nav buttons and the caption row
// read it, so the grid scales as a whole. `variant` paints the surface around the grid.
const calendarVariants = cva('relative w-fit max-w-full', {
  variants: {
    variant: {
      outline: 'rounded-lg border border-border bg-card p-3 text-card-foreground',
      ghost: '',
    },
    size: {
      sm: '[--calendar-cell:--spacing(8)]',
      md: '[--calendar-cell:--spacing(9)]',
      lg: '[--calendar-cell:--spacing(11)]',
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

const navButton =
  'grid size-(--calendar-cell) place-items-center rounded-md hover:bg-muted disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

type CalendarProps = DayPickerProps & VariantProps<typeof calendarVariants>;

function Calendar({ className, classNames, variant, size, ...props }: CalendarProps) {
  const id = useId();
  return (
    <DayPicker
      data-slot="calendar"
      id={id}
      {...props}
      className={cn(calendarVariants({ variant, size }), className)}
      classNames={{
        months: 'relative flex flex-wrap gap-5',
        // The end padding keeps the caption clear of the two nav buttons that sit over it.
        month_caption:
          'flex h-(--calendar-cell) items-center ps-1 pe-[calc(var(--calendar-cell)*2+--spacing(2))] text-sm font-semibold',
        nav: 'absolute end-0 top-0 flex items-center gap-1',
        button_previous: navButton,
        button_next: navButton,
        chevron: 'size-4 fill-current',
        month_grid: 'w-full border-collapse',
        weekday: 'h-8 text-xs font-normal text-muted-foreground',
        day: 'p-0 text-center',
        day_button:
          'grid size-(--calendar-cell) place-items-center rounded-md text-sm tabular-nums hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        selected: '[&>button]:bg-primary [&>button]:text-primary-foreground',
        today: 'font-bold underline underline-offset-4',
        disabled: 'opacity-50',
        outside: 'text-muted-foreground',
        ...classNames,
      }}
    />
  );
}

export { Calendar, type CalendarProps, calendarVariants };

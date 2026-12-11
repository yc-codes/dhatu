'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import { useId } from 'react';
import { type ClassNames, DayPicker, type DayPickerProps, defaultDateLib } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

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
  'grid size-(--calendar-cell) place-items-center rounded-md hover:not-disabled:bg-muted disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

type CalendarProps = DayPickerProps & VariantProps<typeof calendarVariants>;

// Short month names keep the two dropdowns beside the nav buttons at every size and in every locale.
const formatMonthDropdown: NonNullable<DayPickerProps['formatters']>['formatMonthDropdown'] = (
  month,
  dateLib = defaultDateLib,
) => dateLib.format(month, 'LLL');

function Calendar({ className, classNames, formatters, variant, size, ...props }: CalendarProps) {
  const id = useId();
  const defaults: Partial<ClassNames> = {
    months: 'relative flex flex-wrap gap-5',
    // The end padding keeps the caption clear of the two nav buttons that sit over it.
    month_caption: cn(
      typeScale.label,
      'flex h-(--calendar-cell) items-center ps-1 pe-[calc(var(--calendar-cell)*2+--spacing(2))] font-semibold',
    ),
    // `captionLayout="dropdown"`: each native select lies invisible over its label. The label shows the
    // value in the calendar's own type; the browser supplies the list, the keyboard and the semantics.
    dropdowns: '-ms-1 flex items-center gap-1',
    dropdown_root:
      'relative flex h-8 items-center rounded-md ps-2 pe-1 hover:not-data-[disabled=true]:bg-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring data-[disabled=true]:opacity-50',
    dropdown: 'absolute inset-0 w-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed',
    caption_label: 'flex items-center gap-1',
    nav: 'absolute end-0 top-0 flex items-center gap-1',
    button_previous: navButton,
    button_next: navButton,
    chevron: 'size-4 fill-current',
    month_grid: 'w-full border-collapse',
    weekday: cn(typeScale.caption, 'h-8 font-normal text-muted-foreground'),
    day: 'p-0 text-center',
    day_button: cn(
      typeScale.label,
      'grid size-(--calendar-cell) place-items-center rounded-md tabular-nums hover:not-disabled:bg-accent hover:not-disabled:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    ),
    selected: '[&:not(.range-middle)>button]:bg-primary [&:not(.range-middle)>button]:text-primary-foreground',
    range_start: 'rounded-s-md bg-accent [&>button]:rounded-s-md',
    range_middle: 'range-middle bg-accent text-accent-foreground [&>button]:rounded-none',
    range_end: 'rounded-e-md bg-accent [&>button]:rounded-e-md',
    today: 'font-bold underline underline-offset-4',
    disabled: 'opacity-50',
    outside: 'text-muted-foreground',
  };
  const mergedClassNames = { ...defaults };
  for (const key of Object.keys(classNames ?? {}) as (keyof ClassNames)[]) {
    mergedClassNames[key] = cn(defaults[key], classNames?.[key]);
  }
  return (
    <DayPicker
      data-slot="calendar"
      id={id}
      {...props}
      formatters={{ formatMonthDropdown, ...formatters }}
      className={cn(calendarVariants({ variant, size }), className)}
      classNames={mergedClassNames}
    />
  );
}

export { Calendar, type CalendarProps, calendarVariants };

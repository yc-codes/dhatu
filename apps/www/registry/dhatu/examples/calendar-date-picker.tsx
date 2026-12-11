'use client';
import { CalendarDays } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { inputVariants } from '@/registry/dhatu/ui/input';
import { Label } from '@/registry/dhatu/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/dhatu/ui/popover';

const today = new Date();
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function CalendarDatePicker() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  return (
    <div className="grid w-64 max-w-full gap-1.5">
      <Label htmlFor={id}>Date of birth</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger id={id} className={cn(inputVariants(), 'flex items-center justify-between gap-2 text-start')}>
          {date ? dateFormat.format(date) : <span className="text-muted-foreground">Pick a date</span>}
          <CalendarDays className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup className="p-3">
          <Calendar
            variant="ghost"
            mode="single"
            aria-label="Date of birth"
            captionLayout="dropdown"
            startMonth={new Date(1940, 0)}
            endMonth={today}
            defaultMonth={date ?? new Date(1990, 5)}
            disabled={{ after: today }}
            selected={date}
            onSelect={(next) => {
              setDate(next);
              if (next) setOpen(false);
            }}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
}

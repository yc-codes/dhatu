'use client';
import { useState } from 'react';
import { Calendar } from '@/registry/dhatu/ui/calendar';

const today = new Date();

export default function CalendarDropdown() {
  const [date, setDate] = useState<Date>();
  return (
    <Calendar
      mode="single"
      aria-label="Date of birth"
      captionLayout="dropdown"
      startMonth={new Date(1940, 0)}
      endMonth={today}
      defaultMonth={new Date(1990, 5)}
      disabled={{ after: today }}
      selected={date}
      onSelect={setDate}
    />
  );
}

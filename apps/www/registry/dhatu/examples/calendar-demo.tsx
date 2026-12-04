'use client';
import { useState } from 'react';
import { Calendar } from '@/registry/dhatu/ui/calendar';
export default function Demo() {
  const [date, setDate] = useState<Date>();
  return <Calendar mode="single" aria-label="Appointment date" selected={date} onSelect={setDate} />;
}

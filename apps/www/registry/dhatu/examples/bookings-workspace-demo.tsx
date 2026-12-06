'use client';

import { useState } from 'react';
import { type Booking, BookingsWorkspace } from '@/registry/dhatu/blocks/bookings-workspace';

export const studioSchedule: Booking[] = [
  { id: 'bk-01', guest: 'Mira Shah', service: 'Design review', date: '2026-12-10', time: '09:30', status: 'Confirmed' },
  { id: 'bk-02', guest: 'Theo Park', service: 'Studio session', date: '2026-12-10', time: '11:00', status: 'Pending' },
  { id: 'bk-03', guest: 'Ada Brooks', service: 'Consultation', date: '2026-12-10', time: '14:15', status: 'Confirmed' },
  { id: 'bk-04', guest: 'Luis Vera', service: 'Design review', date: '2026-12-11', time: '10:00', status: 'Confirmed' },
  { id: 'bk-05', guest: 'Noor Malik', service: 'Consultation', date: '2026-12-11', time: '13:30', status: 'Pending' },
  { id: 'bk-06', guest: 'Emi Ito', service: 'Studio session', date: '2026-12-11', time: '15:00', status: 'Confirmed' },
];

export default function BookingsWorkspaceDemo() {
  const [bookings, setBookings] = useState(studioSchedule);
  return (
    <BookingsWorkspace
      bookings={bookings}
      onSave={async (updated) => {
        await new Promise((resolve) => setTimeout(resolve, 350));
        if (bookings.some((row) => row.id !== updated.id && row.date === updated.date && row.time === updated.time)) {
          throw new Error('That time is already booked. Choose another start time.');
        }
        setBookings((current) => current.map((row) => (row.id === updated.id ? updated : row)));
      }}
    />
  );
}

import BookingGroups from '@/components/workspace/booking-groups';

export const metadata = { title: 'Agenda' };

export default function Page() {
  return <BookingGroups groupBy="date" />;
}

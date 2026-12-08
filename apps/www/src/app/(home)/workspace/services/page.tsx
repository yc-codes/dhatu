import BookingGroups from '@/components/workspace/booking-groups';

export const metadata = { title: 'Services' };

export default function Page() {
  return <BookingGroups groupBy="service" />;
}

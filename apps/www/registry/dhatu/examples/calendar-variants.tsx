import { Calendar } from '@/registry/dhatu/ui/calendar';

export default function CalendarVariants() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <Calendar variant="outline" mode="single" aria-label="Check-in date" />
      <Calendar variant="ghost" mode="single" aria-label="Check-out date" />
    </div>
  );
}

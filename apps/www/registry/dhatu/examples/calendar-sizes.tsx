import { Calendar } from '@/registry/dhatu/ui/calendar';

const sizes = ['sm', 'md', 'lg'] as const;

export default function CalendarSizes() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      {sizes.map((size) => (
        <Calendar key={size} size={size} mode="single" aria-label={`Appointment date, ${size} calendar`} />
      ))}
    </div>
  );
}

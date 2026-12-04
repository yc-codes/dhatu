import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

export default function ToggleGroupVariants() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup variant="outline" aria-label="Booking status, outline" defaultValue={['upcoming']}>
        <ToggleItem value="upcoming">Upcoming</ToggleItem>
        <ToggleItem value="past">Past</ToggleItem>
        <ToggleItem value="cancelled">Cancelled</ToggleItem>
      </ToggleGroup>
      <ToggleGroup variant="ghost" aria-label="Booking status, ghost" defaultValue={['upcoming']}>
        <ToggleItem value="upcoming">Upcoming</ToggleItem>
        <ToggleItem value="past">Past</ToggleItem>
        <ToggleItem value="cancelled">Cancelled</ToggleItem>
      </ToggleGroup>
    </div>
  );
}

import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const days = [
  { value: 'mon', short: 'Mon', name: 'Monday' },
  { value: 'tue', short: 'Tue', name: 'Tuesday' },
  { value: 'wed', short: 'Wed', name: 'Wednesday' },
  { value: 'thu', short: 'Thu', name: 'Thursday' },
  { value: 'fri', short: 'Fri', name: 'Friday' },
];

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple aria-label="Available days" defaultValue={['mon', 'wed', 'fri']}>
      {days.map((day) => (
        <ToggleItem key={day.value} value={day.value} aria-label={day.name}>
          {day.short}
        </ToggleItem>
      ))}
    </ToggleGroup>
  );
}

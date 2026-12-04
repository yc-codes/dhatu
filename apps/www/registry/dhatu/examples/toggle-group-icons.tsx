import { CalendarDays, LayoutGrid, List } from 'lucide-react';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

export default function ToggleGroupIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ToggleGroup aria-label="Layout" defaultValue={['list']}>
        <ToggleItem value="list" aria-label="List">
          <List />
        </ToggleItem>
        <ToggleItem value="grid" aria-label="Grid">
          <LayoutGrid />
        </ToggleItem>
        <ToggleItem value="calendar" aria-label="Calendar">
          <CalendarDays />
        </ToggleItem>
      </ToggleGroup>
      <ToggleGroup variant="ghost" aria-label="Layout with labels" defaultValue={['list']}>
        <ToggleItem value="list">
          <List />
          List
        </ToggleItem>
        <ToggleItem value="grid">
          <LayoutGrid />
          Grid
        </ToggleItem>
        <ToggleItem value="calendar">
          <CalendarDays />
          Calendar
        </ToggleItem>
      </ToggleGroup>
    </div>
  );
}

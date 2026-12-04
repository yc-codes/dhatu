import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'md', name: 'Medium' },
  { size: 'lg', name: 'Large' },
] as const;

export default function ToggleGroupSizes() {
  return (
    <div className="flex flex-col items-center gap-3">
      {sizes.map(({ size, name }) => (
        <ToggleGroup key={size} size={size} aria-label={`${name} calendar view`} defaultValue={['week']}>
          <ToggleItem value="day">Day</ToggleItem>
          <ToggleItem value="week">Week</ToggleItem>
          <ToggleItem value="month">Month</ToggleItem>
        </ToggleGroup>
      ))}
    </div>
  );
}

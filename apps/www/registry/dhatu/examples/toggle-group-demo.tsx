import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

export default function Demo() {
  return (
    <ToggleGroup multiple aria-label="Available days" defaultValue={['mon', 'fri']}>
      <ToggleItem value="mon">Mon</ToggleItem>
      <ToggleItem value="wed">Wed</ToggleItem>
      <ToggleItem value="fri">Fri</ToggleItem>
    </ToggleGroup>
  );
}

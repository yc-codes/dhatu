import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';

const views = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'agenda', label: 'Agenda' },
];

export default function SelectDemo() {
  return (
    <Select defaultValue="week" items={views}>
      <SelectTrigger aria-label="Calendar view" className="w-40">
        <SelectValue />
        <SelectIcon />
      </SelectTrigger>
      <SelectPopup>
        <SelectList>
          {views.map((view) => (
            <SelectItem key={view.value} value={view.value}>
              <SelectItemText>{view.label}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectList>
      </SelectPopup>
    </Select>
  );
}

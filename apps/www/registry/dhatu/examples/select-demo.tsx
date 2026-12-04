import {
  Select,
  SelectItem,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';

export default function Demo() {
  return (
    <Select defaultValue="week" items={{ day: 'Day', week: 'Week' }}>
      <SelectTrigger aria-label="Calendar view">
        <SelectValue />
        <span aria-hidden="true">▾</span>
      </SelectTrigger>
      <SelectPopup>
        <SelectList>
          <SelectItem value="day">
            <SelectItemText>Day</SelectItemText>
          </SelectItem>
          <SelectItem value="week">
            <SelectItemText>Week</SelectItemText>
          </SelectItem>
        </SelectList>
      </SelectPopup>
    </Select>
  );
}

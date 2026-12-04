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

const durations = [
  { value: '15', label: '15 minutes' },
  { value: '30', label: '30 minutes' },
  { value: '60', label: '1 hour' },
];

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'md', name: 'Medium' },
  { size: 'lg', name: 'Large' },
] as const;

export default function SelectSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map(({ size, name }) => (
        <Select key={size} defaultValue="30" items={durations}>
          <SelectTrigger size={size} aria-label={`${name} duration select`} className="w-36">
            <SelectValue />
            <SelectIcon />
          </SelectTrigger>
          <SelectPopup>
            <SelectList>
              {durations.map((duration) => (
                <SelectItem key={duration.value} value={duration.value}>
                  <SelectItemText>{duration.label}</SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectList>
          </SelectPopup>
        </Select>
      ))}
    </div>
  );
}

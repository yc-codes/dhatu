import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';

const inPerson = [
  { value: 'consultation', label: 'Consultation' },
  { value: 'follow-up', label: 'Follow-up' },
  { value: 'annual-review', label: 'Annual review' },
];

const online = [
  { value: 'video-call', label: 'Video call' },
  { value: 'phone-call', label: 'Phone call' },
];

export default function SelectGroups() {
  return (
    <Select items={[...inPerson, ...online]}>
      <SelectTrigger aria-label="Appointment type" className="w-52">
        <SelectValue placeholder="Appointment type" />
        <SelectIcon />
      </SelectTrigger>
      <SelectPopup>
        <SelectList>
          <SelectGroup>
            <SelectGroupLabel>In person</SelectGroupLabel>
            {inPerson.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                <SelectItemText>{type.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Online</SelectGroupLabel>
            {online.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                <SelectItemText>{type.label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectList>
      </SelectPopup>
    </Select>
  );
}

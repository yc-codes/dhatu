'use client';
import {
  Combobox,
  ComboboxClear,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from '@/registry/dhatu/ui/combobox';

const services = ['Consultation', 'Follow-up', 'Annual review', 'Vaccination', 'Physiotherapy'];

export default function ComboboxDemo() {
  return (
    <Combobox items={services}>
      <ComboboxInputGroup className="w-64">
        <ComboboxInput aria-label="Service" placeholder="Find a service" />
        <ComboboxClear aria-label="Clear service" />
        <ComboboxTrigger aria-label="Show services" />
      </ComboboxInputGroup>
      <ComboboxPopup>
        <ComboboxEmpty>No matching services</ComboboxEmpty>
        <ComboboxList>
          {(service: string) => (
            <ComboboxItem key={service} value={service}>
              {service}
              <ComboboxItemIndicator />
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}

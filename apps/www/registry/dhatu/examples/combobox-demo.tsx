'use client';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/dhatu/ui/combobox';

export default function Demo() {
  return (
    <Combobox items={['Consultation', 'Follow-up', 'Review']}>
      <ComboboxInput aria-label="Find a service" placeholder="Find a service" />
      <ComboboxPopup>
        <ComboboxEmpty>No matching services</ComboboxEmpty>
        <ComboboxList>
          {(service: string) => (
            <ComboboxItem key={service} value={service}>
              {service}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}

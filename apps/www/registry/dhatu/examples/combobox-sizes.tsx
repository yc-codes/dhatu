'use client';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from '@/registry/dhatu/ui/combobox';

const rooms = ['Room 1', 'Room 2', 'Room 3', 'Treatment suite', 'Video call'];

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'md', name: 'Medium' },
  { size: 'lg', name: 'Large' },
] as const;

export default function ComboboxSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {sizes.map(({ size, name }) => (
        <Combobox key={size} items={rooms}>
          <ComboboxInputGroup>
            <ComboboxInput size={size} aria-label={`${name} room picker`} placeholder={name} />
            <ComboboxTrigger aria-label="Show rooms" />
          </ComboboxInputGroup>
          <ComboboxPopup>
            <ComboboxEmpty>No matching rooms</ComboboxEmpty>
            <ComboboxList>
              {(room: string) => (
                <ComboboxItem key={room} value={room}>
                  {room}
                  <ComboboxItemIndicator />
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </Combobox>
      ))}
    </div>
  );
}

'use client';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from '@/registry/dhatu/ui/combobox';

const people = ['Asha Rao', 'Daniel Kim', 'Meera Nair', 'Priya Shah', 'Tom Alvarez'];

export default function ComboboxMultiple() {
  const id = useId();
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <label htmlFor={id} className={cn(typography.bodySmall, 'font-medium')}>
        Attendees
      </label>
      <Combobox items={people} multiple defaultValue={['Asha Rao', 'Meera Nair']}>
        <ComboboxInputGroup>
          <ComboboxValue>
            {(selected: string[]) => (
              <ComboboxChips>
                {selected.map((person) => (
                  <ComboboxChip key={person} aria-label={person}>
                    {person}
                    <ComboboxChipRemove aria-label={`Remove ${person}`} />
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput id={id} placeholder={selected.length > 0 ? '' : 'Add people'} />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
        <ComboboxPopup>
          <ComboboxEmpty>No one by that name</ComboboxEmpty>
          <ComboboxList>
            {(person: string) => (
              <ComboboxItem key={person} value={person}>
                {person}
                <ComboboxItemIndicator />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </div>
  );
}

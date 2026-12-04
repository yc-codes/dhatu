'use client';
import {
  Combobox,
  ComboboxClear,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from '@/registry/dhatu/ui/combobox';

type Team = { value: string; items: string[] };

const teams: Team[] = [
  { value: 'Clinicians', items: ['Asha Rao', 'Daniel Kim', 'Meera Nair'] },
  { value: 'Front desk', items: ['Priya Shah', 'Tom Alvarez'] },
];

export default function ComboboxGroups() {
  return (
    <Combobox items={teams}>
      <ComboboxInputGroup className="w-64">
        <ComboboxInput aria-label="Assign to" placeholder="Assign to" />
        <ComboboxClear aria-label="Clear assignee" />
        <ComboboxTrigger aria-label="Show team members" />
      </ComboboxInputGroup>
      <ComboboxPopup>
        <ComboboxEmpty>No one by that name</ComboboxEmpty>
        <ComboboxList>
          {(team: Team) => (
            <ComboboxGroup key={team.value} items={team.items}>
              <ComboboxGroupLabel>{team.value}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(person: string) => (
                  <ComboboxItem key={person} value={person}>
                    {person}
                    <ComboboxItemIndicator />
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}

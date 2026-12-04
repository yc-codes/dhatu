'use client';
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/dhatu/ui/autocomplete';

export default function AutocompleteDemo() {
  return (
    <Autocomplete items={['London', 'Paris', 'Tokyo']}>
      <AutocompleteInputGroup>
        <AutocompleteInput aria-label="City" placeholder="Find a city" />
      </AutocompleteInputGroup>
      <AutocompletePopup>
        <AutocompleteEmpty>No matching cities</AutocompleteEmpty>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}

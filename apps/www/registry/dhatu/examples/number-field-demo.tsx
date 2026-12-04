import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/dhatu/ui/number-field';

export default function Demo() {
  return (
    <NumberField defaultValue={30} min={5} step={5}>
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Decrease duration">−</NumberFieldDecrement>
        <NumberFieldInput aria-label="Duration in minutes" />
        <NumberFieldIncrement aria-label="Increase duration">+</NumberFieldIncrement>
      </NumberFieldGroup>
    </NumberField>
  );
}

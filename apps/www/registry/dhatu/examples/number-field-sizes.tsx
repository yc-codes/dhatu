import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/dhatu/ui/number-field';

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'md', name: 'Medium' },
  { size: 'lg', name: 'Large' },
] as const;

export default function NumberFieldSizes() {
  return (
    <div className="flex flex-col items-center gap-3">
      {sizes.map(({ size, name }) => (
        <NumberField key={size} size={size} defaultValue={2} min={1} max={12}>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Fewer guests" />
            <NumberFieldInput aria-label={`Guests, ${name.toLowerCase()} field`} />
            <NumberFieldIncrement aria-label="More guests" />
          </NumberFieldGroup>
        </NumberField>
      ))}
    </div>
  );
}

'use client';
import { useId } from 'react';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';

const sizes = [
  { size: 'sm', name: 'Small', text: 'text-sm' },
  { size: 'md', name: 'Medium', text: 'text-sm' },
  { size: 'lg', name: 'Large', text: 'text-base' },
] as const;

export default function RadioGroupSizes() {
  const id = useId();
  return (
    <div className="flex flex-col gap-4">
      {sizes.map(({ size, name, text }) => (
        <RadioGroup key={size} orientation="horizontal" aria-label={`${name} radios`} defaultValue="in-person">
          {['in-person', 'online'].map((place) => (
            <label htmlFor={id + size + place} key={place} className={`flex items-center gap-2 ${text}`}>
              <Radio size={size} id={id + size + place} value={place} />
              {place === 'in-person' ? `${name}, in person` : `${name}, online`}
            </label>
          ))}
        </RadioGroup>
      ))}
    </div>
  );
}

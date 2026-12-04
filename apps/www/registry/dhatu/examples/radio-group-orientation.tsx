'use client';
import { useId } from 'react';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';

const repeats = [
  { value: 'never', label: 'Never' },
  { value: 'weekly', label: 'Every week' },
  { value: 'monthly', label: 'Every month' },
];

export default function RadioGroupOrientation() {
  const id = useId();
  return (
    <RadioGroup orientation="horizontal" aria-label="Repeat" defaultValue="never">
      {repeats.map((repeat) => (
        <label htmlFor={id + repeat.value} key={repeat.value} className="flex items-center gap-2 text-sm">
          <Radio id={id + repeat.value} value={repeat.value} />
          {repeat.label}
        </label>
      ))}
    </RadioGroup>
  );
}

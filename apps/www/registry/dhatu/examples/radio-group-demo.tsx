'use client';
import { useId } from 'react';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';

const channels = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'Text message' },
  { value: 'none', label: 'No reminder' },
];

export default function RadioGroupDemo() {
  const id = useId();
  return (
    <RadioGroup aria-label="Reminder channel" defaultValue="email">
      {channels.map((channel) => (
        <label htmlFor={id + channel.value} key={channel.value} className="flex items-center gap-2 text-sm">
          <Radio id={id + channel.value} value={channel.value} />
          {channel.label}
        </label>
      ))}
    </RadioGroup>
  );
}

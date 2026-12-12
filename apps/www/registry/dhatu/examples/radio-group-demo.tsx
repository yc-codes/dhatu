'use client';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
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
        <label
          htmlFor={id + channel.value}
          key={channel.value}
          className={cn(typography.bodySmall, 'flex items-center gap-2')}
        >
          <Radio id={id + channel.value} value={channel.value} />
          {channel.label}
        </label>
      ))}
    </RadioGroup>
  );
}

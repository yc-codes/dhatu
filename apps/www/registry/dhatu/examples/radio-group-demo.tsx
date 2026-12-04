'use client';
import { useId } from 'react';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';

export default function Demo() {
  const id = useId();
  return (
    <RadioGroup aria-label="Reminder channel" defaultValue="email" className="grid gap-2">
      {['email', 'sms'].map((channel) => (
        <label htmlFor={id + channel} key={channel} className="flex items-center gap-2">
          <Radio id={id + channel} value={channel} />
          {channel === 'email' ? 'Email' : 'Text message'}
        </label>
      ))}
    </RadioGroup>
  );
}

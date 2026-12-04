'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';

const channels = ['Email', 'SMS', 'Push'];

export default function CheckboxIndeterminate() {
  const [selected, setSelected] = useState(['Email']);

  function toggle(channel: string, checked: boolean) {
    setSelected((current) => (checked ? [...current, channel] : current.filter((item) => item !== channel)));
  }

  return (
    <div className="flex flex-col gap-3 text-sm">
      <label className="flex items-center gap-2 font-medium">
        <Checkbox
          checked={selected.length === channels.length}
          indeterminate={selected.length > 0 && selected.length < channels.length}
          onCheckedChange={(checked) => setSelected(checked ? channels : [])}
        />
        All channels
      </label>
      <div className="flex flex-col gap-3 pl-6">
        {channels.map((channel) => (
          <label key={channel} className="flex items-center gap-2">
            <Checkbox checked={selected.includes(channel)} onCheckedChange={(checked) => toggle(channel, checked)} />
            {channel}
          </label>
        ))}
      </div>
    </div>
  );
}

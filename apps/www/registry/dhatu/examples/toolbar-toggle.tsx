'use client';

import { Bold, Italic, Underline } from 'lucide-react';
import { useState } from 'react';
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

const formats = [
  { value: 'bold', label: 'Bold', icon: Bold },
  { value: 'italic', label: 'Italic', icon: Italic },
  { value: 'underline', label: 'Underline', icon: Underline },
] as const;

export default function ToolbarToggle() {
  const [active, setActive] = useState<string[]>(['bold']);

  return (
    <Toolbar aria-label="Note formatting">
      <ToolbarGroup aria-label="Text style">
        {formats.map(({ value, label, icon: Icon }) => (
          <ToolbarButton
            key={value}
            aria-label={label}
            aria-pressed={active.includes(value)}
            onClick={() =>
              setActive((current) =>
                current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
              )
            }
          >
            <Icon />
          </ToolbarButton>
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton onClick={() => setActive([])}>Clear formatting</ToolbarButton>
    </Toolbar>
  );
}

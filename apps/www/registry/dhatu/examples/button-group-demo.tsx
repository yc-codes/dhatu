'use client';

import { useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';
import { ButtonGroup } from '@/registry/dhatu/ui/button-group';

const sections = ['Docs', 'Theming'] as const;

export default function ButtonGroupDemo() {
  const [selected, setSelected] = useState<(typeof sections)[number]>('Docs');
  return (
    <ButtonGroup aria-label="Documentation section">
      {sections.map((section) => (
        <Button
          key={section}
          type="button"
          variant={selected === section ? 'solid' : 'outline'}
          aria-pressed={selected === section}
          onClick={() => setSelected(section)}
        >
          {section}
        </Button>
      ))}
    </ButtonGroup>
  );
}

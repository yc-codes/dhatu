'use client';
import { useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';
export default function Demo() {
  const [active, setActive] = useState(true);
  return active ? (
    <Chip>
      Confirmed
      <ChipRemove aria-label="Remove Confirmed filter" onClick={() => setActive(false)}>
        ×
      </ChipRemove>
    </Chip>
  ) : (
    <Button variant="outline" onClick={() => setActive(true)}>
      Filter by confirmed
    </Button>
  );
}

'use client';
import { X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';

const initial = ['Confirmed', 'Dr. Okafor', 'This week'];

export default function ChipDemo() {
  const [filters, setFilters] = useState(initial);

  if (filters.length === 0) {
    return (
      <Button variant="outline" intent="neutral" onClick={() => setFilters(initial)}>
        Restore filters
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <Chip key={filter}>
          {filter}
          <ChipRemove
            aria-label={`Remove ${filter} filter`}
            onClick={() => setFilters(filters.filter((item) => item !== filter))}
          >
            <X />
          </ChipRemove>
        </Chip>
      ))}
    </div>
  );
}

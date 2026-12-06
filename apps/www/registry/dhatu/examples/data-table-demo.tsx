'use client';

import { useState } from 'react';
import { DataTable } from '@/registry/dhatu/ui/data-table';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const rows = [
  { id: 'nd', name: 'North desk', seats: 4 },
  { id: 'sr', name: 'Sound room', seats: 2 },
  { id: 'ms', name: 'Main studio', seats: 8 },
];
const states = ['Ready', 'Loading', 'Empty', 'Failed'];

export default function DataTableDemo() {
  const [state, setState] = useState('Ready');
  return (
    <div className="grid w-full max-w-xl gap-4">
      <ToggleGroup
        aria-label="Preview data state"
        value={[state]}
        onValueChange={(value) => {
          if (value[0]) setState(value[0]);
        }}
      >
        {states.map((label) => (
          <ToggleItem key={label} value={label}>
            {label}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <DataTable
        label="Rooms"
        rows={state === 'Empty' ? [] : rows}
        columns={[
          { id: 'room', header: 'Room', cell: (room) => room.name, compare: (a, b) => a.name.localeCompare(b.name) },
          {
            id: 'seats',
            header: 'Seats',
            align: 'end',
            cell: (room) => room.seats,
            compare: (a, b) => a.seats - b.seats,
          },
        ]}
        rowKey={(room) => room.id}
        searchText={(room) => room.name}
        pageSize={2}
        loading={state === 'Loading'}
        error={state === 'Failed' ? 'Could not load rooms.' : undefined}
        onRetry={() => setState('Ready')}
        emptyMessage="No rooms have been added."
      />
    </div>
  );
}

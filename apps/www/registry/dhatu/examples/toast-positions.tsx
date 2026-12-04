'use client';
import { useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';
import { type ToastPosition, ToastProvider, ToastViewport, useToastManager } from '@/registry/dhatu/ui/toast';

const positions: ToastPosition[] = [
  'top-start',
  'top-center',
  'top-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
];

function PositionButtons({ onSelect }: { onSelect: (position: ToastPosition) => void }) {
  const manager = useToastManager();
  return (
    <div className="grid grid-cols-3 gap-2">
      {positions.map((position) => (
        <Button
          key={position}
          variant="outline"
          intent="neutral"
          onClick={() => {
            onSelect(position);
            manager.add({ title: 'Reminder scheduled', description: `Shown at ${position}.` });
          }}
        >
          {position}
        </Button>
      ))}
    </div>
  );
}

export default function ToastPositions() {
  const [position, setPosition] = useState<ToastPosition>('bottom-end');
  return (
    <ToastProvider>
      <PositionButtons onSelect={setPosition} />
      <ToastViewport position={position} />
    </ToastProvider>
  );
}

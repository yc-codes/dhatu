'use client';
import { Button } from '@/registry/dhatu/ui/button';
import { ToastProvider, ToastViewport, useToastManager } from '@/registry/dhatu/ui/toast';

const toasts = [
  { label: 'Neutral', title: 'Draft saved', description: 'The treatment plan is stored on this device.' },
  { label: 'Primary', type: 'primary', title: 'Version 2.4 is ready', description: 'Reload the page to update.' },
  { label: 'Success', type: 'success', title: 'Invoice sent', description: 'INV-2041 was emailed to Maya Chen.' },
  { label: 'Warning', type: 'warning', title: 'Storage is 90% full', description: 'Remove old scans or upgrade.' },
  {
    label: 'Destructive',
    type: 'destructive',
    title: 'The payment failed',
    description: 'The card ending in 4242 was declined.',
  },
];

function TypeButtons() {
  const manager = useToastManager();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {toasts.map(({ label, ...toast }) => (
        <Button key={label} variant="outline" intent="neutral" onClick={() => manager.add(toast)}>
          {label}
        </Button>
      ))}
    </div>
  );
}

export default function ToastTypes() {
  return (
    <ToastProvider>
      <TypeButtons />
      <ToastViewport />
    </ToastProvider>
  );
}

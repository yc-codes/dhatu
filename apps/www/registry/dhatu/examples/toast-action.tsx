'use client';
import { Button } from '@/registry/dhatu/ui/button';
import { ToastProvider, ToastViewport, useToastManager } from '@/registry/dhatu/ui/toast';

function CancelButton() {
  const manager = useToastManager();

  function cancel() {
    const id = manager.add({
      title: 'Appointment cancelled',
      description: 'Maya Chen, Thursday at 09:30.',
      timeout: 8000,
      actionProps: {
        children: 'Undo',
        onClick() {
          manager.close(id);
          manager.add({ type: 'success', title: 'Appointment restored' });
        },
      },
    });
  }

  return (
    <Button variant="outline" intent="destructive" onClick={cancel}>
      Cancel appointment
    </Button>
  );
}

export default function ToastAction() {
  return (
    <ToastProvider>
      <CancelButton />
      <ToastViewport />
    </ToastProvider>
  );
}

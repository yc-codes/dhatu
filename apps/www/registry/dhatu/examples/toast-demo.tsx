'use client';
import { Button } from '@/registry/dhatu/ui/button';
import { ToastProvider, ToastViewport, useToastManager } from '@/registry/dhatu/ui/toast';

function NotifyButton() {
  const manager = useToastManager();
  return (
    <Button
      onClick={() => manager.add({ title: 'Settings saved', description: 'Your reminder preferences are up to date.' })}
    >
      Show notification
    </Button>
  );
}

export default function ToastDemo() {
  return (
    <ToastProvider>
      <NotifyButton />
      <ToastViewport />
    </ToastProvider>
  );
}

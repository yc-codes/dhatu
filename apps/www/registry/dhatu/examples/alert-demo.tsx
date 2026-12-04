import { CalendarX } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';

export default function AlertDemo() {
  return (
    <Alert className="w-full max-w-md">
      <CalendarX />
      <AlertTitle>Calendar disconnected</AlertTitle>
      <AlertDescription>Reconnect your calendar to resume appointment updates.</AlertDescription>
    </Alert>
  );
}

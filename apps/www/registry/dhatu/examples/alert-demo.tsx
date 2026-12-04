import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';

export default function Demo() {
  return (
    <Alert>
      <AlertTitle>Calendar disconnected</AlertTitle>
      <AlertDescription>Reconnect your calendar to resume appointment updates.</AlertDescription>
    </Alert>
  );
}

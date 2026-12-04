import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';

const alerts = [
  {
    intent: 'neutral',
    title: 'The clinic is closed on 26 December',
    description: 'Online booking stays open for dates from 27 December.',
  },
  {
    intent: 'primary',
    title: 'Reminders can now be sent by text message',
    description: 'Turn them on in Settings, under Notifications.',
  },
  {
    intent: 'success',
    title: 'Invoice INV-2041 was paid',
    description: 'A receipt was sent to the billing contact.',
  },
  {
    intent: 'warning',
    title: 'Your plan renews in 3 days',
    description: 'The card ending in 4242 will be charged on 7 December.',
  },
  {
    intent: 'destructive',
    title: 'The last payment failed',
    description: 'Update the card on file to keep the team workspace active.',
  },
] as const;

export default function AlertIntents() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {alerts.map((alert) => (
        <Alert key={alert.intent} intent={alert.intent}>
          <AlertTitle>{alert.title}</AlertTitle>
          <AlertDescription>{alert.description}</AlertDescription>
        </Alert>
      ))}
    </div>
  );
}

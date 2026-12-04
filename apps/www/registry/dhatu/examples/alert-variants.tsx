import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';

const variants = ['soft', 'outline', 'solid'] as const;

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {variants.map((variant) => (
        <Alert key={variant} variant={variant} intent="primary">
          <AlertTitle>Two appointments need a room</AlertTitle>
          <AlertDescription>Assign a room before Friday so reminders can go out.</AlertDescription>
        </Alert>
      ))}
    </div>
  );
}

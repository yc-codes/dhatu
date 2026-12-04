import { CreditCard } from 'lucide-react';
import { Alert, AlertActions, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Button } from '@/registry/dhatu/ui/button';

export default function AlertWithActions() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert intent="warning">
        <CreditCard />
        <AlertTitle>The card on file expires this month</AlertTitle>
        <AlertDescription>Add a new card before 31 December to avoid a gap in service.</AlertDescription>
        <AlertActions>
          <Button size="sm" intent="neutral">
            Update card
          </Button>
          <Button size="sm" variant="ghost" intent="neutral">
            Remind me later
          </Button>
        </AlertActions>
      </Alert>
      <Alert intent="destructive" variant="solid">
        <AlertTitle>The workspace is suspended</AlertTitle>
        <AlertDescription>Two invoices are overdue. Pay them to restore access for your team.</AlertDescription>
        <AlertActions>
          {/* On a solid alert, swap the button's colour pair for the alert's so it stays legible. */}
          <Button size="sm" className="[--btn-fg:var(--alert)] [--btn:var(--alert-fg)]">
            View invoices
          </Button>
        </AlertActions>
      </Alert>
    </div>
  );
}

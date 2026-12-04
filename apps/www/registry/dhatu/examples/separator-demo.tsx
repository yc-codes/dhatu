import { Separator } from '@/registry/dhatu/ui/separator';

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">Booking #4821</p>
        <p className="text-sm text-muted-foreground">Two guests, three nights.</p>
      </div>
      <Separator />
      <div className="flex items-center gap-4 text-sm">
        <span>Details</span>
        <Separator orientation="vertical" />
        <span>Payments</span>
        <Separator orientation="vertical" />
        <span>History</span>
      </div>
    </div>
  );
}

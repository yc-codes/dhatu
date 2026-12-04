import { Button } from '@/registry/dhatu/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
  { size: 'xl', label: 'Extra large' },
  { size: 'full', label: 'Full' },
] as const;

export default function DialogSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sizes.map(({ size, label }) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="outline" intent="neutral" />}>{label}</DialogTrigger>
          <DialogPopup size={size}>
            <DialogHeader>
              <DialogTitle>Invoice INV-2041</DialogTitle>
              <DialogDescription>
                Sent to Asha Rao on 12 January. Payment of ₹4,200 is due within 14 days.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" intent="neutral" />}>Close</DialogClose>
              <DialogClose render={<Button />}>Send reminder</DialogClose>
            </DialogFooter>
          </DialogPopup>
        </Dialog>
      ))}
    </div>
  );
}

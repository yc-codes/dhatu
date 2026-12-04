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

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" intent="neutral" />}>Share booking</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Share this booking</DialogTitle>
          <DialogDescription>Anyone with the link can see the dates and the guest names.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Copy link</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}

'use client';

import { useState } from 'react';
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

export default function DialogControlled() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function remove() {
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      setOpen(false);
    }, 1500);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="soft" intent="destructive" />}>Delete booking</DialogTrigger>
      <DialogPopup className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Delete this booking?</DialogTitle>
          <DialogDescription>The guest is refunded and told by email. This cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" intent="neutral" />}>Keep booking</DialogClose>
          <Button intent="destructive" loading={deleting} onClick={remove}>
            Delete booking
          </Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/dhatu/ui/alert-dialog';
import { Button } from '@/registry/dhatu/ui/button';

export default function AlertDialogControlled() {
  const [open, setOpen] = useState(false);
  const [refunding, setRefunding] = useState(false);

  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function refund() {
    setRefunding(true);
    timer.current = window.setTimeout(() => {
      setRefunding(false);
      setOpen(false);
    }, 1500);
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        // Closing while the refund is pending cancels it, so it cannot close a dialog opened later.
        if (!next) {
          window.clearTimeout(timer.current);
          setRefunding(false);
        }
        setOpen(next);
      }}
    >
      <AlertDialogTrigger render={<Button variant="outline" intent="neutral" />}>Refund invoice</AlertDialogTrigger>
      <AlertDialogPopup size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Refund invoice INV-2041?</AlertDialogTitle>
          <AlertDialogDescription>
            ₹4,200 goes back to the card ending 4417. The money takes up to five working days to arrive.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" intent="neutral" />}>Keep payment</AlertDialogClose>
          <Button loading={refunding} onClick={refund}>
            Refund ₹4,200
          </Button>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}

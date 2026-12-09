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
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Textarea } from '@/registry/dhatu/ui/textarea';

export default function DialogForm() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>Add guest</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Add a guest</DialogTitle>
          <DialogDescription>They get an email with the booking details.</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input placeholder="Asha Rao" required />
          </Field>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="asha@example.com" required />
          </Field>
          <Field name="note">
            <FieldLabel>Note</FieldLabel>
            <Textarea placeholder="Optional" className="max-h-40" />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
            <Button type="submit">Add guest</Button>
          </DialogFooter>
        </form>
      </DialogPopup>
    </Dialog>
  );
}

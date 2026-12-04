import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import type { ComponentProps } from 'react';
import {
  DialogClose,
  type DialogCloseProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  type DialogPopupProps,
  DialogTitle,
  type DialogTitleProps,
} from '@/registry/dhatu/ui/dialog';

// Base UI builds an alert dialog from the Dialog parts: only the root and the trigger differ. The root
// gives the popup `role="alertdialog"` and ignores clicks outside it. Every other part here is the
// Dialog part under its own `data-slot`, so the two always look the same.
const AlertDialog = AlertDialogPrimitive.Root;

type AlertDialogTriggerProps = AlertDialogPrimitive.Trigger.Props;

function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

type AlertDialogPopupProps = DialogPopupProps;

function AlertDialogPopup(props: AlertDialogPopupProps) {
  return <DialogPopup data-slot="alert-dialog-popup" {...props} />;
}

function AlertDialogHeader(props: ComponentProps<'div'>) {
  return <DialogHeader data-slot="alert-dialog-header" {...props} />;
}

function AlertDialogFooter(props: ComponentProps<'div'>) {
  return <DialogFooter data-slot="alert-dialog-footer" {...props} />;
}

type AlertDialogTitleProps = DialogTitleProps;

function AlertDialogTitle(props: AlertDialogTitleProps) {
  return <DialogTitle data-slot="alert-dialog-title" {...props} />;
}

type AlertDialogDescriptionProps = DialogDescriptionProps;

function AlertDialogDescription(props: AlertDialogDescriptionProps) {
  return <DialogDescription data-slot="alert-dialog-description" {...props} />;
}

type AlertDialogCloseProps = DialogCloseProps;

function AlertDialogClose(props: AlertDialogCloseProps) {
  return <DialogClose data-slot="alert-dialog-close" {...props} />;
}

export {
  AlertDialog,
  AlertDialogClose,
  type AlertDialogCloseProps,
  AlertDialogDescription,
  type AlertDialogDescriptionProps,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  type AlertDialogPopupProps,
  AlertDialogTitle,
  type AlertDialogTitleProps,
  AlertDialogTrigger,
  type AlertDialogTriggerProps,
};

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const Dialog = DialogPrimitive.Root;

type DialogTriggerProps = DialogPrimitive.Trigger.Props;

function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

type DialogCloseProps = DialogPrimitive.Close.Props;

function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

// `size` sets the width only. The popup is never taller than the screen: long content scrolls inside it,
// or inside `DialogBody` when there is one, which keeps the header and footer in place.
const dialogPopupVariants = cva(
  [
    'fixed top-1/2 left-1/2 z-(--dhatu-layer-overlay) flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto',
    'rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-lg focus-visible:outline-2 focus-visible:outline-ring',
    'transition-[opacity,scale,transform] duration-(--dhatu-duration-enter) ease-(--dhatu-ease-enter) data-ending-style:duration-(--dhatu-duration-exit) motion-reduce:transition-none',
    'motion-safe:data-starting-style:scale-[0.97] motion-safe:data-starting-style:transform-[translateY(4px)] data-starting-style:opacity-0 motion-safe:data-ending-style:scale-[0.97] motion-safe:data-ending-style:transform-[translateY(4px)] data-ending-style:opacity-0',
  ],
  {
    variants: {
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-2xl',
        full: 'h-[calc(100dvh-2rem)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type DialogPopupProps = DialogPrimitive.Popup.Props & VariantProps<typeof dialogPopupVariants>;

// Portal, Backdrop and Popup in one part.
function DialogPopup({ className, size, ...props }: DialogPopupProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="dialog-backdrop"
        className={cn(
          'fixed inset-0 z-(--dhatu-layer-overlay) bg-overlay transition-opacity duration-(--dhatu-duration-enter) ease-(--dhatu-ease-enter) data-ending-style:duration-(--dhatu-duration-exit) motion-reduce:transition-none',
          'data-starting-style:opacity-0 data-ending-style:opacity-0',
        )}
      />
      <DialogPrimitive.Popup
        data-slot="dialog-popup"
        {...props}
        className={cn(dialogPopupVariants({ size }), className)}
      />
    </DialogPrimitive.Portal>
  );
}

function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="dialog-header" {...props} className={cn('flex flex-col gap-1.5', className)} />;
}

// The negative margins put the scrollbar on the popup's edge and leave room for focus rings.
function DialogBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-body"
      {...props}
      className={cn('-mx-6 -my-1 min-h-0 flex-1 overflow-y-auto px-6 py-1', className)}
    />
  );
}

function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      {...props}
      className={cn('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
    />
  );
}

type DialogTitleProps = DialogPrimitive.Title.Props;

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      {...props}
      className={cn('text-lg leading-tight font-semibold', className)}
    />
  );
}

type DialogDescriptionProps = DialogPrimitive.Description.Props;

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      {...props}
      className={cn(typeScale.bodySmall, 'text-muted-foreground', className)}
    />
  );
}

export {
  Dialog,
  DialogBody,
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
  DialogTrigger,
  type DialogTriggerProps,
  dialogPopupVariants,
};

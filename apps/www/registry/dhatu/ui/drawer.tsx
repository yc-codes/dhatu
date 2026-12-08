import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const swipeDirections = { right: 'right', left: 'left', top: 'up', bottom: 'down' } as const;

type DrawerProps = Omit<DrawerPrimitive.Root.Props, 'swipeDirection'> & {
  /** The edge the drawer slides in from. Swiping back towards that edge dismisses it. */
  side?: keyof typeof swipeDirections;
};

function Drawer({ side = 'right', ...props }: DrawerProps) {
  return <DrawerPrimitive.Root {...props} swipeDirection={swipeDirections[side]} />;
}

type DrawerTriggerProps = DrawerPrimitive.Trigger.Props;

function DrawerTrigger(props: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

type DrawerCloseProps = DrawerPrimitive.Close.Props;

function DrawerClose(props: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

// Base UI puts the root's swipe direction on the popup as `data-swipe-direction`, so the popup places
// and animates itself from that attribute and needs no `side` prop or context. `size` sets one
// variable, `--drawer-size`: the width of a left or right drawer, the greatest height of a top or
// bottom one. The offset uses `transform`, not `translate`: Base UI writes an inline `transform`
// while a swipe is in progress, and the two must replace each other rather than add up.
const drawerPopupVariants = cva(
  [
    'absolute flex flex-col gap-4 overflow-y-auto overscroll-contain border-border bg-popover p-5 text-popover-foreground shadow-lg',
    '[transform:translate(var(--drawer-swipe-movement-x,0px),calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))]',
    'transition-transform duration-(--dhatu-duration) ease-out motion-reduce:transition-none data-swiping:select-none',
    'data-starting-style:[transform:translate(var(--drawer-closed))] data-ending-style:[transform:translate(var(--drawer-closed))]',
    'data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:w-(--drawer-size) data-[swipe-direction=right]:max-w-full data-[swipe-direction=right]:border-l data-[swipe-direction=right]:[--drawer-closed:100%,0]',
    'data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:w-(--drawer-size) data-[swipe-direction=left]:max-w-full data-[swipe-direction=left]:border-r data-[swipe-direction=left]:[--drawer-closed:-100%,0]',
    'data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:max-h-[min(var(--drawer-size),calc(100dvh-2rem))] data-[swipe-direction=up]:border-b data-[swipe-direction=up]:[--drawer-closed:0,-100%]',
    'data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:max-h-[min(var(--drawer-size),calc(100dvh-2rem))] data-[swipe-direction=down]:border-t data-[swipe-direction=down]:[--drawer-closed:0,100%]',
  ],
  {
    variants: {
      size: {
        sm: '[--drawer-size:--spacing(80)]',
        md: '[--drawer-size:--spacing(96)]',
        lg: '[--drawer-size:--spacing(128)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type DrawerPopupProps = DrawerPrimitive.Popup.Props &
  VariantProps<typeof drawerPopupVariants> & { portalContainer?: DrawerPrimitive.Portal.Props['container'] };

// Portal, Backdrop, Viewport and Popup in one part.
function DrawerPopup({ className, size, portalContainer, ...props }: DrawerPopupProps) {
  return (
    <DrawerPrimitive.Portal data-slot="drawer-portal" container={portalContainer}>
      <DrawerPrimitive.Backdrop
        data-slot="drawer-backdrop"
        className={cn(
          'fixed inset-0 z-(--dhatu-layer-overlay) bg-overlay opacity-[calc(1-var(--drawer-swipe-progress))]',
          'transition-opacity duration-(--dhatu-duration) ease-out motion-reduce:transition-none data-swiping:transition-none',
          'data-starting-style:opacity-0 data-ending-style:opacity-0',
        )}
      />
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        className="fixed inset-0 z-(--dhatu-layer-overlay) overflow-hidden"
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          {...props}
          className={cn(drawerPopupVariants({ size }), className)}
        />
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

function DrawerHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="drawer-header" {...props} className={cn('flex flex-col gap-1.5', className)} />;
}

type DrawerBodyProps = DrawerPrimitive.Content.Props;

// The scrolling middle region. It is Base UI's Content part, so text in it can be selected with a
// mouse without the drag being read as a swipe. The negative margins put the scrollbar on the
// popup's edge and leave room for focus rings.
function DrawerBody({ className, ...props }: DrawerBodyProps) {
  return (
    <DrawerPrimitive.Content
      data-slot="drawer-body"
      {...props}
      className={cn('-mx-5 -my-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-1', className)}
    />
  );
}

function DrawerFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-footer"
      {...props}
      className={cn('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
    />
  );
}

type DrawerTitleProps = DrawerPrimitive.Title.Props;

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return <DrawerPrimitive.Title data-slot="drawer-title" {...props} className={cn('font-semibold', className)} />;
}

type DrawerDescriptionProps = DrawerPrimitive.Description.Props;

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      {...props}
      className={cn(typeScale.bodySmall, 'text-muted-foreground', className)}
    />
  );
}

export {
  Drawer,
  DrawerBody,
  type DrawerBodyProps,
  DrawerClose,
  type DrawerCloseProps,
  DrawerDescription,
  type DrawerDescriptionProps,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  type DrawerPopupProps,
  type DrawerProps,
  DrawerTitle,
  type DrawerTitleProps,
  DrawerTrigger,
  type DrawerTriggerProps,
  drawerPopupVariants,
};

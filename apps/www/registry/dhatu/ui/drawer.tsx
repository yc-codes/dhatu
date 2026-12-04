import { Drawer as Primitive } from '@base-ui/react/drawer';
import { cn } from '@/lib/utils';

function Drawer(props: Omit<Primitive.Root.Props, 'swipeDirection'>) {
  return <Primitive.Root {...props} swipeDirection="right" />;
}

function DrawerTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="drawer-trigger"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function DrawerTitle({ className, ...props }: Primitive.Title.Props) {
  return <Primitive.Title data-slot="drawer-title" {...props} className={cn('font-semibold', className)} />;
}

function DrawerDescription({ className, ...props }: Primitive.Description.Props) {
  return (
    <Primitive.Description
      data-slot="drawer-description"
      {...props}
      className={cn('text-sm text-muted-foreground', className)}
    />
  );
}

function DrawerClose({ className, ...props }: Primitive.Close.Props) {
  return (
    <Primitive.Close
      data-slot="drawer-close"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function DrawerPopup({ className, ...props }: Primitive.Popup.Props) {
  return (
    <Primitive.Portal data-slot="drawer-portal">
      <Primitive.Backdrop data-slot="drawer-backdrop" className="fixed inset-0 z-50 bg-overlay" />
      <Primitive.Viewport
        data-slot="drawer-viewport"
        className="fixed inset-0 z-50 flex justify-end ltr:flex-row rtl:flex-row-reverse"
      >
        <Primitive.Popup
          data-slot="drawer-popup"
          {...props}
          className={cn(
            'grid h-full w-96 max-w-full translate-x-(--drawer-swipe-movement-x) content-start gap-4 overflow-auto border-s bg-popover p-5 text-popover-foreground shadow-lg transition-transform duration-150 data-starting-style:translate-x-full data-ending-style:translate-x-full data-swiping:transition-none motion-reduce:transition-none',
            className,
          )}
        />
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}

export { Drawer, DrawerClose, DrawerDescription, DrawerPopup, DrawerTitle, DrawerTrigger };

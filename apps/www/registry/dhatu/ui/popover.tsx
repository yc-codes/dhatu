import { Popover as Primitive } from '@base-ui/react/popover';
import { cn } from '@/lib/utils';

const Popover = Primitive.Root;

function PopoverTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="popover-trigger"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function PopoverTitle({ className, ...props }: Primitive.Title.Props) {
  return <Primitive.Title data-slot="popover-title" {...props} className={cn('text-sm font-semibold', className)} />;
}

function PopoverDescription({ className, ...props }: Primitive.Description.Props) {
  return (
    <Primitive.Description
      data-slot="popover-description"
      {...props}
      className={cn('py-2 text-sm text-muted-foreground', className)}
    />
  );
}

function PopoverClose({ className, ...props }: Primitive.Close.Props) {
  return (
    <Primitive.Close
      data-slot="popover-close"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type PopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;
function PopoverPopup({ className, side, align = 'start', sideOffset = 4, ...props }: PopupProps) {
  return (
    <Primitive.Portal data-slot="popover-portal">
      <Primitive.Positioner
        data-slot="popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <Primitive.Popup
          data-slot="popover-popup"
          {...props}
          className={cn(
            'rounded-lg border border-border bg-popover text-popover-foreground shadow-md p-4 max-w-72 max-h-(--available-height) max-w-(--available-width) overflow-auto',
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export { Popover, PopoverClose, PopoverDescription, PopoverPopup, PopoverTitle, PopoverTrigger };

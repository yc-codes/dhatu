import { Select as Primitive } from '@base-ui/react/select';
import { cn } from '@/lib/utils';

const Select = Primitive.Root;

function SelectTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="select-trigger"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring inline-flex items-center gap-4',
        className,
      )}
    />
  );
}

function SelectValue({ className, ...props }: Primitive.Value.Props) {
  return <Primitive.Value data-slot="select-value" {...props} className={cn('min-w-0 truncate', className)} />;
}

function SelectList({ className, ...props }: Primitive.List.Props) {
  return <Primitive.List data-slot="select-list" {...props} className={cn('grid gap-0.5', className)} />;
}

function SelectItem({ className, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      data-slot="select-item"
      {...props}
      className={cn(
        'flex items-center gap-2 rounded-sm px-3 py-2 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-selected:font-semibold',
        className,
      )}
    />
  );
}

function SelectItemText({ className, ...props }: Primitive.ItemText.Props) {
  return <Primitive.ItemText data-slot="select-item-text" {...props} className={cn('min-w-0', className)} />;
}

type PopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;
function SelectPopup({ className, side, align = 'start', sideOffset = 4, ...props }: PopupProps) {
  return (
    <Primitive.Portal data-slot="select-portal">
      <Primitive.Positioner
        data-slot="select-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <Primitive.Popup
          data-slot="select-popup"
          {...props}
          className={cn(
            'rounded-lg border border-border bg-popover text-popover-foreground shadow-md p-1 min-w-(--anchor-width) max-h-(--available-height) max-w-(--available-width) overflow-auto',
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export { Select, SelectItem, SelectItemText, SelectList, SelectPopup, SelectTrigger, SelectValue };

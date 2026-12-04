import { Combobox as Primitive } from '@base-ui/react/combobox';
import { cn } from '@/lib/utils';

const Combobox = Primitive.Root;

function ComboboxInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      data-slot="combobox-input"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function ComboboxList({ className, ...props }: Primitive.List.Props) {
  return <Primitive.List data-slot="combobox-list" {...props} className={cn('grid gap-0.5', className)} />;
}

function ComboboxItem({ className, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      data-slot="combobox-item"
      {...props}
      className={cn(
        'flex items-center gap-2 rounded-sm px-3 py-2 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-selected:font-semibold',
        className,
      )}
    />
  );
}

function ComboboxEmpty({ className, ...props }: Primitive.Empty.Props) {
  return (
    <Primitive.Empty
      data-slot="combobox-empty"
      {...props}
      className={cn('text-sm text-muted-foreground empty:hidden', className)}
    />
  );
}

type PopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;
function ComboboxPopup({ className, side, align = 'start', sideOffset = 4, ...props }: PopupProps) {
  return (
    <Primitive.Portal data-slot="combobox-portal">
      <Primitive.Positioner
        data-slot="combobox-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <Primitive.Popup
          data-slot="combobox-popup"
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

export { Combobox, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxPopup };

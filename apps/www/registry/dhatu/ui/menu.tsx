import { Menu as Primitive } from '@base-ui/react/menu';
import { cn } from '@/lib/utils';

const Menu = Primitive.Root;

function MenuTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="menu-trigger"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function MenuItem({ className, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      data-slot="menu-item"
      {...props}
      className={cn(
        'flex items-center gap-2 rounded-sm px-3 py-2 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function MenuSeparator({ className, ...props }: Primitive.Separator.Props) {
  return <Primitive.Separator data-slot="menu-separator" {...props} className={cn('my-1 h-px bg-border', className)} />;
}

type PopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;
function MenuPopup({ className, side, align = 'start', sideOffset = 4, ...props }: PopupProps) {
  return (
    <Primitive.Portal data-slot="menu-portal">
      <Primitive.Positioner
        data-slot="menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <Primitive.Popup
          data-slot="menu-popup"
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

export { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger };

import { NavigationMenu as Primitive } from '@base-ui/react/navigation-menu';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

type NavigationMenuProps = Primitive.Root.Props;

function NavigationMenu(props: NavigationMenuProps) {
  return <Primitive.Root data-slot="navigation-menu" {...props} />;
}

type NavigationMenuListProps = Primitive.List.Props;

function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <Primitive.List data-slot="navigation-menu-list" {...props} className={cn('flex items-center gap-1', className)} />
  );
}

type NavigationMenuItemProps = Primitive.Item.Props;

function NavigationMenuItem(props: NavigationMenuItemProps) {
  return <Primitive.Item data-slot="navigation-menu-item" {...props} />;
}

type NavigationMenuTriggerProps = Primitive.Trigger.Props;

// Quiet until hovered, and holding the accent fill while its panel is open, like a ToolbarButton.
// The chevron is part of the trigger and turns over while the panel is open.
function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps) {
  return (
    <Primitive.Trigger
      data-slot="navigation-menu-trigger"
      {...props}
      className={cn(
        typeScale.label,
        'inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-md px-3 font-medium whitespace-nowrap select-none',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:not-data-popup-open:bg-muted',
        'data-popup-open:bg-accent data-popup-open:text-accent-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    >
      {children}
      <Primitive.Icon
        data-slot="navigation-menu-icon"
        className="flex text-muted-foreground transition-transform duration-(--dhatu-duration) ease-out data-popup-open:rotate-180 motion-reduce:transition-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </Primitive.Icon>
    </Primitive.Trigger>
  );
}

type NavigationMenuContentProps = Primitive.Content.Props;

// One item's panel. Base UI moves it into the popup while the item is active and measures it, so it
// takes its natural width unless a class sets one (`w-96`). When the active item changes, the old
// panel fades out towards the side the pointer came from and the new one fades in from the other.
function NavigationMenuContent({ className, ...props }: NavigationMenuContentProps) {
  return (
    <Primitive.Content
      data-slot="navigation-menu-content"
      {...props}
      className={cn(
        'h-full w-max max-w-(--available-width) p-2',
        'transition-[opacity,translate] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'data-starting-style:opacity-0 data-ending-style:opacity-0',
        'data-starting-style:data-[activation-direction=left]:-translate-x-6 data-starting-style:data-[activation-direction=right]:translate-x-6',
        'data-ending-style:data-[activation-direction=left]:translate-x-6 data-ending-style:data-[activation-direction=right]:-translate-x-6',
        className,
      )}
    />
  );
}

type NavigationMenuLinkProps = Primitive.Link.Props;

// One look for both places a link goes. In the list, a single line of text is as tall as a trigger.
// In a panel, the text is the title and a second element below it is the description. `active`
// marks the current page: Base UI sets `aria-current="page"`, which is what the fill is keyed on.
function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps) {
  return (
    <Primitive.Link
      data-slot="navigation-menu-link"
      {...props}
      className={cn(
        typeScale.label,
        'flex flex-col gap-0.5 rounded-md px-3 py-2 font-medium',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-aria-[current=page]:bg-muted',
        'aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type NavigationMenuPopupProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;

// Portal, Positioner, Popup and Viewport in one part, shared by every item: place it once, after
// the list. The placement props go to the positioner; everything else to the popup. The popup takes
// the size of the active panel and the positioner follows the active trigger, both with a
// transition. The positioner's `before` covers the gap between the trigger and the popup (up to
// 12px), so the pointer can cross it without the menu closing.
function NavigationMenuPopup({
  className,
  children,
  side,
  align = 'start',
  sideOffset = 8,
  alignOffset,
  ...props
}: NavigationMenuPopupProps) {
  return (
    <Primitive.Portal data-slot="navigation-menu-portal">
      <Primitive.Positioner
        data-slot="navigation-menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className={cn(
          'z-(--dhatu-layer-overlay) h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)',
          'transition-[top,left,right,bottom] duration-(--dhatu-duration) ease-out motion-reduce:transition-none data-instant:transition-none',
          "before:absolute before:content-['']",
          'data-[side=bottom]:before:inset-x-0 data-[side=bottom]:before:-top-3 data-[side=bottom]:before:h-3',
          'data-[side=top]:before:inset-x-0 data-[side=top]:before:-bottom-3 data-[side=top]:before:h-3',
          'data-[side=left]:before:inset-y-0 data-[side=left]:before:-right-3 data-[side=left]:before:w-3',
          'data-[side=right]:before:inset-y-0 data-[side=right]:before:-left-3 data-[side=right]:before:w-3',
        )}
      >
        <Primitive.Popup
          data-slot="navigation-menu-popup"
          {...props}
          className={cn(
            'relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg border border-border bg-popover text-popover-foreground shadow-md',
            'transition-[opacity,scale,width,height] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
            className,
          )}
        >
          {children}
          <Primitive.Viewport
            data-slot="navigation-menu-viewport"
            className="relative size-full overflow-hidden rounded-[inherit]"
          />
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  type NavigationMenuContentProps,
  NavigationMenuItem,
  type NavigationMenuItemProps,
  NavigationMenuLink,
  type NavigationMenuLinkProps,
  NavigationMenuList,
  type NavigationMenuListProps,
  NavigationMenuPopup,
  type NavigationMenuPopupProps,
  type NavigationMenuProps,
  NavigationMenuTrigger,
  type NavigationMenuTriggerProps,
};

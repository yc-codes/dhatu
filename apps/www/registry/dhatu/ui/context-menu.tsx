import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import type { ComponentProps } from 'react';
import {
  MenuCheckboxItem,
  type MenuCheckboxItemProps,
  MenuGroup,
  MenuGroupLabel,
  type MenuGroupLabelProps,
  type MenuGroupProps,
  MenuItem,
  type MenuItemProps,
  MenuPopup,
  type MenuPopupProps,
  MenuRadioGroup,
  type MenuRadioGroupProps,
  MenuRadioItem,
  type MenuRadioItemProps,
  MenuSeparator,
  type MenuSeparatorProps,
  MenuShortcut,
} from '@/registry/dhatu/ui/menu';

// Base UI builds a context menu from the Menu parts: only the root and the trigger differ. Every
// other part here is the Menu part under its own `data-slot`, so the two always look the same.
const ContextMenu = ContextMenuPrimitive.Root;

type ContextMenuTriggerProps = ContextMenuPrimitive.Trigger.Props;

// The area that opens the menu on right click or long press. It has no styles of its own.
function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}

type ContextMenuPopupProps = MenuPopupProps;

// Without a `side` the popup opens at the pointer, so it takes Base UI's pointer offsets (the first
// item lands level with the pointer) in place of Menu's gap from its trigger.
function ContextMenuPopup({
  side,
  sideOffset = side ? 4 : -5,
  alignOffset = side ? 0 : 2,
  ...props
}: ContextMenuPopupProps) {
  return (
    <MenuPopup
      data-slot="context-menu-popup"
      side={side}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      {...props}
    />
  );
}

type ContextMenuItemProps = MenuItemProps;

function ContextMenuItem(props: ContextMenuItemProps) {
  return <MenuItem data-slot="context-menu-item" {...props} />;
}

type ContextMenuCheckboxItemProps = MenuCheckboxItemProps;

function ContextMenuCheckboxItem(props: ContextMenuCheckboxItemProps) {
  return <MenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
}

type ContextMenuRadioGroupProps = MenuRadioGroupProps;

function ContextMenuRadioGroup(props: ContextMenuRadioGroupProps) {
  return <MenuRadioGroup data-slot="context-menu-radio-group" {...props} />;
}

type ContextMenuRadioItemProps = MenuRadioItemProps;

function ContextMenuRadioItem(props: ContextMenuRadioItemProps) {
  return <MenuRadioItem data-slot="context-menu-radio-item" {...props} />;
}

type ContextMenuGroupProps = MenuGroupProps;

function ContextMenuGroup(props: ContextMenuGroupProps) {
  return <MenuGroup data-slot="context-menu-group" {...props} />;
}

type ContextMenuGroupLabelProps = MenuGroupLabelProps;

function ContextMenuGroupLabel(props: ContextMenuGroupLabelProps) {
  return <MenuGroupLabel data-slot="context-menu-group-label" {...props} />;
}

type ContextMenuSeparatorProps = MenuSeparatorProps;

function ContextMenuSeparator(props: ContextMenuSeparatorProps) {
  return <MenuSeparator data-slot="context-menu-separator" {...props} />;
}

function ContextMenuShortcut(props: ComponentProps<'span'>) {
  return <MenuShortcut data-slot="context-menu-shortcut" {...props} />;
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  type ContextMenuCheckboxItemProps,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  type ContextMenuGroupLabelProps,
  type ContextMenuGroupProps,
  ContextMenuItem,
  type ContextMenuItemProps,
  ContextMenuPopup,
  type ContextMenuPopupProps,
  ContextMenuRadioGroup,
  type ContextMenuRadioGroupProps,
  ContextMenuRadioItem,
  type ContextMenuRadioItemProps,
  ContextMenuSeparator,
  type ContextMenuSeparatorProps,
  ContextMenuShortcut,
  ContextMenuTrigger,
  type ContextMenuTriggerProps,
};

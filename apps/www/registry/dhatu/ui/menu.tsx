import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const Menu = MenuPrimitive.Root;

type MenuTriggerProps = MenuPrimitive.Trigger.Props;

function MenuTrigger(props: MenuTriggerProps) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
}

type MenuPopupProps = MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;

// Portal, Positioner and Popup in one part, used for a menu and for a submenu alike. The placement
// props go to the positioner; everything else to the popup.
function MenuPopup({ className, side, align = 'start', sideOffset = 4, alignOffset, ...props }: MenuPopupProps) {
  return (
    <MenuPrimitive.Portal data-slot="menu-portal">
      <MenuPrimitive.Positioner
        data-slot="menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <MenuPrimitive.Popup
          data-slot="menu-popup"
          {...props}
          className={cn(
            'max-h-(--available-height) max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) overflow-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md',
            'transition-[opacity,scale] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
            className,
          )}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

// `intent` sets three local colours, as Badge does: the highlight behind the item (--menu-item), the
// text on that highlight (--menu-item-fg) and the text at rest (--menu-item-ink). Every kind of item
// shares this one class list, so a checkbox item or a submenu trigger lines up with a plain item.
const menuItemVariants = cva(
  [
    'flex cursor-default items-center gap-2 rounded-sm px-3 py-2 text-(--menu-item-ink) select-none',
    typeScale.label,
    'data-highlighted:bg-(--menu-item) data-highlighted:text-(--menu-item-fg)',
    'data-popup-open:bg-(--menu-item) data-popup-open:text-(--menu-item-fg)',
    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      intent: {
        neutral:
          '[--menu-item:var(--accent)] [--menu-item-fg:var(--accent-foreground)] [--menu-item-ink:var(--popover-foreground)]',
        destructive:
          '[--menu-item:color-mix(in_oklab,var(--destructive)_10%,transparent)] [--menu-item-fg:var(--destructive)] [--menu-item-ink:var(--destructive)]',
      },
    },
    defaultVariants: {
      intent: 'neutral',
    },
  },
);

type MenuItemProps = MenuPrimitive.Item.Props & VariantProps<typeof menuItemVariants>;

function MenuItem({ className, intent, ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item data-slot="menu-item" {...props} className={cn(menuItemVariants({ intent }), className)} />
  );
}

// The indicator stays mounted and is only hidden while unchecked, so it always holds its column
// and the labels of checked and unchecked items line up.
const indicatorClassName = 'flex size-4 shrink-0 items-center justify-center data-unchecked:invisible';

type MenuCheckboxItemProps = MenuPrimitive.CheckboxItem.Props;

function MenuCheckboxItem({ className, children, ...props }: MenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem data-slot="menu-checkbox-item" {...props} className={cn(menuItemVariants(), className)}>
      <MenuPrimitive.CheckboxItemIndicator
        data-slot="menu-checkbox-item-indicator"
        keepMounted
        className={indicatorClassName}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      </MenuPrimitive.CheckboxItemIndicator>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

type MenuRadioGroupProps = MenuPrimitive.RadioGroup.Props;

function MenuRadioGroup(props: MenuRadioGroupProps) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

type MenuRadioItemProps = MenuPrimitive.RadioItem.Props;

function MenuRadioItem({ className, children, ...props }: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem data-slot="menu-radio-item" {...props} className={cn(menuItemVariants(), className)}>
      <MenuPrimitive.RadioItemIndicator
        data-slot="menu-radio-item-indicator"
        keepMounted
        className={indicatorClassName}
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="8" cy="8" r="3" />
        </svg>
      </MenuPrimitive.RadioItemIndicator>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

type MenuGroupProps = MenuPrimitive.Group.Props;

function MenuGroup(props: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

type MenuGroupLabelProps = MenuPrimitive.GroupLabel.Props;

function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-group-label"
      {...props}
      className={cn(typeScale.caption, 'px-3 py-1.5 font-medium text-muted-foreground select-none', className)}
    />
  );
}

type MenuSeparatorProps = MenuPrimitive.Separator.Props;

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator data-slot="menu-separator" {...props} className={cn('my-1 h-px bg-border', className)} />
  );
}

const MenuSubmenu = MenuPrimitive.SubmenuRoot;

type MenuSubmenuTriggerProps = MenuPrimitive.SubmenuTrigger.Props;

function MenuSubmenuTrigger({ className, children, ...props }: MenuSubmenuTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      {...props}
      className={cn(menuItemVariants(), className)}
    >
      {children}
      <svg
        aria-hidden="true"
        className="ms-auto rtl:rotate-180"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 4 4 4-4 4" />
      </svg>
    </MenuPrimitive.SubmenuTrigger>
  );
}

// A key hint at the end of an item. It is decoration: bind the key yourself.
function MenuShortcut({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="menu-shortcut"
      {...props}
      className={cn(typeScale.caption, 'ms-auto ps-4 tracking-widest text-muted-foreground', className)}
    />
  );
}

export {
  Menu,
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
  MenuSubmenu,
  MenuSubmenuTrigger,
  type MenuSubmenuTriggerProps,
  MenuTrigger,
  type MenuTriggerProps,
  menuItemVariants,
};

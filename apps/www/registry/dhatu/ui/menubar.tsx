import { Menubar as MenubarPrimitive } from '@base-ui/react/menubar';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { MenuTrigger, type MenuTriggerProps } from '@/registry/dhatu/ui/menu';

// A bordered bar of menu triggers, framed like an outline Toolbar. `size` sets the text size, which
// the triggers inherit, and their height and padding through two variables that MenubarTrigger
// reads. The trigger heights match Button, Input and the Toolbar size of the same name.
const menubarVariants = cva(
  'inline-flex items-center gap-1 rounded-lg border border-border p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
  {
    variants: {
      size: {
        sm: ['[--menubar-item-h:--spacing(8)] [--menubar-item-px:--spacing(2.5)]', typeScale.label],
        md: ['[--menubar-item-h:--spacing(9)] [--menubar-item-px:--spacing(3)]', typeScale.label],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type MenubarProps = MenubarPrimitive.Props & VariantProps<typeof menubarVariants>;

function Menubar({ className, size, ...props }: MenubarProps) {
  return <MenubarPrimitive data-slot="menubar" {...props} className={cn(menubarVariants({ size }), className)} />;
}

type MenubarTriggerProps = MenuTriggerProps;

// A MenuTrigger with the look of a ToolbarButton: quiet until hovered, and holding the accent fill
// while its menu is open. The menus themselves are the Menu parts, used unchanged.
function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <MenuTrigger
      {...props}
      data-slot="menubar-trigger"
      className={cn(
        'inline-flex h-(--menubar-item-h) shrink-0 items-center justify-center gap-2 rounded-md px-(--menubar-item-px) font-medium whitespace-nowrap text-foreground select-none',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:not-data-popup-open:bg-muted',
        'data-popup-open:bg-accent data-popup-open:text-accent-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

export { Menubar, type MenubarProps, MenubarTrigger, type MenubarTriggerProps, menubarVariants };

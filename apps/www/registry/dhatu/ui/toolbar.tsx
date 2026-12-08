import { Toolbar as Primitive } from '@base-ui/react/toolbar';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the text size, which items inherit, and the item height and padding through two
// variables that ToolbarButton and ToolbarLink read. The heights match Button and Input.
// `ghost` drops the padding along with the border, so the items line up with what is around the bar.
const toolbarVariants = cva('inline-flex flex-wrap items-center gap-1 rounded-lg', {
  variants: {
    variant: {
      outline: 'border border-border p-1',
      ghost: '',
    },
    size: {
      sm: ['[--toolbar-item-h:--spacing(8)] [--toolbar-item-px:--spacing(2.5)]', typeScale.label],
      md: ['[--toolbar-item-h:--spacing(9)] [--toolbar-item-px:--spacing(3)]', typeScale.label],
      lg: ['[--toolbar-item-h:--spacing(11)] [--toolbar-item-px:--spacing(4)]', typeScale.body],
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type ToolbarProps = Primitive.Root.Props & VariantProps<typeof toolbarVariants>;

function Toolbar({ className, variant, size, ...props }: ToolbarProps) {
  return (
    <Primitive.Root data-slot="toolbar" {...props} className={cn(toolbarVariants({ variant, size }), className)} />
  );
}

type ToolbarGroupProps = Primitive.Group.Props;

function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return <Primitive.Group data-slot="toolbar-group" {...props} className={cn('flex items-center gap-1', className)} />;
}

type ToolbarButtonProps = Primitive.Button.Props;

// Quiet until hovered. A pressed toggle (`aria-pressed`) and an open menu trigger
// (`data-popup-open`) hold the accent fill, and hover does not replace it.
function ToolbarButton({ className, ...props }: ToolbarButtonProps) {
  return (
    <Primitive.Button
      data-slot="toolbar-button"
      {...props}
      className={cn(
        'inline-flex h-(--toolbar-item-h) min-w-(--toolbar-item-h) shrink-0 items-center justify-center gap-2 rounded-md px-(--toolbar-item-px) font-medium whitespace-nowrap text-foreground select-none',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:not-aria-pressed:not-data-popup-open:bg-muted',
        'aria-pressed:bg-accent aria-pressed:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type ToolbarLinkProps = Primitive.Link.Props;

function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <Primitive.Link
      data-slot="toolbar-link"
      {...props}
      className={cn(
        'inline-flex h-(--toolbar-item-h) shrink-0 items-center gap-2 rounded-md px-(--toolbar-item-px) font-medium whitespace-nowrap text-foreground',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out hover:bg-muted motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type ToolbarSeparatorProps = Primitive.Separator.Props;

function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="toolbar-separator"
      {...props}
      className={cn('mx-1 h-5 w-px bg-border', className)}
    />
  );
}

export {
  Toolbar,
  ToolbarButton,
  type ToolbarButtonProps,
  ToolbarGroup,
  type ToolbarGroupProps,
  ToolbarLink,
  type ToolbarLinkProps,
  type ToolbarProps,
  ToolbarSeparator,
  type ToolbarSeparatorProps,
  toolbarVariants,
};

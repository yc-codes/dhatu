import { Select as Primitive } from '@base-ui/react/select';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale, typography } from '@/registry/dhatu/lib/foundations';

const Select = Primitive.Root;

// The trigger looks like an Input and shares its heights, so the two line up in a form row.
const selectTriggerVariants = cva(
  [
    'inline-flex min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-transparent text-foreground shadow-xs select-none',
    'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading)',
    'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
    'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
    'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: ['h-control-sm px-2.5', typography.bodySmall],
        md: ['h-control-md px-3', typography.bodySmall],
        lg: ['h-control-lg px-4', typography.body],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type SelectTriggerProps = Primitive.Trigger.Props & VariantProps<typeof selectTriggerVariants>;

function SelectTrigger({ className, size, ...props }: SelectTriggerProps) {
  return (
    <Primitive.Trigger
      data-slot="select-trigger"
      {...props}
      className={cn(selectTriggerVariants({ size }), className)}
    />
  );
}

type SelectValueProps = Primitive.Value.Props;

function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <Primitive.Value
      data-slot="select-value"
      {...props}
      className={cn('min-w-0 truncate data-placeholder:text-muted-foreground', className)}
    />
  );
}

type SelectIconProps = Primitive.Icon.Props;

function SelectIcon({ className, children, ...props }: SelectIconProps) {
  return (
    <Primitive.Icon
      data-slot="select-icon"
      {...props}
      className={cn(
        "flex shrink-0 text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    >
      {children ?? (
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
      )}
    </Primitive.Icon>
  );
}

type SelectListProps = Primitive.List.Props;

function SelectList({ className, ...props }: SelectListProps) {
  return <Primitive.List data-slot="select-list" {...props} className={cn('grid gap-0.5', className)} />;
}

type SelectItemProps = Primitive.Item.Props;

// The end padding is reserved for SelectItemIndicator, so items keep their width when the tick moves.
// The focus ring is inset because the popup scrolls and would clip a ring drawn outside the item.
function SelectItem({ className, ...props }: SelectItemProps) {
  return (
    <Primitive.Item
      data-slot="select-item"
      {...props}
      className={cn(
        typeScale.label,
        'relative flex cursor-default items-center gap-2 rounded-sm py-2 ps-3 pe-8 select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-selected:font-semibold',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type SelectItemTextProps = Primitive.ItemText.Props;

function SelectItemText({ className, ...props }: SelectItemTextProps) {
  return <Primitive.ItemText data-slot="select-item-text" {...props} className={cn('min-w-0', className)} />;
}

type SelectItemIndicatorProps = Primitive.ItemIndicator.Props;

function SelectItemIndicator({ className, children, ...props }: SelectItemIndicatorProps) {
  return (
    <Primitive.ItemIndicator
      data-slot="select-item-indicator"
      {...props}
      className={cn('absolute end-2.5 flex items-center justify-center', className)}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3.5 8.5 3 3 6-7" />
        </svg>
      )}
    </Primitive.ItemIndicator>
  );
}

type SelectGroupProps = Primitive.Group.Props;

function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <Primitive.Group data-slot="select-group" {...props} className={cn('grid gap-0.5', className)} />;
}

type SelectGroupLabelProps = Primitive.GroupLabel.Props;

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <Primitive.GroupLabel
      data-slot="select-group-label"
      {...props}
      className={cn(typeScale.caption, 'px-3 py-1.5 font-medium text-muted-foreground', className)}
    />
  );
}

type SelectSeparatorProps = Primitive.Separator.Props;

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="select-separator"
      {...props}
      className={cn('-mx-1 my-1 h-px bg-border', className)}
    />
  );
}

type SelectPopupProps = Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'> & {
    portalContainer?: Primitive.Portal.Props['container'];
  };

function SelectPopup({
  className,
  side,
  align = 'start',
  sideOffset = 4,
  portalContainer,
  ...props
}: SelectPopupProps) {
  return (
    <Primitive.Portal data-slot="select-portal" container={portalContainer}>
      <Primitive.Positioner
        data-slot="select-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <Primitive.Popup
          data-slot="select-popup"
          {...props}
          className={cn(
            'max-h-(--available-height) max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) overflow-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md',
            'transition-[opacity,scale] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
            'data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100 data-[side=none]:data-starting-style:transition-none data-[side=none]:data-ending-style:transition-none',
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export {
  Select,
  SelectGroup,
  SelectGroupLabel,
  type SelectGroupLabelProps,
  type SelectGroupProps,
  SelectIcon,
  type SelectIconProps,
  SelectItem,
  SelectItemIndicator,
  type SelectItemIndicatorProps,
  type SelectItemProps,
  SelectItemText,
  type SelectItemTextProps,
  SelectList,
  type SelectListProps,
  SelectPopup,
  type SelectPopupProps,
  SelectSeparator,
  type SelectSeparatorProps,
  SelectTrigger,
  type SelectTriggerProps,
  SelectValue,
  type SelectValueProps,
  selectTriggerVariants,
};

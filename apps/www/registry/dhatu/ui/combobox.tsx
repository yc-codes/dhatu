import { Combobox as Primitive } from '@base-ui/react/combobox';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const Combobox = Primitive.Root;

// Neither renders an element. Value exposes the selection, which the chips are drawn from;
// Collection renders the filtered items of one group.
const ComboboxValue = Primitive.Value;
const ComboboxCollection = Primitive.Collection;

type ComboboxInputGroupProps = Primitive.InputGroup.Props;

// Wraps the input so ComboboxClear and ComboboxTrigger can sit over its end edge. While a button is
// mounted the group publishes its width in a variable, and the input adds that to its end padding.
function ComboboxInputGroup({ className, ...props }: ComboboxInputGroupProps) {
  return (
    <Primitive.InputGroup
      data-slot="combobox-input-group"
      {...props}
      className={cn(
        'relative flex w-full min-w-0 items-center',
        'has-data-[slot=combobox-clear]:[--combobox-clear:--spacing(7)] has-data-[slot=combobox-trigger]:[--combobox-trigger:--spacing(7)]',
        className,
      )}
    />
  );
}

// The same look and heights as Input. --combobox-end is the room taken by the buttons, or nothing.
const comboboxInputVariants = cva(
  [
    'w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs',
    '[--combobox-end:calc(var(--combobox-clear,0px)+var(--combobox-trigger,0px))]',
    'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'placeholder:text-muted-foreground pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading)',
    'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
    'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
    'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: ['h-8 ps-2.5 pe-[calc(--spacing(2.5)+var(--combobox-end))]', typeScale.bodySmall],
        md: ['h-9 ps-3 pe-[calc(--spacing(3)+var(--combobox-end))]', typeScale.bodySmall],
        lg: ['h-11 ps-4 pe-[calc(--spacing(4)+var(--combobox-end))]', typeScale.body],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// The native `size` attribute (a width in characters) is replaced by the `size` variant. Set a width with a class.
type ComboboxInputProps = Omit<Primitive.Input.Props, 'size'> & VariantProps<typeof comboboxInputVariants>;

function ComboboxInput({ className, size, ...props }: ComboboxInputProps) {
  return (
    <Primitive.Input data-slot="combobox-input" {...props} className={cn(comboboxInputVariants({ size }), className)} />
  );
}

const inputButtonClass = [
  'absolute inset-y-1 grid max-h-9 w-7 place-items-center rounded-sm text-muted-foreground',
  'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  'hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground',
  'focus-visible:outline-2 focus-visible:outline-ring',
  'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
];

// An icon alone has no name, so the label is required.
type ComboboxClearProps = Primitive.Clear.Props & { 'aria-label': string };

// Shown only while there is a value to clear. It moves over when a ComboboxTrigger sits beside it.
function ComboboxClear({ className, children, ...props }: ComboboxClearProps) {
  return (
    <Primitive.Clear
      data-slot="combobox-clear"
      {...props}
      className={cn(inputButtonClass, 'end-[calc(--spacing(1)+var(--combobox-trigger,0px))]', className)}
    >
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
        </svg>
      )}
    </Primitive.Clear>
  );
}

type ComboboxTriggerProps = Primitive.Trigger.Props & { 'aria-label': string };

function ComboboxTrigger({ className, children, ...props }: ComboboxTriggerProps) {
  return (
    <Primitive.Trigger data-slot="combobox-trigger" {...props} className={cn(inputButtonClass, 'end-1', className)}>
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
    </Primitive.Trigger>
  );
}

// For multiple selection the box is drawn here, around the chips and a bare ComboboxChipsInput.
// It has no focus of its own, so it shows the ring while the input inside it has keyboard focus.
const comboboxChipsVariants = cva(
  [
    'flex w-full min-w-0 cursor-text flex-wrap items-center gap-1 rounded-md border border-input bg-transparent py-1 text-foreground shadow-xs',
    '[--combobox-end:calc(var(--combobox-clear,0px)+var(--combobox-trigger,0px))]',
    'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring',
    'has-[input[data-invalid]]:border-destructive has-[input[data-invalid]:focus-visible]:outline-destructive',
    'has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]:focus-visible]:outline-destructive',
    'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: [
          'min-h-8 ps-1 pe-[calc(--spacing(1)+var(--combobox-end))] [--combobox-chip-h:--spacing(5)]',
          typeScale.bodySmall,
        ],
        md: [
          'min-h-9 ps-1.5 pe-[calc(--spacing(1.5)+var(--combobox-end))] [--combobox-chip-h:--spacing(6)]',
          typeScale.bodySmall,
        ],
        lg: [
          'min-h-11 ps-2.5 pe-[calc(--spacing(2.5)+var(--combobox-end))] [--combobox-chip-h:--spacing(7)]',
          typeScale.body,
        ],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type ComboboxChipsProps = Primitive.Chips.Props & VariantProps<typeof comboboxChipsVariants>;

function ComboboxChips({ className, size, ...props }: ComboboxChipsProps) {
  return (
    <Primitive.Chips data-slot="combobox-chips" {...props} className={cn(comboboxChipsVariants({ size }), className)} />
  );
}

type ComboboxChipProps = Primitive.Chip.Props;

function ComboboxChip({ className, ...props }: ComboboxChipProps) {
  return (
    <Primitive.Chip
      data-slot="combobox-chip"
      {...props}
      className={cn(
        'inline-flex h-(--combobox-chip-h) max-w-full cursor-default items-center gap-0.5 rounded-sm bg-muted ps-2 pe-0.5 text-foreground',
        'focus-visible:outline-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type ComboboxChipRemoveProps = Primitive.ChipRemove.Props & { 'aria-label': string };

function ComboboxChipRemove({ className, children, ...props }: ComboboxChipRemoveProps) {
  return (
    <Primitive.ChipRemove
      data-slot="combobox-chip-remove"
      {...props}
      className={cn(
        'inline-grid size-5 shrink-0 place-items-center rounded-sm text-muted-foreground',
        'transition-[color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
    >
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
        </svg>
      )}
    </Primitive.ChipRemove>
  );
}

type ComboboxChipsInputProps = Omit<Primitive.Input.Props, 'size'>;

// The input used inside ComboboxChips. It has no border, and no outline of its own: the ring is
// drawn by ComboboxChips, and `outline-hidden` keeps an outline in forced-colours mode.
function ComboboxChipsInput({ className, ...props }: ComboboxChipsInputProps) {
  return (
    <Primitive.Input
      data-slot="combobox-chips-input"
      {...props}
      className={cn(
        'h-(--combobox-chip-h) min-w-16 flex-1 bg-transparent px-1.5 text-foreground outline-hidden',
        'placeholder:text-muted-foreground pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading) data-disabled:cursor-not-allowed',
        className,
      )}
    />
  );
}

type ComboboxListProps = Primitive.List.Props;

function ComboboxList({ className, ...props }: ComboboxListProps) {
  return <Primitive.List data-slot="combobox-list" {...props} className={cn('grid gap-0.5', className)} />;
}

type ComboboxItemProps = Primitive.Item.Props;

// The end padding is reserved for ComboboxItemIndicator, so items keep their width when the tick moves.
function ComboboxItem({ className, ...props }: ComboboxItemProps) {
  return (
    <Primitive.Item
      data-slot="combobox-item"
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

type ComboboxItemIndicatorProps = Primitive.ItemIndicator.Props;

function ComboboxItemIndicator({ className, children, ...props }: ComboboxItemIndicatorProps) {
  return (
    <Primitive.ItemIndicator
      data-slot="combobox-item-indicator"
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

type ComboboxGroupProps = Primitive.Group.Props;

function ComboboxGroup({ className, ...props }: ComboboxGroupProps) {
  return <Primitive.Group data-slot="combobox-group" {...props} className={cn('grid gap-0.5', className)} />;
}

type ComboboxGroupLabelProps = Primitive.GroupLabel.Props;

function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabelProps) {
  return (
    <Primitive.GroupLabel
      data-slot="combobox-group-label"
      {...props}
      className={cn(typeScale.caption, 'px-3 py-1.5 font-medium text-muted-foreground', className)}
    />
  );
}

type ComboboxEmptyProps = Primitive.Empty.Props;

function ComboboxEmpty({ className, ...props }: ComboboxEmptyProps) {
  return (
    <Primitive.Empty
      data-slot="combobox-empty"
      {...props}
      className={cn(typeScale.bodySmall, 'px-3 py-2 text-muted-foreground empty:hidden', className)}
    />
  );
}

type ComboboxPopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;

function ComboboxPopup({ className, side, align = 'start', sideOffset = 4, ...props }: ComboboxPopupProps) {
  return (
    <Primitive.Portal data-slot="combobox-portal">
      <Primitive.Positioner
        data-slot="combobox-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <Primitive.Popup
          data-slot="combobox-popup"
          {...props}
          className={cn(
            'max-h-(--available-height) max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) overflow-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md',
            'transition-[opacity,scale] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export {
  Combobox,
  ComboboxChip,
  type ComboboxChipProps,
  ComboboxChipRemove,
  type ComboboxChipRemoveProps,
  ComboboxChips,
  ComboboxChipsInput,
  type ComboboxChipsInputProps,
  type ComboboxChipsProps,
  ComboboxClear,
  type ComboboxClearProps,
  ComboboxCollection,
  ComboboxEmpty,
  type ComboboxEmptyProps,
  ComboboxGroup,
  ComboboxGroupLabel,
  type ComboboxGroupLabelProps,
  type ComboboxGroupProps,
  ComboboxInput,
  ComboboxInputGroup,
  type ComboboxInputGroupProps,
  type ComboboxInputProps,
  ComboboxItem,
  ComboboxItemIndicator,
  type ComboboxItemIndicatorProps,
  type ComboboxItemProps,
  ComboboxList,
  type ComboboxListProps,
  ComboboxPopup,
  type ComboboxPopupProps,
  ComboboxTrigger,
  type ComboboxTriggerProps,
  ComboboxValue,
  comboboxChipsVariants,
  comboboxInputVariants,
};

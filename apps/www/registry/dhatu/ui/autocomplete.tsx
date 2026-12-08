import { Autocomplete as Primitive } from '@base-ui/react/autocomplete';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// The parts and their classes mirror Combobox, so the two fields look the same side by side. The
// difference is the value: here it is the text in the input, and the list only suggests ways to
// finish it. There is nothing selected, so there is no tick, no chips and no button to open the list.
const Autocomplete = Primitive.Root;

// Neither renders an element. Value exposes the typed text; Collection renders the filtered items
// of one group.
const AutocompleteValue = Primitive.Value;
const AutocompleteCollection = Primitive.Collection;

type AutocompleteInputGroupProps = Primitive.InputGroup.Props;

// Wraps the input so AutocompleteClear can sit over its end edge. While the button is mounted the
// group publishes its width in a variable, and the input adds that to its end padding.
function AutocompleteInputGroup({ className, ...props }: AutocompleteInputGroupProps) {
  return (
    <Primitive.InputGroup
      data-slot="autocomplete-input-group"
      {...props}
      className={cn(
        'relative flex w-full min-w-0 items-center',
        'has-data-[slot=autocomplete-clear]:[--autocomplete-clear:--spacing(7)]',
        className,
      )}
    />
  );
}

// The same look and heights as Input. --autocomplete-clear is the room taken by the button, or nothing.
const autocompleteInputVariants = cva(
  [
    'w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs',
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
        sm: ['h-8 ps-2.5 pe-[calc(--spacing(2.5)+var(--autocomplete-clear,0px))]', typeScale.bodySmall],
        md: ['h-9 ps-3 pe-[calc(--spacing(3)+var(--autocomplete-clear,0px))]', typeScale.bodySmall],
        lg: ['h-11 ps-4 pe-[calc(--spacing(4)+var(--autocomplete-clear,0px))]', typeScale.body],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// The native `size` attribute (a width in characters) is replaced by the `size` variant. Set a width with a class.
type AutocompleteInputProps = Omit<Primitive.Input.Props, 'size'> & VariantProps<typeof autocompleteInputVariants>;

function AutocompleteInput({ className, size, ...props }: AutocompleteInputProps) {
  return (
    <Primitive.Input
      data-slot="autocomplete-input"
      {...props}
      className={cn(autocompleteInputVariants({ size }), className)}
    />
  );
}

// An icon alone has no name, so the label is required.
type AutocompleteClearProps = Primitive.Clear.Props & { 'aria-label': string };

// Shown only while there is text to clear.
function AutocompleteClear({ className, children, ...props }: AutocompleteClearProps) {
  return (
    <Primitive.Clear
      data-slot="autocomplete-clear"
      {...props}
      className={cn(
        'absolute inset-y-1 end-1 grid max-h-9 w-7 place-items-center rounded-sm text-muted-foreground',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    >
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
        </svg>
      )}
    </Primitive.Clear>
  );
}

type AutocompleteListProps = Primitive.List.Props;

function AutocompleteList({ className, ...props }: AutocompleteListProps) {
  return <Primitive.List data-slot="autocomplete-list" {...props} className={cn('grid gap-0.5', className)} />;
}

type AutocompleteItemProps = Primitive.Item.Props;

function AutocompleteItem({ className, ...props }: AutocompleteItemProps) {
  return (
    <Primitive.Item
      data-slot="autocomplete-item"
      {...props}
      className={cn(
        typeScale.label,
        'relative flex cursor-default items-center gap-2 rounded-sm px-3 py-2 select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type AutocompleteGroupProps = Primitive.Group.Props;

function AutocompleteGroup({ className, ...props }: AutocompleteGroupProps) {
  return <Primitive.Group data-slot="autocomplete-group" {...props} className={cn('grid gap-0.5', className)} />;
}

type AutocompleteGroupLabelProps = Primitive.GroupLabel.Props;

function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps) {
  return (
    <Primitive.GroupLabel
      data-slot="autocomplete-group-label"
      {...props}
      className={cn(typeScale.caption, 'px-3 py-1.5 font-medium text-muted-foreground', className)}
    />
  );
}

type AutocompleteEmptyProps = Primitive.Empty.Props;

function AutocompleteEmpty({ className, ...props }: AutocompleteEmptyProps) {
  return (
    <Primitive.Empty
      data-slot="autocomplete-empty"
      {...props}
      className={cn(typeScale.bodySmall, 'px-3 py-2 text-muted-foreground empty:hidden', className)}
    />
  );
}

type AutocompleteStatusProps = Primitive.Status.Props;

// A polite live region for a list that loads as the user types: "Searching", a result count, an
// error. Keep the part mounted and change its children, or screen readers miss the update.
function AutocompleteStatus({ className, ...props }: AutocompleteStatusProps) {
  return (
    <Primitive.Status
      data-slot="autocomplete-status"
      {...props}
      className={cn(
        typeScale.bodySmall,
        'flex items-center gap-2 px-3 py-2 text-muted-foreground empty:hidden',
        className,
      )}
    />
  );
}

type AutocompletePopupProps = Primitive.Popup.Props & Pick<Primitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>;

// Free text often matches nothing, and nothing is a valid answer here. The popup is hidden while
// the list is empty unless an AutocompleteEmpty or AutocompleteStatus has something to say.
function AutocompletePopup({ className, side, align = 'start', sideOffset = 4, ...props }: AutocompletePopupProps) {
  return (
    <Primitive.Portal data-slot="autocomplete-portal">
      <Primitive.Positioner
        data-slot="autocomplete-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <Primitive.Popup
          data-slot="autocomplete-popup"
          {...props}
          className={cn(
            'max-h-(--available-height) max-w-(--available-width) min-w-(--anchor-width) origin-(--transform-origin) overflow-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md',
            'transition-[opacity,scale] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
            'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
            'data-empty:not-has-[[data-slot=autocomplete-empty]:not(:empty),[data-slot=autocomplete-status]:not(:empty)]:hidden',
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export {
  Autocomplete,
  AutocompleteClear,
  type AutocompleteClearProps,
  AutocompleteCollection,
  AutocompleteEmpty,
  type AutocompleteEmptyProps,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  type AutocompleteGroupLabelProps,
  type AutocompleteGroupProps,
  AutocompleteInput,
  AutocompleteInputGroup,
  type AutocompleteInputGroupProps,
  type AutocompleteInputProps,
  AutocompleteItem,
  type AutocompleteItemProps,
  AutocompleteList,
  type AutocompleteListProps,
  AutocompletePopup,
  type AutocompletePopupProps,
  AutocompleteStatus,
  type AutocompleteStatusProps,
  AutocompleteValue,
  autocompleteInputVariants,
};

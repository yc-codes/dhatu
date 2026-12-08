import { NumberField as Primitive } from '@base-ui/react/number-field';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// `size` sets three variables on the root; the input and both buttons read them, so one prop sizes
// the whole row. Heights match Input and Button.
const numberFieldVariants = cva('inline-flex flex-col', {
  variants: {
    size: {
      sm: '[--number-field-h:--spacing(8)] [--number-field-px:--spacing(2.5)] [--number-field-text:var(--dhatu-body-small)]',
      md: '[--number-field-h:--spacing(9)] [--number-field-px:--spacing(3)] [--number-field-text:var(--dhatu-body-small)]',
      lg: '[--number-field-h:--spacing(11)] [--number-field-px:--spacing(4)] [--number-field-text:var(--dhatu-body)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type NumberFieldProps = Primitive.Root.Props & VariantProps<typeof numberFieldVariants>;

function NumberField({ className, size, ...props }: NumberFieldProps) {
  return (
    <Primitive.Root data-slot="number-field" {...props} className={cn(numberFieldVariants({ size }), className)} />
  );
}

type NumberFieldGroupProps = Primitive.Group.Props;

function NumberFieldGroup({ className, ...props }: NumberFieldGroupProps) {
  return (
    <Primitive.Group
      data-slot="number-field-group"
      {...props}
      className={cn('inline-flex items-center gap-1', className)}
    />
  );
}

type NumberFieldInputProps = Primitive.Input.Props;

function NumberFieldInput({ className, ...props }: NumberFieldInputProps) {
  return (
    <Primitive.Input
      data-slot="number-field-input"
      {...props}
      className={cn(
        'h-(--number-field-h) w-24 min-w-0 rounded-md border border-input bg-transparent px-(--number-field-px) text-center text-(length:--number-field-text) text-foreground tabular-nums shadow-xs',
        'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'placeholder:text-muted-foreground pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading)',
        'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
        'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
        'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    />
  );
}

// Square at rest, so an icon sits in the middle. A text label makes the button wider.
const stepButtonClass = [
  'inline-flex h-(--number-field-h) min-w-(--number-field-h) shrink-0 items-center justify-center rounded-md border border-input bg-transparent px-2 text-(length:--number-field-text) text-foreground shadow-xs select-none',
  'transition-[background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  'hover:not-data-disabled:bg-muted',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
];

type NumberFieldDecrementProps = Primitive.Decrement.Props;

function NumberFieldDecrement({ className, children, ...props }: NumberFieldDecrementProps) {
  return (
    <Primitive.Decrement data-slot="number-field-decrement" {...props} className={cn(stepButtonClass, className)}>
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3.5 8h9" strokeLinecap="round" />
        </svg>
      )}
    </Primitive.Decrement>
  );
}

type NumberFieldIncrementProps = Primitive.Increment.Props;

function NumberFieldIncrement({ className, children, ...props }: NumberFieldIncrementProps) {
  return (
    <Primitive.Increment data-slot="number-field-increment" {...props} className={cn(stepButtonClass, className)}>
      {children ?? (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 3.5v9M3.5 8h9" strokeLinecap="round" />
        </svg>
      )}
    </Primitive.Increment>
  );
}

export {
  NumberField,
  NumberFieldDecrement,
  type NumberFieldDecrementProps,
  NumberFieldGroup,
  type NumberFieldGroupProps,
  NumberFieldIncrement,
  type NumberFieldIncrementProps,
  NumberFieldInput,
  type NumberFieldInputProps,
  type NumberFieldProps,
  numberFieldVariants,
};

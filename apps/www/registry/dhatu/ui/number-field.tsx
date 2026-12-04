import { NumberField as Primitive } from '@base-ui/react/number-field';
import { cn } from '@/lib/utils';

function NumberField({ className, ...props }: Primitive.Root.Props) {
  return <Primitive.Root data-slot="number-field" {...props} className={cn('inline-flex flex-col', className)} />;
}

function NumberFieldGroup({ className, ...props }: Primitive.Group.Props) {
  return (
    <Primitive.Group
      data-slot="number-field-group"
      {...props}
      className={cn('inline-flex items-center gap-1', className)}
    />
  );
}

function NumberFieldInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      data-slot="number-field-input"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring w-24 text-center tabular-nums',
        className,
      )}
    />
  );
}

function NumberFieldDecrement({ className, ...props }: Primitive.Decrement.Props) {
  return (
    <Primitive.Decrement
      data-slot="number-field-decrement"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function NumberFieldIncrement({ className, ...props }: Primitive.Increment.Props) {
  return (
    <Primitive.Increment
      data-slot="number-field-increment"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput };

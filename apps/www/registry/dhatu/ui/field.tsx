import { Field as FieldPrimitive } from '@base-ui/react/field';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';

type FieldProps = FieldPrimitive.Root.Props;

function Field({ className, ...props }: FieldProps) {
  return (
    <FieldPrimitive.Root data-slot="field" {...props} className={cn('flex w-full flex-col gap-field-gap', className)} />
  );
}

type FieldLabelProps = FieldPrimitive.Label.Props;

function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      {...props}
      className={cn(
        typography.label,
        'flex w-fit items-center gap-2 text-foreground select-none',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    />
  );
}

type FieldDescriptionProps = FieldPrimitive.Description.Props;

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      {...props}
      className={cn(typography.bodySmall, 'text-muted-foreground', className)}
    />
  );
}

type FieldErrorProps = FieldPrimitive.Error.Props;

function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      {...props}
      className={cn(typography.bodySmall, 'text-destructive', className)}
    />
  );
}

export {
  Field,
  FieldDescription,
  type FieldDescriptionProps,
  FieldError,
  type FieldErrorProps,
  FieldLabel,
  type FieldLabelProps,
  type FieldProps,
};

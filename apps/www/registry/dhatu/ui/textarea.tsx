import { Field as FieldPrimitive } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type TextareaProps = ComponentProps<'textarea'> & {
  /** Called with the new value on every change. */
  onValueChange?: FieldPrimitive.Control.Props['onValueChange'];
};

// Base UI has no textarea part. Rendering Field.Control as a <textarea> gives it the same label,
// description and validation wiring an Input gets inside a Field, and it still works on its own.
function Textarea({ className, ...props }: TextareaProps) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea />}
      {...(props as FieldPrimitive.Control.Props)}
      className={cn(
        'field-sizing-content min-h-20 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground shadow-xs',
        'transition-[border-color] duration-150 ease-out motion-reduce:transition-none',
        'placeholder:text-muted-foreground pointer-coarse:text-base',
        'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
        'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
        'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    />
  );
}

export { Textarea, type TextareaProps };

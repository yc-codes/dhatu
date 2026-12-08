import { Field as FieldPrimitive } from '@base-ui/react/field';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Padding and text size follow Input's scale. Text is 16px on touch devices at every size, as in Input.
const textareaVariants = cva(
  [
    'field-sizing-content w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs',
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
        sm: ['min-h-16 px-2.5 py-1.5', typeScale.bodySmall],
        md: ['min-h-20 px-3 py-2', typeScale.bodySmall],
        lg: ['min-h-24 px-4 py-2.5', typeScale.body],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type TextareaProps = ComponentProps<'textarea'> &
  VariantProps<typeof textareaVariants> & {
    /** Called with the new value on every change. */
    onValueChange?: FieldPrimitive.Control.Props['onValueChange'];
  };

// Base UI has no textarea part. Rendering Field.Control as a <textarea> gives it the same label,
// description and validation wiring an Input gets inside a Field, and it still works on its own.
function Textarea({ className, size, ...props }: TextareaProps) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea />}
      {...(props as FieldPrimitive.Control.Props)}
      className={cn(textareaVariants({ size }), className)}
    />
  );
}

export { Textarea, type TextareaProps, textareaVariants };

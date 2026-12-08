import { Input as InputPrimitive } from '@base-ui/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';

// Heights match Button, so an input and a button of the same size line up in a row.
// Text is 16px on touch devices at every size: iOS zooms the page when a smaller field is focused.
const inputVariants = cva(
  [
    'w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs',
    'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'placeholder:text-muted-foreground pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading)',
    'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
    'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
    'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50',
    'file:inline-flex file:h-full file:items-center file:border-0 file:bg-transparent file:pe-3 file:font-medium file:text-foreground',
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

// The native `size` attribute (a width in characters) is replaced by the `size` variant. Set a width with a class.
type InputProps = Omit<InputPrimitive.Props, 'size'> & VariantProps<typeof inputVariants>;

function Input({ className, size, ...props }: InputProps) {
  return <InputPrimitive data-slot="input" {...props} className={cn(inputVariants({ size }), className)} />;
}

export { Input, type InputProps, inputVariants };

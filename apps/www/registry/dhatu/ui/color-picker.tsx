import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// Heights match Input and Button, so the swatch lines up with the controls beside it.
const colorPickerVariants = cva(
  [
    'shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-1 shadow-xs',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'aria-invalid:border-destructive',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 w-12',
        md: 'h-9 w-14',
        lg: 'h-11 w-16',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// The native `size` attribute does nothing on a colour input, so the `size` variant takes its name.
type ColorPickerProps = Omit<ComponentProps<'input'>, 'type' | 'size'> & VariantProps<typeof colorPickerVariants>;

function ColorPicker({ className, size, ...props }: ColorPickerProps) {
  return (
    <input data-slot="color-picker" {...props} type="color" className={cn(colorPickerVariants({ size }), className)} />
  );
}

export { ColorPicker, type ColorPickerProps, colorPickerVariants };

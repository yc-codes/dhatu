import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// Heights match Input and Button. The browser's own button fills the height and takes the size's padding.
const filePickerVariants = cva(
  [
    'block w-full min-w-0 overflow-hidden rounded-md border border-input bg-transparent text-foreground shadow-xs',
    'transition-[border-color] duration-150 ease-out motion-reduce:transition-none',
    'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
    'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'file:me-3 file:h-full file:border-0 file:border-e file:border-input file:bg-muted file:font-medium file:text-foreground',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 text-sm file:px-2.5',
        md: 'h-9 text-sm file:px-3',
        lg: 'h-11 text-base file:px-4',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

// The native `size` attribute (a width in characters) is replaced by the `size` variant. Set a width with a class.
type FilePickerProps = Omit<ComponentProps<'input'>, 'type' | 'size'> & VariantProps<typeof filePickerVariants>;

function FilePicker({ className, size, ...props }: FilePickerProps) {
  return (
    <input data-slot="file-picker" {...props} type="file" className={cn(filePickerVariants({ size }), className)} />
  );
}

export { FilePicker, type FilePickerProps, filePickerVariants };

import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const spinnerVariants = cva('shrink-0 motion-safe:animate-spin', {
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type SpinnerProps = ComponentProps<'svg'> & VariantProps<typeof spinnerVariants>;

// The same drawing Button shows while `loading`. It is painted in `currentColor`.
function Spinner({ className, size, ...props }: SpinnerProps) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
      className={cn(spinnerVariants({ size }), className)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export { Spinner, type SpinnerProps, spinnerVariants };

import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// The fill is part of each shape, not the base: a text skeleton's box is a full line tall, so
// stacked lines take exactly the room the loaded text will, and only a bar inside it is painted.
const skeletonVariants = cva('animate-pulse motion-reduce:animate-none', {
  variants: {
    shape: {
      block: 'rounded-md bg-muted',
      text: 'flex h-[1lh] w-full items-center before:h-[1em] before:flex-1 before:rounded-sm before:bg-muted',
      circle: 'aspect-square shrink-0 rounded-full bg-muted',
    },
  },
  defaultVariants: {
    shape: 'block',
  },
});

type SkeletonProps = ComponentProps<'div'> & VariantProps<typeof skeletonVariants>;

function Skeleton({ className, shape, ...props }: SkeletonProps) {
  return (
    <div data-slot="skeleton" aria-hidden="true" {...props} className={cn(skeletonVariants({ shape }), className)} />
  );
}

export { Skeleton, type SkeletonProps, skeletonVariants };

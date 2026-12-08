import { Avatar as Primitive } from '@base-ui/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// The text size is set on the root with the box size, so the fallback's initials scale with it.
const avatarVariants = cva(
  'inline-flex shrink-0 items-center justify-center overflow-hidden bg-muted text-muted-foreground',
  {
    variants: {
      size: {
        sm: ['size-7', typeScale.caption],
        md: ['size-9', typeScale.label],
        lg: ['size-11', typeScale.body],
        xl: 'size-14 text-lg',
      },
      shape: {
        circle: 'rounded-full',
        square: 'rounded-md',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'circle',
    },
  },
);

type AvatarProps = Primitive.Root.Props & VariantProps<typeof avatarVariants>;

function Avatar({ className, size, shape, ...props }: AvatarProps) {
  return <Primitive.Root data-slot="avatar" {...props} className={cn(avatarVariants({ size, shape }), className)} />;
}

type AvatarImageProps = Primitive.Image.Props;

function AvatarImage({ className, ...props }: AvatarImageProps) {
  return <Primitive.Image data-slot="avatar-image" {...props} className={cn('size-full object-cover', className)} />;
}

type AvatarFallbackProps = Primitive.Fallback.Props;

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return <Primitive.Fallback data-slot="avatar-fallback" {...props} className={cn('font-medium', className)} />;
}

type AvatarGroupProps = ComponentProps<'div'>;

// Each avatar gets a ring in the card surface colour, which reads as a gap between the overlapping shapes.
function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      {...props}
      className={cn(
        'flex w-fit items-center -space-x-1 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-card',
        className,
      )}
    />
  );
}

export {
  Avatar,
  AvatarFallback,
  type AvatarFallbackProps,
  AvatarGroup,
  type AvatarGroupProps,
  AvatarImage,
  type AvatarImageProps,
  type AvatarProps,
  avatarVariants,
};

import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets one padding variable on the root. The header, content and footer all read it, so the
// parts stay aligned with each other at every size.
const cardVariants = cva('w-full rounded-xl text-card-foreground', {
  variants: {
    variant: {
      outline: 'border border-border bg-card shadow-xs',
      elevated: 'bg-card shadow-md',
      soft: 'bg-muted',
      ghost: '',
    },
    size: {
      sm: '[--card-pad:--spacing(4)]',
      md: '[--card-pad:--spacing(5)]',
      lg: '[--card-pad:--spacing(6)]',
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type CardProps = ComponentProps<'div'> & VariantProps<typeof cardVariants>;

function Card({ className, variant, size, ...props }: CardProps) {
  return <div data-slot="card" {...props} className={cn(cardVariants({ variant, size }), className)} />;
}

type CardHeaderProps = ComponentProps<'div'>;

function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      {...props}
      className={cn(
        'grid gap-x-4 gap-y-1 px-(--card-pad) pt-(--card-pad)',
        'has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto]',
        className,
      )}
    />
  );
}

type CardTitleProps = ComponentProps<'h3'>;

function CardTitle({ className, children, ...props }: CardTitleProps) {
  return (
    <h3 data-slot="card-title" {...props} className={cn('font-medium', className)}>
      {children}
    </h3>
  );
}

type CardDescriptionProps = ComponentProps<'p'>;

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      data-slot="card-description"
      {...props}
      className={cn(typeScale.bodySmall, 'text-muted-foreground', className)}
    />
  );
}

type CardActionProps = ComponentProps<'div'>;

// Sits at the end of the header row, beside the title and description, wherever it is in the markup.
function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      {...props}
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
    />
  );
}

type CardContentProps = ComponentProps<'div'>;

function CardContent({ className, ...props }: CardContentProps) {
  return <div data-slot="card-content" {...props} className={cn('p-(--card-pad)', className)} />;
}

type CardFooterProps = ComponentProps<'div'>;

function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      {...props}
      className={cn('flex flex-wrap items-center gap-2 border-t border-border px-(--card-pad) py-3', className)}
    />
  );
}

export {
  Card,
  CardAction,
  type CardActionProps,
  CardContent,
  type CardContentProps,
  CardDescription,
  type CardDescriptionProps,
  CardFooter,
  type CardFooterProps,
  CardHeader,
  type CardHeaderProps,
  type CardProps,
  CardTitle,
  type CardTitleProps,
  cardVariants,
};

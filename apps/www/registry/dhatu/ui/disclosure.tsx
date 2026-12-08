import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the text size, which the summary and content inherit, and one padding variable.
// `variant` decides where that padding goes: `ghost` has no box to inset from, so it only pads
// vertically and its text lines up with the content around it.
const disclosureVariants = cva('w-full rounded-md border', {
  variants: {
    variant: {
      outline: 'border-border p-(--disclosure-pad)',
      soft: 'border-transparent bg-muted p-(--disclosure-pad)',
      ghost: 'border-transparent py-(--disclosure-pad)',
    },
    size: {
      sm: ['[--disclosure-pad:--spacing(2)]', typeScale.bodySmall],
      md: ['[--disclosure-pad:--spacing(3)]', typeScale.bodySmall],
      lg: ['[--disclosure-pad:--spacing(4)]', typeScale.body],
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type DisclosureProps = ComponentProps<'details'> & VariantProps<typeof disclosureVariants>;

function Disclosure({ className, variant, size, ...props }: DisclosureProps) {
  return <details data-slot="disclosure" {...props} className={cn(disclosureVariants({ variant, size }), className)} />;
}

type DisclosureSummaryProps = ComponentProps<'summary'>;

function DisclosureSummary({ className, ...props }: DisclosureSummaryProps) {
  return (
    <summary
      data-slot="disclosure-summary"
      {...props}
      className={cn(
        'cursor-pointer rounded-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type DisclosureContentProps = ComponentProps<'div'>;

function DisclosureContent({ className, ...props }: DisclosureContentProps) {
  return (
    <div
      data-slot="disclosure-content"
      {...props}
      className={cn('pt-(--disclosure-pad) text-muted-foreground', className)}
    />
  );
}

export {
  Disclosure,
  DisclosureContent,
  type DisclosureContentProps,
  type DisclosureProps,
  DisclosureSummary,
  type DisclosureSummaryProps,
  disclosureVariants,
};

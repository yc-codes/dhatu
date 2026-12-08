import { Accordion as Primitive } from '@base-ui/react/accordion';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the text size, which the trigger and panel inherit, and one variable for their
// vertical padding. `variant` moves the border from the root to each item (`separated`), which a
// variable cannot express, so the root exposes `data-variant` and AccordionItem reads it.
const accordionVariants = cva('group/accordion w-full', {
  variants: {
    variant: {
      outline: 'divide-y divide-border rounded-lg border border-border px-4',
      separated: 'grid gap-2',
      ghost: 'divide-y divide-border',
    },
    size: {
      sm: ['[--accordion-py:--spacing(2)]', typeScale.bodySmall],
      md: ['[--accordion-py:--spacing(3)]', typeScale.bodySmall],
      lg: ['[--accordion-py:--spacing(4)]', typeScale.body],
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type AccordionProps = Primitive.Root.Props & VariantProps<typeof accordionVariants>;

function Accordion({ className, variant = 'outline', size, ...props }: AccordionProps) {
  return (
    <Primitive.Root
      data-slot="accordion"
      data-variant={variant}
      {...props}
      className={cn(accordionVariants({ variant, size }), className)}
    />
  );
}

type AccordionItemProps = Primitive.Item.Props;

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <Primitive.Item
      data-slot="accordion-item"
      {...props}
      className={cn(
        'min-w-0 group-data-[variant=separated]/accordion:rounded-lg group-data-[variant=separated]/accordion:border border-border group-data-[variant=separated]/accordion:px-4',
        className,
      )}
    />
  );
}

type AccordionHeaderProps = Primitive.Header.Props;

function AccordionHeader({ className, ...props }: AccordionHeaderProps) {
  return <Primitive.Header data-slot="accordion-header" {...props} className={cn('m-0', className)} />;
}

type AccordionTriggerProps = Primitive.Trigger.Props;

function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <Primitive.Trigger
      data-slot="accordion-trigger"
      {...props}
      className={cn(
        'group/accordion-trigger flex w-full items-center justify-between gap-3 rounded-sm py-(--accordion-py) text-start font-medium',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    >
      {children}
      <svg
        data-slot="accordion-chevron"
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-(--dhatu-duration) ease-out group-data-panel-open/accordion-trigger:rotate-180 motion-reduce:transition-none"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </Primitive.Trigger>
  );
}

type AccordionPanelProps = Primitive.Panel.Props;

function AccordionPanel({ className, ...props }: AccordionPanelProps) {
  return (
    <Primitive.Panel
      data-slot="accordion-panel"
      {...props}
      className={cn('pb-(--accordion-py) text-muted-foreground', className)}
    />
  );
}

export {
  Accordion,
  AccordionHeader,
  type AccordionHeaderProps,
  AccordionItem,
  type AccordionItemProps,
  AccordionPanel,
  type AccordionPanelProps,
  type AccordionProps,
  AccordionTrigger,
  type AccordionTriggerProps,
  accordionVariants,
};

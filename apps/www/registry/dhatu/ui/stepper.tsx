import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// The list numbers its own steps with a CSS counter, so items never need an index prop.
// `orientation` is mostly geometry, so it is passed down as variables: where the connector line
// sits (--stepper-line-*), and the spacing around the marker. Only the item's flex direction and
// alignment cannot be a variable; StepperItem reads those from `data-orientation`.
const stepperVariants = cva('group/stepper flex [counter-reset:step]', {
  variants: {
    orientation: {
      horizontal: [
        'w-full flex-row [--stepper-gap:--spacing(2)] [--stepper-item-pb:0px] [--stepper-content-pt:0px]',
        '[--stepper-line-h:1px] [--stepper-line-w:auto] [--stepper-line-y:calc(var(--stepper-marker)/2)_auto]',
        '[--stepper-line-x:calc(50%_+_var(--stepper-marker)/2_+_--spacing(2))_calc(-50%_+_var(--stepper-marker)/2_+_--spacing(2))]',
      ],
      vertical: [
        'flex-col [--stepper-gap:--spacing(3)] [--stepper-item-pb:--spacing(6)]',
        // Centres the first line of text on the marker.
        '[--stepper-content-pt:calc((var(--stepper-marker)_-_1lh)/2)]',
        '[--stepper-line-h:auto] [--stepper-line-w:1px] [--stepper-line-x:calc(var(--stepper-marker)/2)_auto]',
        '[--stepper-line-y:calc(var(--stepper-marker)_+_--spacing(1))_--spacing(1)]',
      ],
    },
    size: {
      sm: ['[--stepper-marker:--spacing(6)] [--stepper-description:var(--dhatu-caption)]', typeScale.label],
      md: ['[--stepper-marker:--spacing(8)] [--stepper-description:var(--dhatu-caption)]', typeScale.label],
      lg: ['[--stepper-marker:--spacing(10)] [--stepper-description:var(--dhatu-body-small)]', typeScale.body],
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    size: 'md',
  },
});

type StepperProps = ComponentProps<'ol'> & VariantProps<typeof stepperVariants>;

function Stepper({ className, orientation = 'horizontal', size, ...props }: StepperProps) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      {...props}
      className={cn(stepperVariants({ orientation, size }), className)}
    />
  );
}

// Upcoming and current markers show the step number; a complete marker shows a check instead.
const stepperMarkerVariants = cva(
  [
    'grid size-(--stepper-marker) shrink-0 place-items-center rounded-full border text-[0.85em] leading-none font-medium tabular-nums',
    'transition-[color,background-color,border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  ],
  {
    variants: {
      status: {
        upcoming: 'border-input text-muted-foreground before:content-[counter(step)]',
        current: 'border-primary bg-primary text-primary-foreground before:content-[counter(step)]',
        complete: 'border-transparent bg-primary/10 text-primary',
      },
    },
    defaultVariants: {
      status: 'upcoming',
    },
  },
);

type StepperItemProps = ComponentProps<'li'> & {
  /** Where this step sits relative to the user's progress. */
  status?: 'upcoming' | 'current' | 'complete';
  /** Visually hidden text read before a complete step, so the state is not conveyed by the check alone. */
  completeLabel?: string;
};

function StepperItem({
  className,
  status = 'upcoming',
  completeLabel = 'Completed',
  children,
  ...props
}: StepperItemProps) {
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === 'current' ? 'step' : undefined}
      {...props}
      className={cn(
        'relative flex min-w-0 flex-1 gap-(--stepper-gap) pb-(--stepper-item-pb) [counter-increment:step] last:pb-0',
        'group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:items-center group-data-[orientation=horizontal]/stepper:px-2 group-data-[orientation=horizontal]/stepper:text-center',
        // The connector to the next step. It takes the primary colour once this step is complete.
        'after:absolute after:inset-x-(--stepper-line-x) after:inset-y-(--stepper-line-y) after:h-(--stepper-line-h) after:w-(--stepper-line-w) after:bg-border',
        'last:after:hidden data-[status=complete]:after:bg-primary',
        className,
      )}
    >
      <span data-slot="stepper-marker" aria-hidden="true" className={stepperMarkerVariants({ status })}>
        {status === 'complete' && (
          <svg
            aria-hidden="true"
            className="size-1/2"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
          </svg>
        )}
      </span>
      <div
        data-slot="stepper-content"
        className={cn(
          'grid min-w-0 gap-0.5 pt-(--stepper-content-pt)',
          status === 'upcoming' ? 'text-muted-foreground' : 'text-foreground',
          status === 'current' && 'font-medium',
        )}
      >
        {status === 'complete' && <span className="sr-only">{completeLabel}: </span>}
        {children}
      </div>
    </li>
  );
}

type StepperTitleProps = ComponentProps<'div'>;

function StepperTitle({ className, ...props }: StepperTitleProps) {
  return <div data-slot="stepper-title" {...props} className={cn('font-medium', className)} />;
}

type StepperDescriptionProps = ComponentProps<'div'>;

function StepperDescription({ className, ...props }: StepperDescriptionProps) {
  return (
    <div
      data-slot="stepper-description"
      {...props}
      className={cn('text-(length:--stepper-description) font-normal text-muted-foreground', className)}
    />
  );
}

export {
  Stepper,
  StepperDescription,
  type StepperDescriptionProps,
  StepperItem,
  type StepperItemProps,
  type StepperProps,
  StepperTitle,
  type StepperTitleProps,
  stepperVariants,
};

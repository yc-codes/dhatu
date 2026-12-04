import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// The group styles its direct children, whatever they are: a Button, an Input, a menu trigger.
// Every child after the first drops the border and the corners on the side where it meets its
// neighbour, so two bordered children share one line. The `:not()` selectors outrank a child's own
// `rounded-md` and `border`, so the result does not depend on the order of the generated CSS.
const buttonGroupVariants = cva('isolate inline-flex [&>*:focus-visible]:z-10', {
  variants: {
    orientation: {
      horizontal:
        'flex-row [&>*:not(:first-child)]:rounded-s-none [&>*:not(:first-child)]:border-s-0 [&>*:not(:last-child)]:rounded-e-none',
      vertical:
        'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});

type ButtonGroupProps = ComponentProps<'div'> & VariantProps<typeof buttonGroupVariants>;

function ButtonGroup({ className, orientation, ...props }: ButtonGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring a legend and form semantics a toolbar-like group does not want.
    <div
      data-slot="button-group"
      role="group"
      data-orientation={orientation ?? 'horizontal'}
      {...props}
      className={cn(buttonGroupVariants({ orientation }), className)}
    />
  );
}

type ButtonGroupSeparatorProps = ComponentProps<'span'>;

// Solid and soft buttons have no visible border, so two of them side by side read as one button.
// The separator is a 1px gap that lets the surface behind the group show through. `basis-px` sizes
// it along the group's main axis, so it works in both orientations.
function ButtonGroupSeparator({ className, ...props }: ButtonGroupSeparatorProps) {
  return (
    <span
      data-slot="button-group-separator"
      aria-hidden="true"
      {...props}
      className={cn('shrink-0 basis-px self-stretch', className)}
    />
  );
}

export {
  ButtonGroup,
  type ButtonGroupProps,
  ButtonGroupSeparator,
  type ButtonGroupSeparatorProps,
  buttonGroupVariants,
};

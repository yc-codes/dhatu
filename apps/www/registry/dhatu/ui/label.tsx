import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

type LabelProps = ComponentProps<'label'>;

// FieldLabel's classes, for a control that is not inside a Field. A label cannot read its control's
// state, so it dims through CSS in the three places a selector can reach: when it wraps a disabled
// control, when the control is the next element, and when it follows a control with the `peer` class.
// A label that wraps its control fades only its text, because the control already fades itself.
function Label({ className, ...props }: LabelProps) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is passed as a child or linked with `htmlFor`.
    <label
      data-slot="label"
      {...props}
      className={cn(
        typeScale.label,
        'flex w-fit items-center gap-2 font-medium text-foreground select-none',
        'has-[:disabled]:cursor-not-allowed has-[:disabled]:text-foreground/50',
        'has-[+:disabled,+[data-disabled]]:cursor-not-allowed has-[+:disabled,+[data-disabled]]:opacity-50',
        'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        'peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50',
        className,
      )}
    />
  );
}

export { Label, type LabelProps };

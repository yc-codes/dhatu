import { Fieldset as FieldsetPrimitive } from '@base-ui/react/fieldset';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

type FieldsetProps = FieldsetPrimitive.Root.Props;

// `min-w-0` undoes the browser's `min-inline-size: min-content`, which stops a fieldset from shrinking.
function Fieldset({ className, ...props }: FieldsetProps) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      {...props}
      className={cn('flex w-full min-w-0 flex-col gap-4', className)}
    />
  );
}

type FieldsetLegendProps = FieldsetPrimitive.Legend.Props;

function FieldsetLegend({ className, ...props }: FieldsetLegendProps) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      {...props}
      className={cn(typeScale.body, 'font-medium text-foreground data-disabled:opacity-50', className)}
    />
  );
}

export { Fieldset, FieldsetLegend, type FieldsetLegendProps, type FieldsetProps };

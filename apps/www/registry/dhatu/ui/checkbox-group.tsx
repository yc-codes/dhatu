import { CheckboxGroup as Group } from '@base-ui/react/checkbox-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// The same layout as RadioGroup, so a column of checkboxes and a column of radios line up.
const checkboxGroupVariants = cva('flex', {
  variants: {
    orientation: {
      vertical: 'flex-col gap-2',
      horizontal: 'flex-row flex-wrap gap-x-4 gap-y-2',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

type CheckboxGroupProps = Group.Props & VariantProps<typeof checkboxGroupVariants>;

function CheckboxGroup({ className, orientation, ...props }: CheckboxGroupProps) {
  return (
    <Group
      data-slot="checkbox-group"
      data-orientation={orientation ?? 'vertical'}
      {...props}
      className={cn(checkboxGroupVariants({ orientation }), className)}
    />
  );
}

export { CheckboxGroup, type CheckboxGroupProps, checkboxGroupVariants };

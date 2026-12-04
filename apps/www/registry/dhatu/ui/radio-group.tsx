import { Radio as Primitive } from '@base-ui/react/radio';
import { RadioGroup as Group } from '@base-ui/react/radio-group';
import { cn } from '@/lib/utils';

function RadioGroup<Value>(props: Group.Props<Value>) {
  return <Group data-slot="radio-group" {...props} />;
}
function Radio({ className, ...props }: Omit<Primitive.Root.Props, 'children'>) {
  return (
    <Primitive.Root
      data-slot="radio"
      {...props}
      className={cn(
        'inline-grid size-5 shrink-0 place-items-center rounded-full border border-input data-checked:border-primary data-checked:bg-primary data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      <Primitive.Indicator data-slot="radio-indicator" className="size-2 rounded-full bg-primary-foreground" />
    </Primitive.Root>
  );
}

export { Radio, RadioGroup };

import { Toggle } from '@base-ui/react/toggle';

import { ToggleGroup as Group } from '@base-ui/react/toggle-group';
import { cn } from '@/lib/utils';

function ToggleGroup<Value extends string>({ className, ...props }: Group.Props<Value>) {
  return (
    <Group
      data-slot="toggle-group"
      {...props}
      className={cn(
        'inline-flex flex-wrap gap-1 rounded-lg border p-1 data-[orientation=vertical]:flex-col',
        className,
      )}
    />
  );
}
function ToggleItem({ className, ...props }: Toggle.Props) {
  return (
    <Toggle
      data-slot="toggle-item"
      {...props}
      className={cn(
        'min-h-9 rounded-md px-3 text-sm hover:bg-muted data-pressed:bg-primary data-pressed:text-primary-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { ToggleGroup, ToggleItem };

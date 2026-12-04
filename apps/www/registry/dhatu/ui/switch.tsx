import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cn } from '@/lib/utils';

type SwitchProps = Omit<SwitchPrimitive.Root.Props, 'children'>;

// The thumb changes colour with the track, so it stays visible in both states and both themes
// without a `dark:` override: muted-foreground on input when off, primary-foreground on primary when on.
function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      {...props}
      className={cn(
        'inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-input p-0.5',
        'transition-[background-color] duration-150 ease-out motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-checked:bg-primary',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'size-4 rounded-full bg-muted-foreground',
          'transition-[translate,background-color] duration-150 ease-out motion-reduce:transition-none',
          'data-checked:translate-x-4 data-checked:bg-primary-foreground',
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch, type SwitchProps };

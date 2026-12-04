import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { cn } from '@/lib/utils';

type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, 'children'>;

function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      {...props}
      className={cn(
        'group/checkbox inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-input text-primary-foreground shadow-xs',
        'transition-[background-color,border-color] duration-150 ease-out motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary',
        'data-invalid:border-destructive aria-invalid:border-destructive',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          'flex transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none',
          'data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0',
        )}
      >
        <svg
          aria-hidden="true"
          className="size-3 group-data-indeterminate/checkbox:hidden"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
        </svg>
        <svg
          aria-hidden="true"
          className="hidden size-3 group-data-indeterminate/checkbox:block"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M3 6h6" />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox, type CheckboxProps };

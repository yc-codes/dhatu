import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';

// `intent` picks the colour pair (--btn / --btn-fg); `variant` decides how that pair is painted.
// Keeping the two axes independent means every combination works without compound variants.
// Classes in the base must never conflict with a variant's: `buttonVariants()` is also used on its
// own (for links), where there is no tailwind-merge pass to resolve the conflict.
const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md border whitespace-nowrap select-none',
    'text-(--btn-text) transition-[color,background-color,border-color,box-shadow,scale] duration-(--dhatu-duration) ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'active:not-data-disabled:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100',
    'data-disabled:not-aria-busy:cursor-not-allowed data-disabled:not-aria-busy:opacity-50',
    'aria-busy:cursor-progress aria-busy:text-transparent aria-busy:[&>*:not([data-slot=button-spinner])]:opacity-0',
    '[&>[data-icon=inline-start]]:-ms-1 [&>[data-icon=inline-end]]:-me-1',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        solid:
          '[--btn-text:var(--btn-fg)] border-transparent bg-(--btn) shadow-xs hover:not-data-disabled:bg-(--btn)/90',
        soft: '[--btn-text:var(--btn)] border-transparent bg-(--btn)/10 hover:not-data-disabled:bg-(--btn)/16',
        outline: '[--btn-text:var(--btn)] border-(--btn)/25 hover:not-data-disabled:bg-(--btn)/8',
        ghost: '[--btn-text:var(--btn)] border-transparent hover:not-data-disabled:bg-(--btn)/10',
        link: '[--btn-text:var(--btn)] border-transparent underline-offset-4 hover:not-data-disabled:underline',
      },
      intent: {
        primary: '[--btn:var(--primary)] [--btn-fg:var(--primary-foreground)]',
        neutral: '[--btn:var(--foreground)] [--btn-fg:var(--background)]',
        destructive: '[--btn:var(--destructive)] [--btn-fg:var(--destructive-foreground)]',
        success: '[--btn:var(--success)] [--btn-fg:var(--success-foreground)]',
      },
      size: {
        sm: ['h-control-sm gap-1.5 px-3', typography.label],
        md: ['h-control-md px-4', typography.label],
        lg: ['h-control-lg px-6', cn(typography.body, 'font-medium')],
      },
    },
    defaultVariants: {
      variant: 'solid',
      intent: 'primary',
      size: 'md',
    },
  },
);

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /**
     * Shows a spinner and blocks interaction while an async action runs.
     * The button keeps its width, its focus and its accessible name.
     */
    loading?: boolean;
  };

function Button({ className, variant, intent, size, loading = false, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      {...props}
      className={cn(buttonVariants({ variant, intent, size }), className)}
      // Props are set here only while loading. A Button passed to another part's `render` prop
      // (`<DialogTrigger render={<Button />}>`) receives `children` and `disabled` from that part,
      // and a value set here, even an empty one, would replace them when rendered on the server.
      {...(loading && {
        'aria-busy': true,
        disabled: true,
        focusableWhenDisabled: props.focusableWhenDisabled ?? true,
        children: (
          <>
            {props.children}
            <span
              data-slot="button-spinner"
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center text-(--btn-text)"
            >
              <svg
                aria-hidden="true"
                className="animate-spin motion-reduce:animate-none"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </>
        ),
      })}
    />
  );
}

export { Button, type ButtonProps, buttonVariants };

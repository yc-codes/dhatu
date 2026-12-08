'use client';
import { Toast as Primitive } from '@base-ui/react/toast';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';

const ToastProvider = Primitive.Provider;
const useToastManager = Primitive.useToastManager;

const toastViewportVariants = cva('fixed z-(--dhatu-layer-overlay) grid w-80 max-w-[calc(100vw-2rem)] gap-2', {
  variants: {
    position: {
      'top-start': 'start-4 top-4',
      'top-center': 'inset-x-0 top-4 mx-auto',
      'top-end': 'end-4 top-4',
      'bottom-start': 'start-4 bottom-4',
      'bottom-center': 'inset-x-0 bottom-4 mx-auto',
      'bottom-end': 'end-4 bottom-4',
    },
  },
  defaultVariants: {
    position: 'bottom-end',
  },
});

type ToastPosition = NonNullable<VariantProps<typeof toastViewportVariants>['position']>;

// A toast is swiped away towards the screen edge it sits against.
const swipeDirections: Record<ToastPosition, Primitive.Root.Props['swipeDirection']> = {
  'top-start': ['up', 'left'],
  'top-center': ['up'],
  'top-end': ['up', 'right'],
  'bottom-start': ['down', 'left'],
  'bottom-center': ['down'],
  'bottom-end': ['down', 'right'],
};

type ToastViewportProps = Primitive.Viewport.Props &
  VariantProps<typeof toastViewportVariants> & {
    /** The accessible name of each toast's close button. */
    dismissLabel?: string;
  };

function ToastViewport({ dismissLabel = 'Dismiss', position, className, ...props }: ToastViewportProps) {
  const { toasts } = useToastManager();
  return (
    <Primitive.Portal data-slot="toast-portal">
      <Primitive.Viewport
        data-slot="toast-viewport"
        data-position={position ?? 'bottom-end'}
        {...props}
        className={cn(toastViewportVariants({ position }), className)}
      >
        {toasts.map((toast) => (
          <Primitive.Root
            data-slot="toast"
            key={toast.id}
            toast={toast}
            swipeDirection={swipeDirections[position ?? 'bottom-end']}
            className={cn(
              'relative overflow-hidden rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-md',
              // The toast's `type` is shown as a bar on the leading edge (--toast), so the text keeps
              // its neutral colours and its contrast. `error` is the type `promise()` sets on rejection.
              '[--toast:transparent] before:absolute before:inset-y-0 before:start-0 before:w-1 before:bg-(--toast)',
              'data-[type=primary]:[--toast:var(--primary)] data-[type=success]:[--toast:var(--success)]',
              'data-[type=warning]:[--toast:var(--warning)] data-[type=destructive]:[--toast:var(--destructive)]',
              'data-[type=error]:[--toast:var(--destructive)]',
              'translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y)',
              'transition-[opacity,translate,scale,transform] duration-(--dhatu-duration-enter) ease-(--dhatu-ease-enter) data-ending-style:duration-(--dhatu-duration-exit) motion-reduce:transition-none',
              (position ?? 'bottom-end').startsWith('top')
                ? 'motion-safe:data-starting-style:transform-[translateY(-4px)] motion-safe:data-ending-style:transform-[translateY(-4px)]'
                : 'motion-safe:data-starting-style:transform-[translateY(4px)] motion-safe:data-ending-style:transform-[translateY(4px)]',
              'motion-safe:data-starting-style:scale-[0.97] motion-safe:data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-limited:hidden data-starting-style:opacity-0 data-swiping:transition-none',
            )}
          >
            <Primitive.Content data-slot="toast-content" className="flex items-center gap-3">
              <div className="grid min-w-0 flex-1 gap-0.5">
                <Primitive.Title data-slot="toast-title" className={cn(typeScale.label, 'font-semibold')} />
                <Primitive.Description
                  data-slot="toast-description"
                  className={cn(typeScale.bodySmall, 'text-muted-foreground')}
                />
              </div>
              {/* Renders nothing unless the toast was added with `actionProps`. */}
              <Primitive.Action
                data-slot="toast-action"
                className={buttonVariants({ variant: 'outline', intent: 'neutral', size: 'sm' })}
              />
              <Primitive.Close
                data-slot="toast-close"
                aria-label={dismissLabel}
                className={cn(
                  'inline-grid size-6 shrink-0 place-items-center self-start rounded-sm text-muted-foreground',
                  'transition-[color] duration-(--dhatu-duration) ease-out hover:text-foreground motion-reduce:transition-none',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                )}
              >
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </Primitive.Close>
            </Primitive.Content>
          </Primitive.Root>
        ))}
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}

export {
  type ToastPosition,
  ToastProvider,
  ToastViewport,
  type ToastViewportProps,
  toastViewportVariants,
  useToastManager,
};

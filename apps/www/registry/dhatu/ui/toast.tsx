'use client';
import { Toast as Primitive } from '@base-ui/react/toast';
import { cn } from '@/lib/utils';

const ToastProvider = Primitive.Provider;
const useToastManager = Primitive.useToastManager;
function ToastViewport({
  dismissLabel = 'Dismiss',
  className,
  ...props
}: Primitive.Viewport.Props & { dismissLabel?: string }) {
  const { toasts } = useToastManager();
  return (
    <Primitive.Portal data-slot="toast-portal">
      <Primitive.Viewport
        data-slot="toast-viewport"
        {...props}
        className={cn('fixed end-4 bottom-4 z-50 grid w-80 max-w-[calc(100vw-2rem)] gap-2', className)}
      >
        {toasts.map((toast) => (
          <Primitive.Root
            data-slot="toast"
            key={toast.id}
            toast={toast}
            className="rounded-lg border border-border bg-popover text-popover-foreground shadow-md p-3"
          >
            <Primitive.Content data-slot="toast-content" className="flex items-start justify-between gap-2">
              <div>
                <Primitive.Title data-slot="toast-title" className="text-sm font-semibold" />
                <Primitive.Description data-slot="toast-description" className="text-sm text-muted-foreground" />
              </div>
              <Primitive.Close
                data-slot="toast-close"
                className="rounded-sm px-1 text-sm underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {dismissLabel}
              </Primitive.Close>
            </Primitive.Content>
          </Primitive.Root>
        ))}
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}

export { ToastProvider, ToastViewport, useToastManager };

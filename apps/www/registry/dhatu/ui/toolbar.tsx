import { Toolbar as Primitive } from '@base-ui/react/toolbar';
import { cn } from '@/lib/utils';

function Toolbar({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="toolbar"
      {...props}
      className={cn('inline-flex flex-wrap items-center gap-1 rounded-lg border p-1', className)}
    />
  );
}

function ToolbarButton({ className, ...props }: Primitive.Button.Props) {
  return (
    <Primitive.Button
      data-slot="toolbar-button"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base aria-pressed:bg-accent aria-pressed:text-accent-foreground data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function ToolbarLink({ className, ...props }: Primitive.Link.Props) {
  return (
    <Primitive.Link
      data-slot="toolbar-link"
      {...props}
      className={cn(
        'inline-flex min-h-9 items-center rounded-md px-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function ToolbarSeparator({ className, ...props }: Primitive.Separator.Props) {
  return (
    <Primitive.Separator
      data-slot="toolbar-separator"
      {...props}
      className={cn('mx-1 h-5 w-px bg-border', className)}
    />
  );
}

export { Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator };

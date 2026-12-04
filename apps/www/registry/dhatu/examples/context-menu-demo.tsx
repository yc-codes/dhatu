import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/dhatu/ui/context-menu';

export default function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex w-72 max-w-full flex-col gap-1 rounded-lg border border-dashed border-border p-4 text-sm select-none">
        <span className="font-medium">Asha Rao, 10:30 am</span>
        <span className="text-muted-foreground">Right-click or long-press this appointment.</span>
      </ContextMenuTrigger>
      <ContextMenuPopup className="min-w-52">
        <ContextMenuItem>
          Reschedule
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Send reminder</ContextMenuItem>
        <ContextMenuItem>
          Copy booking link
          <ContextMenuShortcut>⌘L</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem intent="destructive">Cancel appointment</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}

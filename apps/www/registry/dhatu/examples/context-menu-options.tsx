import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/dhatu/ui/context-menu';

export default function ContextMenuOptions() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex w-72 max-w-full flex-col gap-1 rounded-lg border border-dashed border-border p-4 text-sm select-none">
        <span className="font-medium">Tuesday schedule</span>
        <span className="text-muted-foreground">Right-click or long-press to change the view.</span>
      </ContextMenuTrigger>
      <ContextMenuPopup className="min-w-52">
        <ContextMenuGroup>
          <ContextMenuGroupLabel>Show</ContextMenuGroupLabel>
          <ContextMenuCheckboxItem defaultChecked>Cancelled visits</ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Weekends</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup defaultValue="clinician">
          <ContextMenuGroupLabel>Group by</ContextMenuGroupLabel>
          <ContextMenuRadioItem value="clinician">Clinician</ContextMenuRadioItem>
          <ContextMenuRadioItem value="room">Room</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuPopup>
    </ContextMenu>
  );
}

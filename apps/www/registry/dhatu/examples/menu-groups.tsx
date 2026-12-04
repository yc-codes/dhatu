import { Button } from '@/registry/dhatu/ui/button';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/registry/dhatu/ui/menu';

export default function MenuGroups() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>New</MenuTrigger>
      <MenuPopup className="min-w-56">
        <MenuGroup>
          <MenuGroupLabel>Schedule</MenuGroupLabel>
          <MenuItem>
            Appointment
            <MenuShortcut>⌘N</MenuShortcut>
          </MenuItem>
          <MenuItem>
            Time off
            <MenuShortcut>⌘T</MenuShortcut>
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Billing</MenuGroupLabel>
          <MenuItem>
            Invoice
            <MenuShortcut>⌘I</MenuShortcut>
          </MenuItem>
          <MenuItem>Refund</MenuItem>
        </MenuGroup>
      </MenuPopup>
    </Menu>
  );
}

import { Button } from '@/registry/dhatu/ui/button';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from '@/registry/dhatu/ui/menu';

export default function MenuNested() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>Appointment</MenuTrigger>
      <MenuPopup className="min-w-48">
        <MenuItem>Reschedule</MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Assign to</MenuSubmenuTrigger>
          <MenuPopup alignOffset={-5}>
            <MenuItem>Dr. Meera Iyer</MenuItem>
            <MenuItem>Dr. Kabir Shah</MenuItem>
            <MenuItem>Dr. Leela Nair</MenuItem>
          </MenuPopup>
        </MenuSubmenu>
        <MenuSubmenu>
          <MenuSubmenuTrigger>Move to room</MenuSubmenuTrigger>
          <MenuPopup alignOffset={-5}>
            <MenuItem>Room 2</MenuItem>
            <MenuItem>Room 4</MenuItem>
          </MenuPopup>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuItem intent="destructive">Cancel appointment</MenuItem>
      </MenuPopup>
    </Menu>
  );
}

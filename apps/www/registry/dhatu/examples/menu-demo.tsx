import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/dhatu/ui/menu';

export default function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>Booking actions</MenuTrigger>
      <MenuPopup>
        <MenuItem>View details</MenuItem>
        <MenuItem>Reschedule</MenuItem>
        <MenuItem>Send reminder</MenuItem>
        <MenuSeparator />
        <MenuItem intent="destructive">Cancel booking</MenuItem>
      </MenuPopup>
    </Menu>
  );
}

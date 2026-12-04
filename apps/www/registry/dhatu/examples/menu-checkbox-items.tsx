import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuCheckboxItem, MenuGroup, MenuGroupLabel, MenuPopup, MenuTrigger } from '@/registry/dhatu/ui/menu';

export default function MenuCheckboxItems() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>Columns</MenuTrigger>
      <MenuPopup className="min-w-48">
        <MenuGroup>
          <MenuGroupLabel>Show columns</MenuGroupLabel>
          <MenuCheckboxItem defaultChecked>Clinician</MenuCheckboxItem>
          <MenuCheckboxItem defaultChecked>Room</MenuCheckboxItem>
          <MenuCheckboxItem>Invoice status</MenuCheckboxItem>
          <MenuCheckboxItem disabled>Internal notes</MenuCheckboxItem>
        </MenuGroup>
      </MenuPopup>
    </Menu>
  );
}

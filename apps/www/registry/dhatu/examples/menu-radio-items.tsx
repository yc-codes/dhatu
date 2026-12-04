import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuGroupLabel, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/registry/dhatu/ui/menu';

export default function MenuRadioItems() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>Sort</MenuTrigger>
      <MenuPopup className="min-w-48">
        <MenuRadioGroup defaultValue="date">
          <MenuGroupLabel>Sort appointments by</MenuGroupLabel>
          <MenuRadioItem value="date">Date</MenuRadioItem>
          <MenuRadioItem value="patient">Patient name</MenuRadioItem>
          <MenuRadioItem value="clinician">Clinician</MenuRadioItem>
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
}

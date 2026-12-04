import { Archive, Copy, Trash2 } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/dhatu/ui/menu';

export default function MenuIntents() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" intent="neutral" />}>Invoice INV-2041</MenuTrigger>
      <MenuPopup>
        <MenuItem>
          <Copy />
          Duplicate
        </MenuItem>
        <MenuItem>
          <Archive />
          Archive
        </MenuItem>
        <MenuSeparator />
        <MenuItem intent="destructive">
          <Trash2 />
          Delete invoice
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

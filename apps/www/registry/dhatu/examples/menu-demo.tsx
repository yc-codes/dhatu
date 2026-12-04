import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/dhatu/ui/menu';

export default function Demo() {
  return (
    <Menu>
      <MenuTrigger>Resources</MenuTrigger>
      <MenuPopup>
        <MenuItem render={<a href="/docs" />}>Documentation</MenuItem>
        <MenuItem render={<a href="/docs/components/button" />}>Button reference</MenuItem>
      </MenuPopup>
    </Menu>
  );
}

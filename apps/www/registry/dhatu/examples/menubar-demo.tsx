import { Menu, MenuCheckboxItem, MenuPopup } from '@/registry/dhatu/ui/menu';
import { Menubar, MenubarTrigger } from '@/registry/dhatu/ui/menubar';

export default function MenubarDemo() {
  return (
    <Menubar aria-label="Editor">
      <Menu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenuPopup>
          <MenuCheckboxItem defaultChecked>Line numbers</MenuCheckboxItem>
        </MenuPopup>
      </Menu>
      <Menu>
        <MenubarTrigger>Format</MenubarTrigger>
        <MenuPopup>
          <MenuCheckboxItem>Wrap lines</MenuCheckboxItem>
        </MenuPopup>
      </Menu>
    </Menubar>
  );
}

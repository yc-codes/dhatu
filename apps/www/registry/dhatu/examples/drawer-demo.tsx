import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/dhatu/ui/drawer';

export default function Demo() {
  return (
    <Drawer>
      <DrawerTrigger>Filter options</DrawerTrigger>
      <DrawerPopup>
        <DrawerTitle>Availability</DrawerTitle>
        <DrawerDescription>Show appointments with open slots.</DrawerDescription>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" />
          Available only
        </label>
        <DrawerClose>Done</DrawerClose>
      </DrawerPopup>
    </Drawer>
  );
}

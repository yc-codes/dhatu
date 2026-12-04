import { Button } from '@/registry/dhatu/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/dhatu/ui/drawer';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export default function DrawerSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sizes.map(({ size, label }) => (
        <Drawer key={size}>
          <DrawerTrigger render={<Button variant="outline" intent="neutral" />}>{label}</DrawerTrigger>
          <DrawerPopup size={size}>
            <DrawerHeader>
              <DrawerTitle>Team settings</DrawerTitle>
              <DrawerDescription>Five members can book rooms and send invoices for this clinic.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" intent="neutral" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerPopup>
        </Drawer>
      ))}
    </div>
  );
}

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

const sides = ['left', 'right', 'top', 'bottom'] as const;

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sides.map((side) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger render={<Button variant="outline" intent="neutral" className="capitalize" />}>
            {side}
          </DrawerTrigger>
          <DrawerPopup>
            <DrawerHeader>
              <DrawerTitle>Tuesday 14 January</DrawerTitle>
              <DrawerDescription>
                Six appointments, two open slots. This drawer slides in from the {side}; swipe it back to close.
              </DrawerDescription>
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

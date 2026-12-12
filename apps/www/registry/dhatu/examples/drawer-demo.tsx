import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/dhatu/ui/drawer';
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';

export default function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" intent="neutral" />}>Filter appointments</DrawerTrigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Filter appointments</DrawerTitle>
          <DrawerDescription>Narrow the list by clinician, date and availability.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-4">
          <Field name="clinician">
            <FieldLabel>Clinician</FieldLabel>
            <Input placeholder="Dr. Meera Iyer" />
          </Field>
          <Field name="from">
            <FieldLabel>From</FieldLabel>
            <Input type="date" />
          </Field>
          <label className={cn(typography.bodySmall, 'flex items-center gap-2')}>
            <Checkbox defaultChecked />
            Open slots only
          </label>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" intent="neutral" />}>Cancel</DrawerClose>
          <DrawerClose render={<Button />}>Show appointments</DrawerClose>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}

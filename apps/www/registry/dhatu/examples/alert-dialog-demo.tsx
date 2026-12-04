import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/dhatu/ui/alert-dialog';
import { Button } from '@/registry/dhatu/ui/button';

export default function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="soft" intent="destructive" />}>
        Cancel appointment
      </AlertDialogTrigger>
      <AlertDialogPopup size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this appointment?</AlertDialogTitle>
          <AlertDialogDescription>
            Asha Rao is told by email and the 10:30 slot on Tuesday opens up again. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" intent="neutral" />}>Keep appointment</AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>Cancel appointment</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}

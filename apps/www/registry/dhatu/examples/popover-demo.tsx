import { Button } from '@/registry/dhatu/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/dhatu/ui/popover';

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" intent="neutral" />}>Cancellation policy</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Cancellation window</PopoverTitle>
        <PopoverDescription>Changes are available until 24 hours before a visit.</PopoverDescription>
        <PopoverClose render={<Button variant="outline" intent="neutral" size="sm" />}>Close</PopoverClose>
      </PopoverPopup>
    </Popover>
  );
}

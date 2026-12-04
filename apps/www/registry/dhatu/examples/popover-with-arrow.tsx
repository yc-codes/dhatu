import { Button } from '@/registry/dhatu/ui/button';
import {
  Popover,
  PopoverArrow,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/dhatu/ui/popover';

export default function PopoverWithArrow() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" intent="neutral" />}>Room 4</PopoverTrigger>
      <PopoverPopup side="top" align="center" sideOffset={10}>
        <PopoverArrow />
        <PopoverTitle>Room 4 is free until 3 pm</PopoverTitle>
        <PopoverDescription className="pb-0">Dr. Meera Iyer has it booked from 3 pm to 5 pm.</PopoverDescription>
      </PopoverPopup>
    </Popover>
  );
}

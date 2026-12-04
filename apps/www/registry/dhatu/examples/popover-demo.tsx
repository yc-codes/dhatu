import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/dhatu/ui/popover';

export default function Demo() {
  return (
    <Popover>
      <PopoverTrigger>Cancellation policy</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Cancellation window</PopoverTitle>
        <PopoverDescription>Changes are available until 24 hours before a visit.</PopoverDescription>
        <PopoverClose>Close</PopoverClose>
      </PopoverPopup>
    </Popover>
  );
}

import { Button } from '@/registry/dhatu/ui/button';
import { Popover, PopoverDescription, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/dhatu/ui/popover';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export default function PopoverSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sizes.map(({ size, label }) => (
        <Popover key={size}>
          <PopoverTrigger render={<Button variant="outline" intent="neutral" />}>{label}</PopoverTrigger>
          <PopoverPopup size={size}>
            <PopoverTitle>Late payment</PopoverTitle>
            <PopoverDescription>
              Invoice INV-2041 is nine days overdue. A reminder goes to Asha Rao every third day until it is paid.
            </PopoverDescription>
          </PopoverPopup>
        </Popover>
      ))}
    </div>
  );
}

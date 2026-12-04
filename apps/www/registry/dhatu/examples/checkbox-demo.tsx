import { Checkbox } from '@/registry/dhatu/ui/checkbox';

export default function CheckboxDemo() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox defaultChecked />
      Email me the receipt
    </label>
  );
}

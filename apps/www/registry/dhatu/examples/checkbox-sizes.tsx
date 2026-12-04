import { Checkbox } from '@/registry/dhatu/ui/checkbox';

export default function CheckboxSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox size="sm" defaultChecked />
        Small
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox size="md" defaultChecked />
        Medium
      </label>
      <label className="flex items-center gap-2 text-base">
        <Checkbox size="lg" defaultChecked />
        Large
      </label>
    </div>
  );
}

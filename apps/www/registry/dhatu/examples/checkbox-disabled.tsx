import { Checkbox } from '@/registry/dhatu/ui/checkbox';

export default function CheckboxDisabled() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <label className="flex items-center gap-2">
        <Checkbox disabled />
        Disabled
      </label>
      <label className="flex items-center gap-2">
        <Checkbox disabled defaultChecked />
        Disabled and checked
      </label>
    </div>
  );
}

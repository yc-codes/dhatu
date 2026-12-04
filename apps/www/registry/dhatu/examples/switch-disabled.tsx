import { Switch } from '@/registry/dhatu/ui/switch';

export default function SwitchDisabled() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <label className="flex items-center gap-2">
        <Switch disabled />
        Disabled
      </label>
      <label className="flex items-center gap-2">
        <Switch disabled defaultChecked />
        Disabled and on
      </label>
    </div>
  );
}

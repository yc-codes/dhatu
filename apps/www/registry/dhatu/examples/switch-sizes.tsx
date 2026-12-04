import { Switch } from '@/registry/dhatu/ui/switch';

export default function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-2 text-sm">
        <Switch size="sm" defaultChecked />
        Small
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Switch size="md" defaultChecked />
        Medium
      </label>
      <label className="flex items-center gap-2 text-base">
        <Switch size="lg" defaultChecked />
        Large
      </label>
    </div>
  );
}

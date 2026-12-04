import { Switch } from '@/registry/dhatu/ui/switch';

export default function SwitchDemo() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch defaultChecked />
      Accept online bookings
    </label>
  );
}

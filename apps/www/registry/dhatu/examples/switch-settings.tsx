import { Separator } from '@/registry/dhatu/ui/separator';
import { Switch } from '@/registry/dhatu/ui/switch';

const settings = [
  { name: 'New bookings', description: 'When a guest books or cancels.', on: true },
  { name: 'Payments', description: 'When a payment succeeds or fails.', on: true },
  { name: 'Product news', description: 'A monthly summary of what changed.', on: false },
];

export default function SwitchSettings() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {settings.map((setting, index) => (
        <div key={setting.name} className="flex flex-col gap-3">
          {index > 0 && <Separator />}
          <label className="flex items-center justify-between gap-6">
            <span className="flex flex-col text-sm">
              <span className="font-medium">{setting.name}</span>
              <span className="text-muted-foreground">{setting.description}</span>
            </span>
            <Switch defaultChecked={setting.on} />
          </label>
        </div>
      ))}
    </div>
  );
}

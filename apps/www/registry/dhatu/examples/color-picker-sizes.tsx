import { ColorPicker } from '@/registry/dhatu/ui/color-picker';

export default function ColorPickerSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ColorPicker size="sm" aria-label="Small color picker" defaultValue="#5b5bd6" />
      <ColorPicker size="md" aria-label="Medium color picker" defaultValue="#2f9e6e" />
      <ColorPicker size="lg" aria-label="Large color picker" defaultValue="#d9822b" />
    </div>
  );
}

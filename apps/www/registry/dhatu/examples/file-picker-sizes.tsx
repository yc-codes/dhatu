import { FilePicker } from '@/registry/dhatu/ui/file-picker';

export default function FilePickerSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FilePicker size="sm" aria-label="Small file picker" />
      <FilePicker size="md" aria-label="Medium file picker" />
      <FilePicker size="lg" aria-label="Large file picker" />
    </div>
  );
}

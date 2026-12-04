import { Input } from '@/registry/dhatu/ui/input';

export default function InputStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input aria-label="Disabled" placeholder="Disabled" disabled />
      <Input aria-label="Read-only" defaultValue="Read-only value" readOnly />
      <Input aria-label="Invalid" defaultValue="not-an-email" aria-invalid />
    </div>
  );
}

import { Textarea } from '@/registry/dhatu/ui/textarea';

export default function TextareaSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Textarea size="sm" aria-label="Small" placeholder="Small" />
      <Textarea size="md" aria-label="Medium" placeholder="Medium" />
      <Textarea size="lg" aria-label="Large" placeholder="Large" />
    </div>
  );
}

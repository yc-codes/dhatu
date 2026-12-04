import { Skeleton } from '@/registry/dhatu/ui/skeleton';

export default function Demo() {
  return (
    <div role="status" className="grid w-64 gap-2">
      <span className="sr-only">Loading appointments</span>
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

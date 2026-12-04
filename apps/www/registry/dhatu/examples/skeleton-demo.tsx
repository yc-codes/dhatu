import { Skeleton } from '@/registry/dhatu/ui/skeleton';

export default function SkeletonDemo() {
  return (
    <div role="status" className="flex w-72 items-center gap-3">
      <span className="sr-only">Loading appointments</span>
      <Skeleton shape="circle" className="size-10" />
      <div className="grid flex-1 text-sm">
        <Skeleton shape="text" className="w-32" />
        <Skeleton shape="text" />
      </div>
    </div>
  );
}

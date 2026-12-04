import { Skeleton } from '@/registry/dhatu/ui/skeleton';

export default function SkeletonShapes() {
  return (
    <div role="status" className="grid w-full max-w-sm gap-4">
      <span className="sr-only">Loading patient record</span>
      <Skeleton shape="block" className="h-32" />
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="size-12" />
        <div className="grid flex-1">
          <Skeleton shape="text" className="w-40 text-base" />
          <Skeleton shape="text" className="w-24 text-sm" />
        </div>
      </div>
      <div className="text-sm">
        <Skeleton shape="text" />
        <Skeleton shape="text" />
        <Skeleton shape="text" className="w-2/3" />
      </div>
    </div>
  );
}

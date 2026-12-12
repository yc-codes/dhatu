export function consumerSource(source: string) {
  return source
    .replaceAll('@/registry/dhatu/ui/', '@/components/ui/')
    .replaceAll('@/registry/dhatu/lib/', '@/lib/')
    .replaceAll('@/registry/dhatu/blocks/', '@/components/')
    .trim();
}

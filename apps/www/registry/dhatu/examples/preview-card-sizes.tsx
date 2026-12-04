import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from '@/registry/dhatu/ui/preview-card';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export default function PreviewCardSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
      {sizes.map(({ size, label }) => (
        <PreviewCard key={size}>
          <PreviewCardTrigger href="/docs/installation">{label}</PreviewCardTrigger>
          <PreviewCardPopup size={size}>
            <div className="flex flex-col gap-1 text-sm">
              <span className="font-semibold">Installation</span>
              <span className="text-muted-foreground">
                Add the Dhatu registry to a project, then install components one at a time with the shadcn CLI.
              </span>
            </div>
          </PreviewCardPopup>
        </PreviewCard>
      ))}
    </div>
  );
}

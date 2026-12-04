import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from '@/registry/dhatu/ui/preview-card';

export default function PreviewCardDemo() {
  return (
    <p className="max-w-sm text-sm">
      Colours, radii and shadows come from tokens. The{' '}
      <PreviewCard>
        <PreviewCardTrigger href="/docs/theming">theming guide</PreviewCardTrigger>
        <PreviewCardPopup>
          <div className="flex flex-col gap-1 text-sm">
            <span className="font-semibold">Theming</span>
            <span className="text-muted-foreground">
              How to change the palette, the corner radius and the fonts, in light and dark.
            </span>
          </div>
        </PreviewCardPopup>
      </PreviewCard>{' '}
      shows how to change them.
    </p>
  );
}

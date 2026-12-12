import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from '@/registry/dhatu/ui/preview-card';

export default function PreviewCardDemo() {
  return (
    <p className={cn(typography.bodySmall, 'max-w-sm')}>
      Colours, radii and shadows come from tokens. The{' '}
      <PreviewCard>
        <PreviewCardTrigger href="https://dhatu-9y2.pages.dev/docs/theming">theming guide</PreviewCardTrigger>
        <PreviewCardPopup>
          <div className={cn(typography.bodySmall, 'flex flex-col gap-1')}>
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

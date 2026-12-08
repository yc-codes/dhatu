import { PreviewCard as PreviewCardPrimitive } from '@base-ui/react/preview-card';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { popoverPopupVariants } from '@/registry/dhatu/ui/popover';

const PreviewCard = PreviewCardPrimitive.Root;

type PreviewCardTriggerProps = PreviewCardPrimitive.Trigger.Props;

// The trigger is a link. The card only previews where it goes, so the link must work without it.
function PreviewCardTrigger({ className, ...props }: PreviewCardTriggerProps) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="preview-card-trigger"
      {...props}
      className={cn(
        'rounded-sm text-primary underline decoration-primary/40 underline-offset-4',
        'transition-[text-decoration-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:decoration-primary data-popup-open:decoration-primary',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type PreviewCardPopupProps = PreviewCardPrimitive.Popup.Props &
  Pick<PreviewCardPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset'> &
  VariantProps<typeof popoverPopupVariants>;

// Portal, Positioner and Popup in one part, on the same surface and `size` scale as PopoverPopup.
function PreviewCardPopup({ className, size, side, align = 'start', sideOffset = 4, ...props }: PreviewCardPopupProps) {
  return (
    <PreviewCardPrimitive.Portal data-slot="preview-card-portal">
      <PreviewCardPrimitive.Positioner
        data-slot="preview-card-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <PreviewCardPrimitive.Popup
          data-slot="preview-card-popup"
          {...props}
          className={cn(popoverPopupVariants({ size }), className)}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  );
}

export { PreviewCard, PreviewCardPopup, type PreviewCardPopupProps, PreviewCardTrigger, type PreviewCardTriggerProps };

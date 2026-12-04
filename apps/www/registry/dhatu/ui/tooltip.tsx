import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/** Shares one open delay between nearby tooltips, so moving from one to the next shows it at once. */
const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

type TooltipTriggerProps = TooltipPrimitive.Trigger.Props;

function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

// `solid` inverts the page colours so the tooltip stands out on any surface. `outline` is the same
// bordered surface as a popover.
const tooltipPopupVariants = cva(
  [
    'max-w-xs origin-(--transform-origin) rounded-md px-2.5 py-1.5 text-xs text-balance shadow-md',
    'transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none data-instant:transition-none',
    'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-foreground text-background',
        outline: 'border border-border bg-popover text-popover-foreground',
      },
    },
    defaultVariants: {
      variant: 'solid',
    },
  },
);

type TooltipPopupProps = TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset'> &
  VariantProps<typeof tooltipPopupVariants>;

// Portal, Positioner and Popup in one part. The placement props go to the positioner; everything else to the popup.
function TooltipPopup({
  className,
  variant,
  side = 'top',
  align = 'center',
  sideOffset = 6,
  alignOffset,
  ...props
}: TooltipPopupProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        data-slot="tooltip-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-popup"
          {...props}
          className={cn(tooltipPopupVariants({ variant }), className)}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export {
  Tooltip,
  TooltipPopup,
  type TooltipPopupProps,
  TooltipProvider,
  TooltipTrigger,
  type TooltipTriggerProps,
  tooltipPopupVariants,
};

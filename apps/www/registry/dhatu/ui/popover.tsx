import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const Popover = PopoverPrimitive.Root;

type PopoverTriggerProps = PopoverPrimitive.Trigger.Props;

function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

type PopoverCloseProps = PopoverPrimitive.Close.Props;

function PopoverClose(props: PopoverCloseProps) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

type PopoverTitleProps = PopoverPrimitive.Title.Props;

function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      {...props}
      className={cn(typeScale.label, 'font-semibold', className)}
    />
  );
}

type PopoverDescriptionProps = PopoverPrimitive.Description.Props;

function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      {...props}
      className={cn(typeScale.bodySmall, 'py-2 text-muted-foreground', className)}
    />
  );
}

// `size` caps the width; the popup still shrinks to fit shorter content and never leaves the screen.
// An arrow sits outside the popup's box, so a popup that has one must not clip its overflow.
const popoverPopupVariants = cva(
  [
    'relative max-h-(--available-height) origin-(--transform-origin) overflow-auto rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-md',
    'transition-[opacity,scale,translate] duration-(--dhatu-duration-enter) ease-(--dhatu-ease-enter) data-ending-style:duration-(--dhatu-duration-exit) motion-reduce:transition-none data-instant:transition-none',
    'motion-safe:data-starting-style:data-[side=top]:translate-y-1 motion-safe:data-starting-style:data-[side=bottom]:-translate-y-1 motion-safe:data-starting-style:data-[side=left]:translate-x-1 motion-safe:data-starting-style:data-[side=right]:-translate-x-1',
    'motion-safe:data-ending-style:data-[side=top]:translate-y-1 motion-safe:data-ending-style:data-[side=bottom]:-translate-y-1 motion-safe:data-ending-style:data-[side=left]:translate-x-1 motion-safe:data-ending-style:data-[side=right]:-translate-x-1',
    'motion-safe:data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-safe:data-ending-style:scale-[0.97] data-ending-style:opacity-0',
    'has-[>[data-slot=popover-arrow]]:overflow-visible',
  ],
  {
    variants: {
      size: {
        sm: 'max-w-[min(--spacing(56),var(--available-width))]',
        md: 'max-w-[min(--spacing(72),var(--available-width))]',
        lg: 'max-w-[min(--spacing(96),var(--available-width))]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type PopoverPopupProps = PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset'> &
  VariantProps<typeof popoverPopupVariants>;

// Portal, Positioner and Popup in one part. The placement props go to the positioner; everything else to the popup.
function PopoverPopup({ className, size, side, align = 'start', sideOffset = 4, ...props }: PopoverPopupProps) {
  return (
    <PopoverPrimitive.Portal data-slot="popover-portal">
      <PopoverPrimitive.Positioner
        data-slot="popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-(--dhatu-layer-overlay)"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-popup"
          {...props}
          className={cn(popoverPopupVariants({ size }), className)}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

type PopoverArrowProps = PopoverPrimitive.Arrow.Props;

// A 12 by 6 box that clips a rotated square to a triangle. Its inner edge lies over the popup's
// border, so the square's own border and fill join the two shapes.
function PopoverArrow({ className, ...props }: PopoverArrowProps) {
  return (
    <PopoverPrimitive.Arrow
      data-slot="popover-arrow"
      {...props}
      className={cn(
        'block h-1.5 w-3 overflow-clip',
        "before:absolute before:bottom-0 before:left-1/2 before:size-2 before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-border before:bg-popover before:content-['']",
        'data-[side=bottom]:-top-1.5 data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180',
        'data-[side=left]:-right-[9px] data-[side=left]:rotate-90 data-[side=right]:-left-[9px] data-[side=right]:-rotate-90',
        className,
      )}
    />
  );
}

export {
  Popover,
  PopoverArrow,
  type PopoverArrowProps,
  PopoverClose,
  type PopoverCloseProps,
  PopoverDescription,
  type PopoverDescriptionProps,
  PopoverPopup,
  type PopoverPopupProps,
  PopoverTitle,
  type PopoverTitleProps,
  PopoverTrigger,
  type PopoverTriggerProps,
  popoverPopupVariants,
};

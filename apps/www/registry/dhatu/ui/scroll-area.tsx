import { ScrollArea as Primitive } from '@base-ui/react/scroll-area';
import { cn } from '@/lib/utils';

type ScrollAreaProps = Primitive.Root.Props & {
  /** Which scrollbars to draw. */
  orientation?: 'vertical' | 'horizontal' | 'both';
};

// Hidden until the pointer is over the area or the content moves. A bar that appears because of
// scrolling shows at once instead of fading in, so the thumb never trails the content.
const scrollbarClassName = cn(
  'flex touch-none p-0.5 opacity-0 select-none pointer-events-none',
  'transition-opacity duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  'data-hovering:pointer-events-auto data-hovering:opacity-100',
  'data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0',
  'data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5',
);

// Base UI sets the thumb's length along the bar. Across it, a vertical thumb needs a width; a
// horizontal one stretches to the bar's height on its own.
const thumbClassName = cn(
  'rounded-full bg-muted-foreground/40 data-[orientation=vertical]:w-full',
  'transition-[background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
  'hover:bg-muted-foreground/60 active:bg-muted-foreground/60',
);

// Root, viewport, scrollbars and corner in one part. `className` sizes the root (`h-72 w-64`, or a
// `max-h-*`, which the viewport inherits) and `children` go inside the viewport. Base UI makes the
// viewport a tab stop while it overflows, so the focus ring is drawn there. A focusable region
// should have a name: `aria-label` and `aria-labelledby` are passed on to the viewport, because
// the root is presentational.
function ScrollArea({
  className,
  children,
  orientation = 'vertical',
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: ScrollAreaProps) {
  const named = ariaLabel !== undefined || ariaLabelledBy !== undefined;

  return (
    <Primitive.Root data-slot="scroll-area" {...props} className={cn('relative', className)}>
      <Primitive.Viewport
        data-slot="scroll-area-viewport"
        {...(named && { role: 'region', 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy })}
        className="size-full max-h-[inherit] max-w-[inherit] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Primitive.Content data-slot="scroll-area-content">{children}</Primitive.Content>
      </Primitive.Viewport>
      {orientation !== 'horizontal' && (
        <Primitive.Scrollbar data-slot="scroll-area-scrollbar" orientation="vertical" className={scrollbarClassName}>
          <Primitive.Thumb data-slot="scroll-area-thumb" className={thumbClassName} />
        </Primitive.Scrollbar>
      )}
      {orientation !== 'vertical' && (
        <Primitive.Scrollbar data-slot="scroll-area-scrollbar" orientation="horizontal" className={scrollbarClassName}>
          <Primitive.Thumb data-slot="scroll-area-thumb" className={thumbClassName} />
        </Primitive.Scrollbar>
      )}
      {orientation === 'both' && <Primitive.Corner data-slot="scroll-area-corner" />}
    </Primitive.Root>
  );
}

export { ScrollArea, type ScrollAreaProps };

import { Accordion as Primitive } from '@base-ui/react/accordion';
import { cn } from '@/lib/utils';

function Accordion({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="accordion"
      {...props}
      className={cn('w-full divide-y rounded-lg border px-4', className)}
    />
  );
}

function AccordionItem({ className, ...props }: Primitive.Item.Props) {
  return <Primitive.Item data-slot="accordion-item" {...props} className={cn('min-w-0', className)} />;
}

function AccordionHeader({ className, ...props }: Primitive.Header.Props) {
  return <Primitive.Header data-slot="accordion-header" {...props} className={cn('m-0', className)} />;
}

function AccordionTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="accordion-trigger"
      {...props}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-sm py-3 text-start text-sm font-medium after:content-["＋"] data-panel-open:after:content-["−"] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

function AccordionPanel({ className, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-slot="accordion-panel"
      {...props}
      className={cn('pb-3 text-sm text-muted-foreground', className)}
    />
  );
}

export { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger };

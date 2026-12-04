import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/dhatu/ui/accordion';

const variants = [
  { variant: 'outline', label: 'Outline' },
  { variant: 'separated', label: 'Separated' },
  { variant: 'ghost', label: 'Ghost' },
] as const;

export default function AccordionVariants() {
  return (
    <div className="grid w-full max-w-md gap-8">
      {variants.map(({ variant, label }) => (
        <Accordion key={variant} variant={variant} defaultValue={['plan']}>
          <AccordionItem value="plan">
            <AccordionHeader>
              <AccordionTrigger>{label}: plan and seats</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Team plan with 12 seats, renewing on 1 April.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="billing">
            <AccordionHeader>
              <AccordionTrigger>Billing contact</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Invoices go to accounts@northclinic.example.</AccordionPanel>
          </AccordionItem>
        </Accordion>
      ))}
    </div>
  );
}

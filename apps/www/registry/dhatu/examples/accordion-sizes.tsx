import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/dhatu/ui/accordion';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export default function AccordionSizes() {
  return (
    <div className="grid w-full max-w-md gap-6">
      {sizes.map(({ size, label }) => (
        <Accordion key={size} size={size} defaultValue={['hours']}>
          <AccordionItem value="hours">
            <AccordionHeader>
              <AccordionTrigger>{label}: opening hours</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Monday to Friday, 08:00 to 18:00.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="parking">
            <AccordionHeader>
              <AccordionTrigger>Parking</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Six spaces behind the building, free for patients.</AccordionPanel>
          </AccordionItem>
        </Accordion>
      ))}
    </div>
  );
}

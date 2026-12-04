import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/dhatu/ui/accordion';

export default function Demo() {
  return (
    <Accordion>
      <AccordionItem value="reminders">
        <AccordionHeader>
          <AccordionTrigger>When are reminders sent?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Patients receive a reminder the day before their appointment.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

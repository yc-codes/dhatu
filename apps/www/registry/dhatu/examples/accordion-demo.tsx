import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/dhatu/ui/accordion';

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={['reminders']} className="max-w-md">
      <AccordionItem value="reminders">
        <AccordionHeader>
          <AccordionTrigger>When are reminders sent?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Patients receive a text message the day before their appointment, at 10:00.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="cancellations">
        <AccordionHeader>
          <AccordionTrigger>Can patients cancel online?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Yes, up to 24 hours before the visit. Later changes go through the front desk.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payments">
        <AccordionHeader>
          <AccordionTrigger>Which payment methods are accepted?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Cards and bank transfers. Invoices are emailed once a visit is marked complete.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

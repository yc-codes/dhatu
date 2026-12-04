import { Stepper, StepperItem } from '@/registry/dhatu/ui/stepper';

export default function Demo() {
  return (
    <Stepper aria-label="Booking steps">
      <StepperItem>Service</StepperItem>
      <StepperItem aria-current="step">Availability</StepperItem>
      <StepperItem>Confirmation</StepperItem>
    </Stepper>
  );
}

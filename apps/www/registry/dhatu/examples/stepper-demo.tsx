import { Stepper, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';

export default function StepperDemo() {
  return (
    <Stepper aria-label="Booking steps" className="max-w-lg">
      <StepperItem status="complete">
        <StepperTitle>Service</StepperTitle>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Availability</StepperTitle>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Your details</StepperTitle>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Confirmation</StepperTitle>
      </StepperItem>
    </Stepper>
  );
}

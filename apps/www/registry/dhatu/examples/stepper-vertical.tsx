import { Stepper, StepperDescription, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';

export default function StepperVertical() {
  return (
    <Stepper orientation="vertical" aria-label="Clinic setup" className="max-w-sm">
      <StepperItem status="complete">
        <StepperTitle>Clinic profile</StepperTitle>
        <StepperDescription>Name, address and opening hours.</StepperDescription>
      </StepperItem>
      <StepperItem status="complete">
        <StepperTitle>Services and prices</StepperTitle>
        <StepperDescription>Six services added.</StepperDescription>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Invite your team</StepperTitle>
        <StepperDescription>Add the practitioners who take appointments.</StepperDescription>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Connect payments</StepperTitle>
        <StepperDescription>Take deposits when patients book online.</StepperDescription>
      </StepperItem>
    </Stepper>
  );
}

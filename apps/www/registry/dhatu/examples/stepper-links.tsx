import { Stepper, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';

const link =
  'rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export default function StepperLinks() {
  return (
    <Stepper aria-label="Import steps" className="max-w-lg">
      <StepperItem status="complete">
        <StepperTitle>
          <a href="#upload" className={link}>
            Upload file
          </a>
        </StepperTitle>
      </StepperItem>
      <StepperItem status="complete">
        <StepperTitle>
          <a href="#columns" className={link}>
            Match columns
          </a>
        </StepperTitle>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Review</StepperTitle>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Import</StepperTitle>
      </StepperItem>
    </Stepper>
  );
}

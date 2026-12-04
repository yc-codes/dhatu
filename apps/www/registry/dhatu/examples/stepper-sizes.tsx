import { Stepper, StepperDescription, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';

const sizes = ['sm', 'md', 'lg'] as const;

export default function StepperSizes() {
  return (
    <div className="grid w-full max-w-lg gap-10">
      {sizes.map((size) => (
        <Stepper key={size} size={size} aria-label={`Checkout steps, ${size}`}>
          <StepperItem status="complete">
            <StepperTitle>Cart</StepperTitle>
            <StepperDescription>3 items</StepperDescription>
          </StepperItem>
          <StepperItem status="current">
            <StepperTitle>Delivery</StepperTitle>
            <StepperDescription>Address and slot</StepperDescription>
          </StepperItem>
          <StepperItem>
            <StepperTitle>Payment</StepperTitle>
            <StepperDescription>Card or invoice</StepperDescription>
          </StepperItem>
        </Stepper>
      ))}
    </div>
  );
}

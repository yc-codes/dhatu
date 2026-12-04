import { OTPField as Primitive } from '@base-ui/react/otp-field';
import { cn } from '@/lib/utils';

function VerificationCode({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root data-slot="verification-code" {...props} className={cn('flex flex-wrap gap-1.5', className)} />
  );
}

function VerificationCodeInput({ className, ...props }: Primitive.Input.Props) {
  return (
    <Primitive.Input
      data-slot="verification-code-input"
      {...props}
      className={cn(
        'h-9 rounded-md border border-input bg-background px-3 text-foreground text-sm pointer-coarse:text-base data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring w-10 px-0 text-center font-mono',
        className,
      )}
    />
  );
}

export { VerificationCode, VerificationCodeInput };

import { OTPField as Primitive } from '@base-ui/react/otp-field';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// `size` sets two variables on the root and every input reads them. Heights match Input and Button;
// each box is a little wider than it is tall.
const verificationCodeVariants = cva('flex flex-wrap items-center gap-1.5', {
  variants: {
    size: {
      sm: '[--verification-code-h:--spacing(8)] [--verification-code-text:var(--dhatu-body-small)]',
      md: '[--verification-code-h:--spacing(9)] [--verification-code-text:var(--dhatu-body-small)]',
      lg: '[--verification-code-h:--spacing(11)] [--verification-code-text:var(--dhatu-body)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type VerificationCodeProps = Primitive.Root.Props & VariantProps<typeof verificationCodeVariants>;

function VerificationCode({ className, size, ...props }: VerificationCodeProps) {
  return (
    <Primitive.Root
      data-slot="verification-code"
      {...props}
      className={cn(verificationCodeVariants({ size }), className)}
    />
  );
}

type VerificationCodeInputProps = Primitive.Input.Props;

function VerificationCodeInput({ className, ...props }: VerificationCodeInputProps) {
  return (
    <Primitive.Input
      data-slot="verification-code-input"
      {...props}
      className={cn(
        'h-(--verification-code-h) w-[calc(var(--verification-code-h)+--spacing(1))] rounded-md border border-input bg-transparent text-center font-mono text-(length:--verification-code-text) text-foreground shadow-xs',
        'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'placeholder:text-muted-foreground pointer-coarse:text-(length:--dhatu-body) pointer-coarse:leading-(--dhatu-body-leading)',
        'focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring',
        'data-invalid:border-destructive data-invalid:focus-visible:outline-destructive',
        'aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
    />
  );
}

type VerificationCodeSeparatorProps = Primitive.Separator.Props;

// The dash only groups the boxes visually (123-456), so it is hidden from assistive technology.
// Each input already announces its position.
function VerificationCodeSeparator({ className, ...props }: VerificationCodeSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="verification-code-separator"
      aria-hidden="true"
      {...props}
      className={cn('h-0.5 w-3 shrink-0 rounded-full bg-muted-foreground', className)}
    />
  );
}

export {
  VerificationCode,
  VerificationCodeInput,
  type VerificationCodeInputProps,
  type VerificationCodeProps,
  VerificationCodeSeparator,
  type VerificationCodeSeparatorProps,
  verificationCodeVariants,
};

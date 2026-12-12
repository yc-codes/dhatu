'use client';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { VerificationCode, VerificationCodeInput } from '@/registry/dhatu/ui/verification-code';

const positions = [1, 2, 3, 4];

export default function VerificationCodeDemo() {
  const id = useId();
  return (
    <div className={cn(typography.bodySmall, 'grid gap-2')}>
      <label htmlFor={id} className="font-medium">
        Verification code
      </label>
      <VerificationCode id={id} length={positions.length}>
        {positions.map((position) => (
          <VerificationCodeInput
            key={position}
            aria-label={position === 1 ? undefined : `Digit ${position} of ${positions.length}`}
          />
        ))}
      </VerificationCode>
    </div>
  );
}

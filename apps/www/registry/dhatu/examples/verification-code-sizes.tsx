'use client';
import { useId } from 'react';
import { VerificationCode, VerificationCodeInput } from '@/registry/dhatu/ui/verification-code';

const positions = [1, 2, 3, 4];

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'md', name: 'Medium' },
  { size: 'lg', name: 'Large' },
] as const;

export default function VerificationCodeSizes() {
  const id = useId();
  return (
    <div className="flex flex-col gap-4 text-sm">
      {sizes.map(({ size, name }) => (
        <div key={size} className="grid gap-2">
          <label htmlFor={id + size} className="font-medium">
            {name}
          </label>
          <VerificationCode id={id + size} size={size} length={positions.length}>
            {positions.map((position) => (
              <VerificationCodeInput
                key={position}
                aria-label={position === 1 ? undefined : `Digit ${position} of ${positions.length}`}
              />
            ))}
          </VerificationCode>
        </div>
      ))}
    </div>
  );
}

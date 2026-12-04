'use client';
import { useId } from 'react';
import { VerificationCode, VerificationCodeInput } from '@/registry/dhatu/ui/verification-code';

export default function Demo() {
  const id = useId();
  return (
    <div className="grid gap-2">
      <label htmlFor={id}>Verification code</label>
      <VerificationCode id={id} length={4} aria-label="Verification code">
        {['first', 'second', 'third', 'fourth'].map((position) => (
          <VerificationCodeInput key={position} />
        ))}
      </VerificationCode>
    </div>
  );
}

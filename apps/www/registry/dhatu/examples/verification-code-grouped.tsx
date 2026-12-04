'use client';
import { useId } from 'react';
import {
  VerificationCode,
  VerificationCodeInput,
  VerificationCodeSeparator,
} from '@/registry/dhatu/ui/verification-code';

export default function VerificationCodeGrouped() {
  const id = useId();
  return (
    <div className="grid gap-2 text-sm">
      <label htmlFor={id} className="font-medium">
        Enter the 6-digit code we sent to your phone
      </label>
      <VerificationCode id={id} length={6}>
        <VerificationCodeInput />
        <VerificationCodeInput aria-label="Digit 2 of 6" />
        <VerificationCodeInput aria-label="Digit 3 of 6" />
        <VerificationCodeSeparator />
        <VerificationCodeInput aria-label="Digit 4 of 6" />
        <VerificationCodeInput aria-label="Digit 5 of 6" />
        <VerificationCodeInput aria-label="Digit 6 of 6" />
      </VerificationCode>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/dhatu/ui/button';
import { Input, type InputProps } from '@/registry/dhatu/ui/input';

type PasswordInputProps = Omit<InputProps, 'type'> & { showLabel?: string; hideLabel?: string };
function PasswordInput({
  showLabel = 'Show password',
  hideLabel = 'Hide password',
  className,
  disabled,
  size,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div data-slot="password-input-group" className="flex items-center gap-2">
      <Input
        data-slot="password-input"
        type={visible ? 'text' : 'password'}
        size={size}
        disabled={disabled}
        className={cn('min-w-0 flex-1', className)}
        {...props}
      />
      <Button
        data-slot="password-input-toggle"
        type="button"
        size={size}
        disabled={disabled}
        intent="neutral"
        variant="outline"
        onClick={() => setVisible(!visible)}
      >
        {visible ? hideLabel : showLabel}
      </Button>
    </div>
  );
}

export { PasswordInput, type PasswordInputProps };

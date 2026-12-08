'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Input, type InputProps } from '@/registry/dhatu/ui/input';

type PasswordInputProps = Omit<InputProps, 'type'> & {
  inputClassName?: string;
  showLabel?: string;
  hideLabel?: string;
};

const toggleEndPadding = {
  sm: 'pe-9',
  md: 'pe-10',
  lg: 'pe-11',
} as const;

const toggleSizeClass = {
  sm: 'end-1 size-6',
  md: 'end-1 size-7',
  lg: 'end-1.5 size-8',
} as const;

function PasswordInput({
  showLabel = 'Show password',
  hideLabel = 'Hide password',
  className,
  inputClassName,
  disabled,
  size = 'md',
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const resolvedSize = size ?? 'md';

  return (
    <div data-slot="password-input-group" className={cn('relative flex w-full min-w-0 items-center', className)}>
      <Input
        data-slot="password-input"
        type={visible ? 'text' : 'password'}
        size={resolvedSize}
        disabled={disabled}
        className={cn(toggleEndPadding[resolvedSize], inputClassName)}
        {...props}
      />
      <button
        data-slot="password-input-toggle"
        type="button"
        disabled={disabled}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        onClick={() => setVisible((prev) => !prev)}
        className={cn(
          'absolute inline-grid place-items-center rounded-sm text-muted-foreground',
          'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
          'hover:not-disabled:bg-muted hover:not-disabled:text-foreground',
          'focus-visible:outline-2 focus-visible:outline-ring',
          'disabled:cursor-not-allowed disabled:opacity-50',
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          toggleSizeClass[resolvedSize],
        )}
      >
        {visible ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
            <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
            <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
            <path d="m2 2 20 20" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}

export { PasswordInput, type PasswordInputProps };

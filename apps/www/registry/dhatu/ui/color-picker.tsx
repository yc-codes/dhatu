'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { type ChangeEvent, type ComponentProps, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Heights match Input and Button, so the control lines up cleanly in a form row.
const colorPickerVariants = cva(
  [
    'inline-flex shrink-0 items-center rounded-md border border-input bg-transparent text-foreground shadow-xs',
    'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring',
    'has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]:focus-visible]:outline-destructive',
    'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: ['h-8 gap-1.5 px-1.5 [--color-swatch:--spacing(5)]', typeScale.caption],
        md: ['h-9 gap-2 px-1.5 [--color-swatch:--spacing(6)]', typeScale.bodySmall],
        lg: ['h-11 gap-2.5 px-2 [--color-swatch:--spacing(7)]', typeScale.body],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

type ColorPickerProps = Omit<ComponentProps<'input'>, 'type' | 'size'> &
  VariantProps<typeof colorPickerVariants> & {
    /** Preset hex swatches rendered below the picker for one-click selection. */
    presets?: readonly string[];
    /** Show the editable hex value beside the colour swatch. */
    showValue?: boolean;
    /** Fires with the lowercase six-digit hex string whenever the colour changes. */
    onValueChange?: (value: string) => void;
    /** Accessible label for the hex text input when `showValue` is enabled. */
    hexInputLabel?: string;
  };

function ColorPicker({
  className,
  size,
  value,
  defaultValue = '#000000',
  onChange,
  onValueChange,
  presets,
  showValue = true,
  disabled,
  hexInputLabel = 'Hex color value',
  ...props
}: ColorPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const syncing = useRef(false);
  const controlled = typeof value === 'string';
  const [internal, setInternal] = useState(
    typeof defaultValue === 'string' && HEX_RE.test(defaultValue) ? defaultValue.toLowerCase() : '#000000',
  );
  const currentColor = controlled ? (HEX_RE.test(value) ? value.toLowerCase() : '#000000') : internal;
  const [hexDraft, setHexDraft] = useState(currentColor);

  useEffect(() => {
    setHexDraft(currentColor);
  }, [currentColor]);

  function commitColor(next: string) {
    if (!HEX_RE.test(next)) return;
    const normalized = next.toLowerCase();
    setHexDraft(controlled ? currentColor : normalized);
    if (normalized === currentColor) return;
    if (!controlled) setInternal(normalized);

    const node = inputRef.current;
    if (node && node.value !== normalized) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(node, normalized);
      syncing.current = true;
      try {
        node.dispatchEvent(new Event('input', { bubbles: true }));
        node.dispatchEvent(new Event('change', { bubbles: true }));
      } finally {
        syncing.current = false;
      }
    }
    onValueChange?.(normalized);
  }

  function handleNativeChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value.toLowerCase();
    if (!controlled) setInternal(next);
    setHexDraft(controlled ? currentColor : next);
    onChange?.(event);
    if (!syncing.current) onValueChange?.(next);
  }

  return (
    <div data-slot="color-picker-root" className="inline-flex flex-col gap-2">
      <div data-slot="color-picker-group" className={cn(colorPickerVariants({ size }), className)}>
        <input
          ref={inputRef}
          data-slot="color-picker"
          {...props}
          type="color"
          disabled={disabled}
          value={currentColor}
          onChange={handleNativeChange}
          className={cn(
            'size-(--color-swatch) shrink-0 cursor-pointer appearance-none rounded-sm border border-border bg-transparent p-0 outline-hidden',
            'disabled:cursor-not-allowed',
            '[&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-[calc(var(--radius-sm)-1px)] [&::-webkit-color-swatch]:border-0',
            '[&::-moz-color-swatch]:rounded-[calc(var(--radius-sm)-1px)] [&::-moz-color-swatch]:border-0',
          )}
        />
        {showValue && (
          <input
            data-slot="color-picker-hex"
            type="text"
            inputMode="text"
            spellCheck={false}
            maxLength={7}
            disabled={disabled}
            aria-label={hexInputLabel}
            value={hexDraft}
            onChange={(event) => {
              const raw = event.target.value;
              setHexDraft(raw);
              const candidate = raw.startsWith('#') ? raw : `#${raw}`;
              if (HEX_RE.test(candidate)) commitColor(candidate);
            }}
            onBlur={() => {
              setHexDraft(currentColor);
            }}
            className="w-[7.5ch] min-w-0 bg-transparent font-mono text-foreground uppercase outline-hidden disabled:cursor-not-allowed"
          />
        )}
      </div>
      {presets && presets.length > 0 && (
        <div data-slot="color-picker-presets" className="flex flex-wrap items-center gap-1.5">
          {presets
            .filter((preset) => HEX_RE.test(preset))
            .map((preset) => {
              const selected = currentColor.toLowerCase() === preset.toLowerCase();
              return (
                <button
                  key={preset}
                  type="button"
                  data-slot="color-picker-preset"
                  data-selected={selected || undefined}
                  disabled={disabled}
                  aria-label={`Select color ${preset}`}
                  aria-pressed={selected}
                  onClick={() => commitColor(preset)}
                  style={{ backgroundColor: preset }}
                  className={cn(
                    'size-5 shrink-0 cursor-pointer rounded-sm border border-border shadow-xs',
                    'transition-[scale,box-shadow] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
                    'hover:not-disabled:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                    'data-selected:ring-2 data-selected:ring-ring data-selected:ring-offset-1 data-selected:ring-offset-background',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                  )}
                />
              );
            })}
        </div>
      )}
    </div>
  );
}

export { ColorPicker, type ColorPickerProps, colorPickerVariants };

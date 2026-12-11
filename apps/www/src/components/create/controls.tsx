'use client';
import { Check, Lock, LockOpen } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  DENSITY_OPTIONS,
  FONT_OPTIONS,
  type FontStacks,
  type Palette,
  type Preset,
  RADIUS_OPTIONS,
  SCALE_OPTIONS,
  SHADOW_OPTIONS,
  WEIGHT_OPTIONS,
} from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';

function Choices<T extends string>({
  label,
  value,
  options,
  onChange,
  layout,
  render,
}: {
  label: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (id: T) => void;
  layout: string;
  render: (id: T, label: string) => ReactNode;
}) {
  const colours = label === 'Colour palette';
  return (
    <fieldset className="min-w-0">
      <RadioGroup
        value={value}
        onValueChange={onChange}
        aria-label={label}
        className={cn('grid gap-0.5', layout, !colours && 'rounded-lg bg-muted p-0.5')}
      >
        {options.map((option) => (
          <label
            htmlFor={`studio-${option.id}`}
            key={option.id}
            title={option.label}
            className={cn(
              typography.caption,
              'relative flex min-w-0 cursor-pointer items-center justify-center rounded-md font-medium has-focus-visible:outline-2 has-focus-visible:outline-ring',
              colours
                ? 'size-8 rounded-full has-data-checked:outline-2 has-data-checked:outline-offset-1 has-data-checked:outline-foreground'
                : 'min-h-7 text-muted-foreground hover:text-foreground has-data-checked:bg-background has-data-checked:text-foreground has-data-checked:shadow-xs',
            )}
          >
            <Radio id={`studio-${option.id}`} value={option.id} aria-label={option.label} className="sr-only" />
            {render(option.id, option.label)}
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

export function Controls({
  preset,
  palettes,
  fontStacks,
  update,
  locks,
  toggleLock,
}: {
  preset: Preset;
  locks: (keyof Preset)[];
  toggleLock: (key: keyof Preset) => void;
  palettes: Palette[];
  fontStacks: FontStacks;
  update: (next: Partial<Preset>) => void;
}) {
  function heading(key: keyof Preset, title: string) {
    const locked = locks.includes(key);
    const action = `${locked ? 'Unlock' : 'Lock'} ${title.toLowerCase()} for shuffle`;
    return (
      <div id={`control-${key}`} className="flex scroll-mt-3 items-center justify-between">
        <h3
          id={`studio-${key}-label`}
          tabIndex={-1}
          className={cn(typography.label, 'rounded-sm focus-visible:outline-2 focus-visible:outline-ring')}
        >
          {title}
        </h3>
        {key === 'theme' && (
          <span className={cn(typography.caption, 'ms-auto me-1 text-muted-foreground')}>{palette.label}</span>
        )}
        <Button
          size="sm"
          variant="ghost"
          intent="neutral"
          className={cn('size-7 p-0 [&_svg]:size-3.5', !locked && 'text-muted-foreground')}
          aria-label={action}
          title={action}
          onClick={() => toggleLock(key)}
        >
          {locked ? <Lock /> : <LockOpen />}
        </Button>
      </div>
    );
  }
  const palette = palettes.find((p) => p.id === preset.theme) ?? palettes[0];
  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 px-4 py-3">
      <div className="grid gap-1">
        {heading('theme', 'Colour palette')}
        <Choices
          label="Colour palette"
          value={preset.theme}
          options={palettes}
          onChange={(theme) => update({ theme })}
          layout="grid-cols-7 justify-items-center"
          render={(id) => (
            <span
              aria-hidden="true"
              className="grid size-7 place-items-center rounded-full"
              style={{
                backgroundColor: `var(--sample-${id}-primary)`,
                color: `var(--sample-${id}-primary-foreground)`,
              }}
            >
              {id === preset.theme && <Check className="size-4" />}
            </span>
          )}
        />
      </div>
      <div className="grid gap-1">
        {heading('radius', 'Radius')}
        <Choices
          label="Radius"
          value={preset.radius}
          options={RADIUS_OPTIONS}
          onChange={(radius) => update({ radius })}
          layout="grid-cols-5"
          render={(id, label) => (
            <span className="flex items-center gap-1 tabular-nums">
              <span
                aria-hidden="true"
                className="size-2.5 border-s-2 border-t-2 border-current"
                style={{ borderStartStartRadius: RADIUS_OPTIONS.find((option) => option.id === id)?.value }}
              />
              {label}
            </span>
          )}
        />
      </div>
      <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-1">
        {heading('shadow', 'Shadows')}
        <Choices
          label="Shadows"
          value={preset.shadow}
          options={SHADOW_OPTIONS}
          onChange={(shadow) => update({ shadow })}
          layout="grid-cols-3"
          render={(_, label) => label}
        />
      </div>
      <div className="grid gap-1">
        {heading('font', 'Typeface')}
        <Select value={preset.font} onValueChange={(font) => font && update({ font })}>
          <SelectTrigger size="sm" aria-labelledby="studio-font-label" className="w-full">
            <SelectValue>{FONT_OPTIONS.find((item) => item.id === preset.font)?.label}</SelectValue>
            <SelectIcon />
          </SelectTrigger>
          <SelectPopup>
            <SelectList>
              {FONT_OPTIONS.map((item) => (
                <SelectItem
                  key={item.id}
                  value={item.id}
                  style={{ fontFamily: fontStacks[item.id] ?? palette.light['font-sans'] }}
                >
                  <SelectItemText>
                    {item.label}{' '}
                    <span aria-hidden="true" className="ms-2 text-lg">
                      Ag 09
                    </span>
                  </SelectItemText>
                  <SelectItemIndicator />
                </SelectItem>
              ))}
            </SelectList>
          </SelectPopup>
        </Select>
      </div>
      <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-1">
        {heading('scale', 'Scale')}
        <Choices
          label="Type scale"
          value={preset.scale}
          options={SCALE_OPTIONS}
          onChange={(scale) => update({ scale })}
          layout="grid-cols-3"
          render={(_, label) => label}
        />
      </div>
      <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-1">
        {heading('weight', 'Weight')}
        <Choices
          label="Weight"
          value={preset.weight}
          options={WEIGHT_OPTIONS}
          onChange={(weight) => update({ weight })}
          layout="grid-cols-2"
          render={(_, label) => label}
        />
      </div>
      <div className="grid gap-1">
        {heading('density', 'Density')}
        <Choices
          label="Density"
          value={preset.density}
          options={DENSITY_OPTIONS}
          onChange={(density) => update({ density })}
          layout="grid-cols-[1fr_1fr_1.3fr]"
          render={(_, label) => label}
        />
      </div>
    </div>
  );
}

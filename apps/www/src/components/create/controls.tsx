'use client';
import { type ReactNode, useState } from 'react';
import {
  CORNER_OPTIONS,
  DENSITY_OPTIONS,
  FONT_OPTIONS,
  type FontStacks,
  type Palette,
  type Preset,
  RADIUS_OPTIONS,
} from '@/lib/presets';
import { typography } from '@/registry/dhatu/lib/foundations';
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
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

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
  return (
    <fieldset className="min-w-0">
      <legend className={typography.label}>{label}</legend>
      <RadioGroup value={value} onValueChange={onChange} aria-label={label} className={`mt-2 grid gap-1.5 ${layout}`}>
        {options.map((option) => (
          <label
            htmlFor={`studio-${option.id}`}
            key={option.id}
            className="relative flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-card px-1.5 py-1.5 text-xs font-medium hover:bg-muted has-data-checked:border-primary has-data-checked:bg-accent has-data-checked:shadow-[inset_0_0_0_1px_var(--primary)] has-focus-visible:outline-2 has-focus-visible:outline-ring"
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
}: {
  preset: Preset;
  palettes: Palette[];
  fontStacks: FontStacks;
  update: (next: Partial<Preset>) => void;
}) {
  const [group, setGroup] = useState('Palette');
  const panel = (name: string) => (group === name ? 'block' : 'hidden lg:block');
  const palette = palettes.find((item) => item.id === preset.theme) ?? palettes[0];
  return (
    <div className="grid gap-3 p-3 lg:gap-5 lg:p-5">
      <ToggleGroup
        size="sm"
        aria-label="Control group"
        value={[group]}
        onValueChange={(v) => v[0] && setGroup(v[0])}
        className="grid grid-cols-4 lg:hidden"
      >
        {['Palette', 'Shape', 'Font', 'Density'].map((g) => (
          <ToggleItem value={g} key={g}>
            {g}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <div className={panel('Palette')}>
        <Choices
          label="Colour palette"
          value={preset.theme}
          options={palettes}
          onChange={(theme) => update({ theme })}
          layout="grid-cols-3 lg:grid-cols-2"
          render={(id, label) => (
            <span className="grid w-full gap-1 text-start">
              <span className="flex h-6 overflow-hidden rounded-sm border border-border">
                {['primary', 'background', 'muted', 'border', 'success', 'warning', 'destructive'].map((key, i) => (
                  <span
                    aria-hidden="true"
                    key={key}
                    className={i === 0 ? 'flex-3' : 'flex-1'}
                    style={{ backgroundColor: `var(--sample-${id}-${key})` }}
                  />
                ))}
              </span>
              {label}
            </span>
          )}
        />
      </div>
      <div className={panel('Shape')}>
        <div className="grid gap-4 lg:border-y lg:border-border lg:py-5">
          <Choices
            label="Radius (rem)"
            value={preset.radius}
            options={RADIUS_OPTIONS}
            onChange={(radius) => update({ radius })}
            layout="grid-cols-5"
            render={(id, label) => (
              <span className="grid justify-items-center gap-1 font-mono">
                <span
                  aria-hidden="true"
                  className="h-5 w-6 border-s-2 border-t-2 border-current"
                  style={{ borderStartStartRadius: `${id}rem` }}
                />
                {label}
              </span>
            )}
          />
          <Choices
            label="Corner style"
            value={preset.corners}
            options={CORNER_OPTIONS}
            onChange={(corners) => update({ corners })}
            layout="grid-cols-2"
            render={(id, label) => (
              <>
                <span
                  aria-hidden="true"
                  className={`size-4 rounded-[40%] border-2 border-current ${id === 'ios' ? '[corner-shape:squircle]' : ''}`}
                />
                {label}
              </>
            )}
          />
        </div>
      </div>
      <div className={panel('Font')}>
        <div className="grid gap-2">
          <span id="studio-font-label" className={typography.label}>
            Typeface
          </span>
          <Select value={preset.font} onValueChange={(font) => font && update({ font })}>
            <SelectTrigger aria-labelledby="studio-font-label" className="w-full">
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
          <p
            className="flex items-baseline justify-between rounded-md bg-muted px-3 py-2"
            style={{ fontFamily: fontStacks[preset.font] ?? palette.light['font-sans'] }}
          >
            <span className="text-3xl tracking-tight">Aa Bb</span>
            <span className="text-sm tabular-nums text-muted-foreground">0123456789</span>
          </p>
        </div>
      </div>
      <div className={panel('Density')}>
        <Choices
          label="Density"
          value={preset.density}
          options={DENSITY_OPTIONS}
          onChange={(density) => update({ density })}
          layout="grid-cols-[1fr_1fr_auto]"
          render={(_, label) => label}
        />
      </div>
    </div>
  );
}

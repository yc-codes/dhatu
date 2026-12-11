'use client';

import Link from 'fumadocs-core/link';
import { type CSSProperties, useState } from 'react';
import { DEFAULT_PRESET, DENSITY_OPTIONS, RADIUS_OPTIONS } from '@/lib/presets';
import { typeScale, typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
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
import { Switch } from '@/registry/dhatu/ui/switch';
import { PaletteSpecimen } from './palette-specimen';
import { panel, section, sectionTitle, textLink } from './styles';

const pane = `${panel} p-5 sm:p-6`;
const sub = `${typeScale.body} mb-4 font-semibold`;
const roles = ['pageTitle', 'sectionTitle', 'body', 'bodySmall', 'label', 'caption'] as const;
export function Foundations() {
  const [density, setDensity] = useState('default');
  const [radius, setRadius] = useState(DEFAULT_PRESET.radius);
  const [show, setShow] = useState(true);
  const spacing = DENSITY_OPTIONS.find((item) => item.id === density)?.value;
  return (
    <section className={section}>
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={sectionTitle}>Design tokens</h2>
        <Link href="/docs/foundations" className={`${typeScale.bodySmall} ${textLink}`}>
          Foundation guide
        </Link>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
        <div className="grid min-w-0 items-center sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-sm lg:col-span-1 lg:row-span-2">
          <PaletteSpecimen />
        </div>
        <div className={pane}>
          <h3 className={sub}>Typography</h3>
          <div className="grid gap-1.5">
            {roles.map((role) => (
              <div key={role} className={typography[role]}>
                {
                  {
                    pageTitle: 'Page title',
                    sectionTitle: 'Section title',
                    body: 'Body text',
                    bodySmall: 'Small body',
                    label: 'Field label',
                    caption: 'Caption',
                  }[role]
                }
              </div>
            ))}
          </div>
        </div>
        <div className={pane}>
          <h3 className={sub}>Spacing & density</h3>
          <div className="flex flex-wrap gap-1">
            {DENSITY_OPTIONS.map((item) => (
              <Button
                size="sm"
                key={item.id}
                variant={density === item.id ? 'soft' : 'ghost'}
                aria-pressed={density === item.id}
                onClick={() => setDensity(item.id)}
                className="px-1.5"
              >
                {item.label}
              </Button>
            ))}
          </div>
          <div style={{ '--spacing': spacing } as CSSProperties} className="mt-4 grid gap-2">
            {[
              ['field-gap', 'w-field-gap'],
              ['form-gap', 'w-form-gap'],
              ['section-gap', 'w-section-gap'],
              ['page-gutter', 'w-page-gutter'],
            ].map(([name, width]) => (
              <div key={name} className="flex items-center justify-between border-b border-border py-1">
                <code className={typeScale.caption}>{name}</code>
                <span className={`h-3 bg-primary ${width}`} />
              </div>
            ))}
          </div>
        </div>
        <div className={pane}>
          <h3 className={sub}>Radius</h3>
          <div className="grid grid-cols-[1fr_auto] items-center gap-3">
            <div
              aria-hidden="true"
              className="grid h-20 place-items-center border-2 border-primary bg-primary/10 text-primary"
              style={{ borderRadius: RADIUS_OPTIONS.find((item) => item.id === radius)?.value }}
            >
              <span className="font-serif text-3xl">Aa</span>
            </div>
            <div className={`${typeScale.caption} grid gap-1`}>
              <span id="specimen-radius">Radius</span>
              <Select
                value={radius}
                onValueChange={(next) => {
                  if (next !== null) setRadius(next);
                }}
              >
                <SelectTrigger size="sm" aria-labelledby="specimen-radius">
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPopup>
                  <SelectList>
                    {RADIUS_OPTIONS.map((item) => (
                      <SelectItem value={item.id} key={item.id}>
                        <SelectItemText>{item.label}</SelectItemText>
                        <SelectItemIndicator />
                      </SelectItem>
                    ))}
                  </SelectList>
                </SelectPopup>
              </Select>
            </div>
          </div>
        </div>
        <div className={pane}>
          <h3 className={sub}>Motion timing</h3>
          <label className={`${typeScale.label} flex items-center justify-between gap-3 font-medium`}>
            Show surface
            <Switch checked={show} onCheckedChange={setShow} />
          </label>
          <div className="my-4 rounded-lg border border-dashed border-border p-1">
            <div
              aria-hidden="true"
              className={`rounded-md bg-primary p-4 font-mono ${typeScale.caption} text-primary-foreground transition-[opacity,transform] ease-(--dhatu-ease-enter) motion-reduce:transition-none ${show ? 'translate-y-0 opacity-100 duration-(--dhatu-duration-enter)' : 'translate-y-1 opacity-0 duration-(--dhatu-duration-exit)'}`}
            >
              Surface preview
            </div>
          </div>
          <p className={`${typeScale.caption} text-muted-foreground`}>
            Enter 170ms · Exit 100ms
            <br />
            Respects reduced motion.
          </p>
        </div>
      </div>
    </section>
  );
}

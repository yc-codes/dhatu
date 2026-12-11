'use client';

import Link from 'fumadocs-core/link';
import { type CSSProperties, useState } from 'react';
import { CORNER_OPTIONS, DENSITY_OPTIONS, RADIUS_OPTIONS } from '@/lib/presets';
import { typography } from '@/registry/dhatu/lib/foundations';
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
import { sectionTitle } from './styles';

const pane = 'min-w-0 bg-card p-5 text-card-foreground';
const sub = 'mb-4 font-mono text-xs text-muted-foreground';
const roles = ['pageTitle', 'sectionTitle', 'body', 'bodySmall', 'label', 'caption'] as const;
export function Foundations() {
  const [density, setDensity] = useState('default');
  const [radius, setRadius] = useState('0.5');
  const [corners, setCorners] = useState('round');
  const [show, setShow] = useState(true);
  const spacing = DENSITY_OPTIONS.find((item) => item.id === density)?.value;
  return (
    <section className="border-t border-border py-8">
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className={sectionTitle}>Foundation specimens</h2>
        <Link
          href="/docs/foundations"
          className="rounded-sm text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
        >
          Foundation guide
        </Link>
      </header>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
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
                className="px-2"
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
                <code className="text-xs">{name}</code>
                <span className={`h-3 bg-primary ${width}`} />
              </div>
            ))}
          </div>
        </div>
        <div className={pane}>
          <h3 className={sub}>Corners & radius</h3>
          <div className="mb-3 flex gap-1">
            {CORNER_OPTIONS.map((item) => (
              <Button
                key={item.id}
                size="sm"
                variant={corners === item.id ? 'soft' : 'ghost'}
                aria-pressed={corners === item.id}
                onClick={() => setCorners(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_auto] items-center gap-3">
            <div
              aria-hidden="true"
              className="grid h-20 place-items-center border-2 border-primary bg-primary/10 text-primary"
              style={
                { borderRadius: `${radius}rem`, cornerShape: corners === 'ios' ? 'squircle' : 'round' } as CSSProperties
              }
            >
              <span className="font-serif text-3xl">Aa</span>
            </div>
            <div className="grid gap-1 text-xs">
              <span id="specimen-radius">Radius (rem)</span>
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
          <label className="flex items-center justify-between gap-3 text-sm font-medium">
            Show surface
            <Switch checked={show} onCheckedChange={setShow} />
          </label>
          <div className="my-4 rounded-lg border border-dashed border-border p-1">
            <div
              aria-hidden="true"
              className={`rounded-md bg-primary p-4 font-mono text-xs text-primary-foreground transition-[opacity,transform] ease-(--dhatu-ease-enter) motion-reduce:transition-none ${show ? 'translate-y-0 opacity-100 duration-(--dhatu-duration-enter)' : 'translate-y-1 opacity-0 duration-(--dhatu-duration-exit)'}`}
            >
              Surface preview
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter 170ms · Exit 100ms
            <br />
            Respects reduced motion.
          </p>
        </div>
      </div>
    </section>
  );
}

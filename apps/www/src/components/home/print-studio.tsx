'use client';

import { CodeXml, Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PaletteSwatches } from '@/components/palette-swatches';
import { useSitePalette } from '@/components/site-palette';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/registry/dhatu/ui/slider';
import { Switch } from '@/registry/dhatu/ui/switch';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { InspectPart } from './inspect-part';
import { forms, initialLayers, makePrint, type PrintForm } from './print';

const marks = {
  Ridge: 'M1 16 11 4 15 9 21 2 35 16 M9 16 19 5 M18 16 23 10 29 16',
  Fold: 'M1 15 12 3 17 15 28 3 M5 15 16 3 21 15 32 3 M9 15 20 3 25 15 35 4',
  Spool: 'M16 9a6 6 0 1 0 0 .1 M21 9a6 6 0 1 0 0 .1 M26 9a6 6 0 1 0 0 .1 M31 9a6 6 0 1 0 0 .1',
  Loom: 'M1 5 Q5 0 9 5 T17 5 25 5 33 5 M1 9 Q5 4 9 9 T17 9 25 9 33 9 M1 13 Q5 8 9 13 T17 13 25 13 33 13',
};

export function PrintStudio() {
  const { palette } = useSitePalette();
  const [form, setForm] = useState<PrintForm>('Ridge');
  const [ridgeLayers, setRidgeLayers] = useState(initialLayers);
  const [impressions, setImpressions] = useState(18);
  const mountain = form === 'Ridge';
  const layers = mountain ? ridgeLayers : impressions;
  const [reverse, setReverse] = useState(false);
  const [inspecting, setInspecting] = useState(false);
  const print = useMemo(() => makePrint(form, layers, palette, reverse), [form, layers, palette, reverse]);

  return (
    <div className="print-studio">
      <figure className="print-sheet">
        {/* biome-ignore lint/performance/noImgElement: this is the downloadable, dynamically generated SVG. */}
        <img
          width="760"
          height="400"
          src={print}
          alt={`${form} pattern in ${palette.label}, made with ${layers} layers${reverse ? ', colours reversed' : ''}.`}
        />
      </figure>
      <section className="press-settings" aria-labelledby="print-settings">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="print-settings" className="press-settings-title">
            Print settings
          </h2>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            intent="neutral"
            aria-pressed={inspecting}
            onClick={() => setInspecting(!inspecting)}
            className={cn(
              typeScale.caption,
              '-me-2 h-8 gap-1.5 rounded-sm px-2 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground',
            )}
          >
            <CodeXml aria-hidden="true" /> Inspect parts
          </Button>
        </header>
        <div className="press-fields">
          <div>
            <div className="press-label">
              <span id="print-form">Pattern</span>
              {inspecting && <InspectPart part="toggle-group" />}
            </div>
            <ToggleGroup
              aria-labelledby="print-form"
              size="sm"
              value={[form]}
              onValueChange={(next) => {
                if (next[0]) setForm(next[0]);
              }}
              className="press-forms"
            >
              {forms.map((name) => (
                <ToggleItem key={name} value={name}>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 18"
                    className="size-9 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  >
                    <path d={marks[name]} />
                  </svg>
                  {name}
                </ToggleItem>
              ))}
            </ToggleGroup>
          </div>
          <div>
            <div className="press-label">
              <span>Ink &amp; theme</span>
              {inspecting ? <InspectPart part="button" /> : <span className="press-value">{palette.label}</span>}
            </div>
            <PaletteSwatches className="press-inks" />
          </div>
          <div>
            <Slider
              min={mountain ? 4 : 6}
              max={mountain ? 12 : 30}
              value={layers}
              onValueChange={mountain ? setRidgeLayers : setImpressions}
            >
              <SliderLabel>Layers</SliderLabel>
              <span className="flex items-center gap-2">
                {inspecting && <InspectPart part="slider" />}
                <SliderValue className="font-mono" />
              </span>
              <SliderControl>
                <SliderTrack>
                  <SliderIndicator />
                  <SliderThumb />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>
          <div className="flex items-center justify-between gap-2">
            <label className="flex flex-1 items-center justify-between gap-2.5 font-medium">
              Reverse ink <Switch checked={reverse} onCheckedChange={setReverse} />
            </label>
            {inspecting && <InspectPart part="switch" />}
          </div>
        </div>
        <a
          href={print}
          download={`dhatu-${form.toLowerCase()}-${palette.id}-${layers}${reverse ? '-reverse' : ''}.svg`}
          className={cn(buttonVariants({ variant: 'outline', intent: 'neutral', size: 'sm' }), 'press-download')}
        >
          <Download aria-hidden="true" /> Download print{' '}
          <span className={cn(typeScale.caption, 'ms-auto font-mono text-muted-foreground')}>SVG</span>
        </a>
      </section>
    </div>
  );
}

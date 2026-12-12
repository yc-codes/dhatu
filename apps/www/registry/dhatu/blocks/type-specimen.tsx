'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Card } from '@/registry/dhatu/ui/card';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/registry/dhatu/ui/slider';

export default function TypeSpecimen() {
  const [size, setSize] = useState(48);
  return (
    <Card data-slot="type-specimen" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <h2 className={cn(typography.body, 'font-semibold')}>Type specimen</h2>
      <div
        className="break-words rounded-lg bg-primary p-4 leading-tight text-primary-foreground"
        style={{ fontSize: size }}
      >
        Aa 0123
      </div>
      <Slider min={20} max={76} value={size} onValueChange={setSize}>
        <SliderLabel>Font size</SliderLabel>
        <SliderValue>{() => `${size}px`}</SliderValue>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Card>
  );
}

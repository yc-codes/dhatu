'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';

// Let the browser convert the active theme's colour space to sRGB before computing WCAG luminance.
export function PairContrast() {
  const ref = useRef<HTMLSpanElement>(null);
  const [ratio, setRatio] = useState('');
  useEffect(() => {
    const sample = ref.current?.parentElement;
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!sample || !ctx) return;
    function luminance(css: string) {
      if (!ctx) return 0;
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, (channel) => {
        const c = channel / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return r * 0.2126 + g * 0.7152 + b * 0.0722;
    }
    function measure() {
      if (!sample) return;
      const style = getComputedStyle(sample);
      const a = luminance(style.color),
        b = luminance(style.backgroundColor);
      setRatio(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2));
    }
    measure();
    const observer = new MutationObserver(measure);
    for (let ancestor: HTMLElement | null = sample; ancestor; ancestor = ancestor.parentElement)
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} className="font-mono text-xs tabular-nums">
      {ratio && `${ratio}:1`}
    </span>
  );
}

const timings = [
  ['Control', '--dhatu-duration', 'Booking selected', 'Booking available', 'duration-(--dhatu-duration) ease-out'],
  [
    'Enter',
    '--dhatu-duration-enter',
    'Details open',
    'Details closed',
    'duration-(--dhatu-duration-enter) ease-(--dhatu-ease-enter)',
  ],
  [
    'Exit',
    '--dhatu-duration-exit',
    'Notice dismissed',
    'Notice visible',
    'duration-(--dhatu-duration-exit) ease-(--dhatu-ease-enter)',
  ],
] as const;

export function MotionLab() {
  const [active, setActive] = useState(false);
  return (
    <figure className="not-prose my-5 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <strong>Three timings, one interaction</strong>
        <Button size="sm" aria-pressed={active} onClick={() => setActive(!active)}>
          {active ? 'Reset motion' : 'Run motion'}
        </Button>
      </figcaption>
      <div className="grid grid-cols-3 gap-px border-y border-border bg-border">
        {timings.map(([title, token, on, off, timing], i) => (
          <div key={title} className="min-w-0 bg-card p-2 sm:p-4">
            <strong>{title}</strong>
            <div className="my-4 flex h-10 items-center rounded-md bg-muted p-1">
              <span
                aria-hidden
                className={`h-full w-2/3 rounded-sm bg-primary transition-[opacity,translate] motion-reduce:transition-none ${timing} ${i === 0 ? (active ? 'translate-x-1/2' : 'translate-x-0') : (i === 1) === active ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
            <div className="text-sm">{active ? on : off}</div>
            <code className="break-words text-xs text-muted-foreground">{token}</code>
          </div>
        ))}
      </div>
      <p className="px-4 py-3 text-sm">
        With reduced motion, the three states change immediately. Their labels still describe the outcome.
      </p>
    </figure>
  );
}

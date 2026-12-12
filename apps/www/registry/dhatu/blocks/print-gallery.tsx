'use client';

import { ChevronLeft, ChevronRight, Download, Heart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { artwork, forms, initialLayers, type PrintForm } from '@/registry/dhatu/lib/print-art';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';

const small = { variant: 'ghost', intent: 'neutral', size: 'sm', className: 'size-8 p-0' } as const;
const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
export default function PrintGallery({ source }: { source?: (form: PrintForm) => string }) {
  const card = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState('');
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const title = forms[index];
  const saved = liked.includes(title);
  // A downloaded SVG needs the resolved theme colours, since it opens outside the page.
  useEffect(() => {
    if (source || !card.current) return;
    const style = getComputedStyle(card.current);
    const token = (key: string) => style.getPropertyValue(`--${key}`).trim();
    const svg = artwork(title, initialLayers, 'Dhatu', {
      paper: token(title === 'Ridge' ? 'background' : 'primary-foreground'),
      distant: token('primary'),
      near: token('primary'),
      ink: token('foreground'),
      sun: token('destructive'),
    });
    setImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
  }, [source, title]);
  const src = source?.(title) ?? image;
  return (
    <Card ref={card} data-slot="print-gallery" className="overflow-hidden">
      {/* biome-ignore lint/performance/noImgElement: generated SVG doubles as the downloadable print. */}
      <img src={src || undefined} width="760" height="400" className="block w-full" alt={`${title} art print`} />
      <div className="grid gap-4 p-5">
        <div className={row}>
          <div>
            <h2 className={typography.sectionTitle}>{title}</h2>
            <p className={quiet}>
              Print {index + 1} of {forms.length} · Dhatu Editions
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              {...small}
              aria-label="Previous print"
              onClick={() => setIndex((index + forms.length - 1) % forms.length)}
            >
              <ChevronLeft />
            </Button>
            <Button {...small} aria-label="Next print" onClick={() => setIndex((index + 1) % forms.length)}>
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          <a
            className={cn(buttonVariants({ size: 'sm' }), 'flex-1')}
            href={src || undefined}
            download={`${title}.svg`}
            data-astro-reload
          >
            <Download /> Download SVG
          </a>
          <Button
            size="sm"
            variant="outline"
            intent="neutral"
            aria-pressed={saved}
            aria-label="Favourite print"
            onClick={() => setLiked(saved ? liked.filter((item) => item !== title) : [...liked, title])}
          >
            <Heart fill={saved ? 'currentColor' : 'none'} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/dhatu/ui/button';
import { Dialog, DialogClose, DialogPopup, DialogTitle, DialogTrigger } from '@/registry/dhatu/ui/dialog';

const Lightbox = Dialog;
function LightboxTrigger(props: React.ComponentProps<typeof DialogTrigger>) {
  return <DialogTrigger data-slot="lightbox-trigger" {...props} />;
}
type LightboxPopupProps = {
  title: string;
  images: readonly { src: string; alt: string }[];
  initialIndex?: number;
  className?: string;
  labels?: Partial<{ previous: string; next: string; close: string; zoom: string; empty: string }>;
};
function LightboxPopup({ title, images, initialIndex = 0, className, labels }: LightboxPopupProps) {
  return (
    <DialogPopup data-slot="lightbox-popup" className={cn('max-w-4xl', className)}>
      <DialogTitle>{title}</DialogTitle>
      <Gallery images={images} initialIndex={initialIndex} labels={labels} />
    </DialogPopup>
  );
}
function Gallery({ images, initialIndex = 0, labels }: Pick<LightboxPopupProps, 'images' | 'initialIndex' | 'labels'>) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(false);
  const current = Math.max(0, Math.min(index, images.length - 1));
  const image = images[current];
  function move(step: number) {
    setIndex(current + step);
    setZoom(false);
  }
  return (
    <>
      {image ? (
        <div data-slot="lightbox-stage" className="max-h-[65dvh] overflow-auto rounded-lg bg-muted">
          {/* biome-ignore lint/performance/noImgElement: registry consumers can use local blobs and arbitrary remote URLs. */}
          <img
            data-slot="lightbox-image"
            src={image.src}
            alt={image.alt}
            className={zoom ? 'w-[200%] max-w-none' : 'mx-auto max-h-[65dvh] max-w-full object-contain'}
          />
        </div>
      ) : (
        <p>{labels?.empty ?? 'No images'}</p>
      )}
      <div data-slot="lightbox-controls" className="flex flex-wrap items-center gap-2">
        {images.length > 1 && (
          <>
            <Button intent="neutral" variant="outline" disabled={current === 0} onClick={() => move(-1)}>
              {labels?.previous ?? 'Previous'}
            </Button>
            <span aria-live="polite" className="text-sm tabular-nums">
              {current + 1} / {images.length}
            </span>
            <Button intent="neutral" variant="outline" disabled={current === images.length - 1} onClick={() => move(1)}>
              {labels?.next ?? 'Next'}
            </Button>
          </>
        )}
        {image && (
          <Button intent="neutral" variant="outline" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            {labels?.zoom ?? 'Zoom'}
          </Button>
        )}
        <DialogClose render={<Button className="ms-auto" />}>{labels?.close ?? 'Close'}</DialogClose>
      </div>
    </>
  );
}

export { Lightbox, LightboxPopup, type LightboxPopupProps, LightboxTrigger };

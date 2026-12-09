'use client';

import { type ComponentProps, useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Dialog, DialogClose, DialogPopup, DialogTitle, DialogTrigger } from '@/registry/dhatu/ui/dialog';

const Lightbox = Dialog;

function LightboxTrigger(props: ComponentProps<typeof DialogTrigger>) {
  return <DialogTrigger data-slot="lightbox-trigger" {...props} />;
}

type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

type LightboxPopupProps = {
  title: string;
  images: readonly LightboxImage[];
  initialIndex?: number;
  className?: string;
  labels?: Partial<{ previous: string; next: string; close: string; zoom: string; resetZoom: string; empty: string }>;
};

function LightboxPopup({ title, images, initialIndex = 0, className, labels }: LightboxPopupProps) {
  return <Gallery title={title} images={images} initialIndex={initialIndex} className={className} labels={labels} />;
}

/** The popup's children unmount when it closes, so the next opening starts at `initialIndex` again. */
function ResetOnClose({ reset }: { reset: () => void }) {
  useEffect(() => reset, [reset]);
  return null;
}

function Gallery({
  title,
  images,
  initialIndex = 0,
  className,
  labels,
}: Pick<LightboxPopupProps, 'title' | 'images' | 'initialIndex' | 'className' | 'labels'>) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(false);

  const reset = useCallback(() => {
    setIndex(initialIndex);
    setZoom(false);
  }, [initialIndex]);

  useEffect(reset, [reset]);

  const current = Math.max(0, Math.min(index, images.length - 1));
  const image = images[current];

  function select(next: number) {
    setIndex(Math.max(0, Math.min(next, images.length - 1)));
    setZoom(false);
  }

  return (
    <DialogPopup
      data-slot="lightbox-popup"
      size="xl"
      className={cn('max-w-4xl', className)}
      onKeyDown={(event) => {
        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
        if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && current > 0) {
          event.preventDefault();
          select(current - 1);
        } else if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && current < images.length - 1) {
          event.preventDefault();
          select(current + 1);
        }
      }}
    >
      <ResetOnClose reset={reset} />
      <DialogTitle>{title}</DialogTitle>
      <div data-slot="lightbox-gallery" className="grid gap-3">
        {image ? (
          <div data-slot="lightbox-stage" className="relative overflow-hidden rounded-lg border border-border bg-muted">
            <div className="max-h-[60dvh] overflow-auto">
              <button
                type="button"
                aria-label={zoom ? (labels?.resetZoom ?? 'Fit image') : (labels?.zoom ?? 'Zoom image')}
                aria-pressed={zoom}
                onClick={() => setZoom((prev) => !prev)}
                className={cn(
                  'block w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                  zoom ? 'cursor-zoom-out text-start' : 'cursor-zoom-in',
                )}
              >
                {/* biome-ignore lint/performance/noImgElement: registry consumers can use local blobs and arbitrary remote URLs. */}
                <img
                  data-slot="lightbox-image"
                  src={image.src}
                  alt={image.alt}
                  className={cn(zoom ? 'w-[200%] max-w-none' : 'mx-auto max-h-[60dvh] max-w-full object-contain')}
                />
              </button>
            </div>
            {image.caption && (
              <p
                data-slot="lightbox-caption"
                className={cn(
                  typeScale.caption,
                  'border-t border-border bg-popover/90 px-3 py-2 text-muted-foreground',
                )}
              >
                {image.caption}
              </p>
            )}
          </div>
        ) : (
          <p className={cn(typeScale.bodySmall, 'py-8 text-center text-muted-foreground')}>
            {labels?.empty ?? 'No images'}
          </p>
        )}

        {images.length > 1 && (
          <div data-slot="lightbox-thumbnails" className="flex gap-2 overflow-x-auto pb-1">
            {images.map((item, itemIndex) => {
              const active = itemIndex === current;
              return (
                <button
                  key={`${item.src}-${item.alt}`}
                  type="button"
                  data-slot="lightbox-thumbnail"
                  data-active={active || undefined}
                  aria-label={`View image ${itemIndex + 1}: ${item.alt}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => select(itemIndex)}
                  className={cn(
                    'relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-muted',
                    'transition-[border-color,opacity] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                    active
                      ? 'border-primary opacity-100 ring-1 ring-primary'
                      : 'border-border opacity-60 hover:opacity-100',
                  )}
                >
                  {/* biome-ignore lint/performance/noImgElement: registry consumers can use local blobs and arbitrary remote URLs. */}
                  <img src={item.src} alt="" className="size-full object-cover" />
                </button>
              );
            })}
          </div>
        )}

        <div data-slot="lightbox-controls" className="flex flex-wrap items-center gap-2">
          {images.length > 1 && (
            <>
              <Button
                size="sm"
                intent="neutral"
                variant="outline"
                disabled={current === 0}
                onClick={() => select(current - 1)}
              >
                <svg
                  aria-hidden="true"
                  className="rtl:rotate-180"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m10 4-4 4 4 4" />
                </svg>
                {labels?.previous ?? 'Previous'}
              </Button>
              <span aria-live="polite" className={cn(typeScale.bodySmall, 'px-1 text-muted-foreground tabular-nums')}>
                {current + 1} / {images.length}
              </span>
              <Button
                size="sm"
                intent="neutral"
                variant="outline"
                disabled={current === images.length - 1}
                onClick={() => select(current + 1)}
              >
                {labels?.next ?? 'Next'}
                <svg
                  aria-hidden="true"
                  className="rtl:rotate-180"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 4 4 4-4 4" />
                </svg>
              </Button>
            </>
          )}
          {image && (
            <Button
              size="sm"
              intent="neutral"
              variant="outline"
              aria-pressed={zoom}
              onClick={() => setZoom((prev) => !prev)}
            >
              {zoom ? (labels?.resetZoom ?? 'Fit') : (labels?.zoom ?? 'Zoom')}
            </Button>
          )}
          <DialogClose render={<Button size="sm" className="ms-auto" />}>{labels?.close ?? 'Close'}</DialogClose>
        </div>
      </div>
    </DialogPopup>
  );
}

export { Lightbox, type LightboxImage, LightboxPopup, type LightboxPopupProps, LightboxTrigger };

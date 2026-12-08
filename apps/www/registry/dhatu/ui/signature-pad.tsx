'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';
import SignatureCanvas from 'signature_pad';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';

type SignaturePadProps = {
  label: string;
  clearLabel?: string;
  undoLabel?: string;
  hint?: string;
  disabled?: boolean;
  invalid?: boolean;
  onValueChange?: (png: string | null) => void;
  className?: string;
};

function SignaturePad({
  label,
  clearLabel = 'Clear signature',
  undoLabel = 'Undo',
  hint = 'Sign above the line',
  disabled = false,
  invalid = false,
  onValueChange,
  className,
}: SignaturePadProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pad = useRef<SignatureCanvas | null>(null);
  const [hasStrokes, setHasStrokes] = useState(false);

  const emitStroke = useEffectEvent(() => {
    if (!pad.current) return;
    const empty = pad.current.isEmpty();
    setHasStrokes(!empty);
    onValueChange?.(empty ? null : pad.current.toDataURL());
  });

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const ink = new SignatureCanvas(node);
    pad.current = ink;
    let lastWidth = 0;

    function resize() {
      if (!node?.clientWidth) return;
      const width = node.clientWidth;
      const ratio = window.devicePixelRatio || 1;
      const scale = lastWidth ? width / lastWidth : 1;
      const groups = ink.toData().map((group) => ({
        ...group,
        penColor: getComputedStyle(node).color,
        points: group.points.map((p) => ({ ...p, x: p.x * scale, y: p.y * scale })),
      }));
      node.width = Math.round(width * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      node.getContext('2d')?.scale(ratio, ratio);
      ink.penColor = getComputedStyle(node).color;
      ink.fromData(groups);
      lastWidth = width;
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    const theme = new MutationObserver(resize);
    for (let ancestor: HTMLElement | null = node; ancestor; ancestor = ancestor.parentElement) {
      theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    }
    const ended = () => emitStroke();
    ink.addEventListener('endStroke', ended);
    return () => {
      observer.disconnect();
      theme.disconnect();
      ink.removeEventListener('endStroke', ended);
      ink.off();
      pad.current = null;
    };
  }, []);

  useEffect(() => {
    if (!pad.current) return;
    if (disabled) pad.current.off();
    else pad.current.on();
  }, [disabled]);

  function handleUndo() {
    const ink = pad.current;
    if (!ink) return;
    const data = ink.toData();
    if (data.length === 0) return;
    data.pop();
    ink.fromData(data);
    const empty = ink.isEmpty();
    setHasStrokes(!empty);
    onValueChange?.(empty ? null : ink.toDataURL());
  }

  function handleClear() {
    pad.current?.clear();
    setHasStrokes(false);
    onValueChange?.(null);
  }

  return (
    <div data-slot="signature-pad" className={cn('grid w-full gap-2', className)}>
      <div
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          'relative overflow-hidden rounded-md border border-input bg-background shadow-xs',
          'transition-[border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
          'data-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50',
        )}
      >
        <canvas
          ref={canvas}
          data-slot="signature-pad-canvas"
          aria-label={label}
          className={cn('block aspect-[3/1] w-full touch-none text-foreground', disabled && 'pointer-events-none')}
        >
          {label}
        </canvas>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-4 border-b border-dashed border-border"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={cn(typeScale.caption, 'text-muted-foreground')}>{hint}</span>
        <div className="flex items-center gap-2">
          <Button
            data-slot="signature-pad-undo"
            size="sm"
            variant="ghost"
            intent="neutral"
            type="button"
            disabled={disabled || !hasStrokes}
            onClick={handleUndo}
          >
            {undoLabel}
          </Button>
          <Button
            data-slot="signature-pad-clear"
            size="sm"
            variant="outline"
            intent="neutral"
            type="button"
            disabled={disabled || !hasStrokes}
            onClick={handleClear}
          >
            {clearLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { SignaturePad, type SignaturePadProps };

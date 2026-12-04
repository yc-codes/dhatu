'use client';
import { useEffect, useEffectEvent, useRef } from 'react';
import SignatureCanvas from 'signature_pad';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/dhatu/ui/button';

type SignaturePadProps = {
  label: string;
  clearLabel?: string;
  onValueChange?: (png: string | null) => void;
  className?: string;
};
function SignaturePad({ label, clearLabel = 'Clear signature', onValueChange, className }: SignaturePadProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pad = useRef<SignatureCanvas | null>(null);
  const emitStroke = useEffectEvent(() => {
    if (pad.current) onValueChange?.(pad.current.toDataURL());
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
    for (let ancestor: HTMLElement | null = node; ancestor; ancestor = ancestor.parentElement)
      theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-theme'] });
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
  return (
    <div data-slot="signature-pad" className={cn('grid w-full gap-2', className)}>
      <div className="overflow-hidden rounded-md border border-input bg-background">
        <canvas
          ref={canvas}
          data-slot="signature-pad-canvas"
          aria-label={label}
          className="block aspect-[3/1] w-full touch-none text-foreground"
        >
          {label}
        </canvas>
      </div>
      <Button
        data-slot="signature-pad-clear"
        className="justify-self-start"
        variant="outline"
        intent="neutral"
        type="button"
        onClick={() => {
          pad.current?.clear();
          onValueChange?.(null);
        }}
      >
        {clearLabel}
      </Button>
    </div>
  );
}

export { SignaturePad, type SignaturePadProps };

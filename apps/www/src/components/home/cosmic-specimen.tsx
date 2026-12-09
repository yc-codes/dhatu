'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { swatchVars } from '@/lib/presets';
import { Button } from '@/registry/dhatu/ui/button';
import { type Cosmos, createCosmos, type Scene } from './cosmic/engine';
import { deriveRoles, resolveColor } from './cosmic/palette';

/** Hero specimen rendered as a live WebGL2 point cloud, tinted by the selected palette. */
export function CosmicSpecimen({ theme, scene }: { theme: string; scene: Scene }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cosmos, setCosmos] = useState<Cosmos | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const created = createCosmos(element, scene);
    if (!created) return;
    created.resize();
    setCosmos(created);
    const resize = new ResizeObserver(() => created.resize());
    resize.observe(element);
    return () => {
      resize.disconnect();
      created.destroy();
      setCosmos(null);
    };
  }, [scene]);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(motion.matches);
    update();
    motion.addEventListener('change', update);
    const element = stage.current;
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    if (element) intersection.observe(element);
    const hidden = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', hidden);
    return () => {
      motion.removeEventListener('change', update);
      intersection.disconnect();
      document.removeEventListener('visibilitychange', hidden);
    };
  }, []);

  useEffect(() => {
    if (!cosmos) return;
    let first = true;
    function tint() {
      if (!cosmos || !stage.current) return;
      const rgb = resolveColor(
        getComputedStyle(stage.current)
          .getPropertyValue(swatchVars({ id: theme }).primary)
          .trim(),
      );
      if (!rgb) return;
      const dark = document.documentElement.classList.contains('dark');
      cosmos.setRoles(deriveRoles(rgb, dark), dark, !first);
      first = false;
    }
    tint();
    const observer = new MutationObserver(tint);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => observer.disconnect();
  }, [cosmos, theme]);

  useEffect(() => {
    cosmos?.setRunning(!paused && !reduced && visible);
  }, [cosmos, paused, reduced, visible]);

  useEffect(() => {
    if (!cosmos || reduced) return;
    function move(event: PointerEvent) {
      const rect = stage.current?.getBoundingClientRect();
      if (!rect || !cosmos) return;
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      cosmos.setPointer(
        clamp((event.clientX - rect.left - rect.width / 2) / window.innerWidth) * 2,
        clamp((event.clientY - rect.top - rect.height / 2) / window.innerHeight) * 2,
      );
    }
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [cosmos, reduced]);

  return (
    <div ref={stage} className="relative aspect-square w-full">
      {scene === 'hopf' && <Reticle />}
      <div aria-hidden="true" className="absolute inset-0">
        <canvas
          ref={canvas}
          data-scene={scene}
          className="absolute inset-0 size-full transition-opacity duration-(--dhatu-duration-enter) motion-reduce:transition-none"
          style={{ opacity: cosmos ? 1 : 0 }}
        />
      </div>
      {cosmos && !reduced && (
        <Button
          type="button"
          variant="ghost"
          intent="neutral"
          size="sm"
          className="absolute right-0 bottom-0 size-9 p-0"
          aria-label={paused ? 'Resume hero motion' : 'Pause hero motion'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      )}
    </div>
  );
}

/** Hairline instrument rings behind the Hopf specimen. */
function Reticle() {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg aria-hidden="true" viewBox="-100 -100 200 200" className="absolute inset-0 size-full text-primary">
      <g fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke">
        <circle r="92" opacity="0.18" />
        <ellipse rx="92" ry="26" opacity="0.12" transform="rotate(-14)" />
        <ellipse rx="30" ry="92" opacity="0.08" transform="rotate(-14)" />
        {ticks.map((i) => (
          <line
            key={i}
            x1="0"
            y1={i % 6 === 0 ? -88 : -90}
            x2="0"
            y2="-92"
            opacity={i % 6 === 0 ? 0.35 : 0.18}
            transform={`rotate(${i * 5})`}
          />
        ))}
      </g>
    </svg>
  );
}

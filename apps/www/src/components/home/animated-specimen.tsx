'use client';

import type { ModelViewerElement } from '@google/model-viewer';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { swatchVars } from '@/lib/presets';
import { Button } from '@/registry/dhatu/ui/button';

export function AnimatedSpecimen({ theme }: { theme: string }) {
  const mount = useRef<HTMLDivElement>(null);
  const [viewer, setViewer] = useState<ModelViewerElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const compact = matchMedia('(max-width: 639px)');
    const projection = new URLSearchParams(window.location.search).get('motion') === 'projection';
    let generation = 0;
    let element: ModelViewerElement | undefined;

    async function load() {
      const current = ++generation;
      element?.remove();
      setViewer(null);
      if (motion.matches || !host) return;
      try {
        await import('@google/model-viewer');
        if (current !== generation) return;
        element = document.createElement('model-viewer');
        const model = element;
        model.className = 'block size-full opacity-0';
        model.style.setProperty('--progress-bar-height', '0px');
        model.setAttribute('aria-hidden', 'true');
        model.setAttribute('interaction-prompt', 'none');
        model.setAttribute('camera-orbit', projection ? '38deg 54deg auto' : '38deg 64deg auto');
        model.setAttribute('field-of-view', '27deg');
        model.setAttribute('rotation-per-second', '2.4deg');
        model.autoRotateDelay = 0;
        model.addEventListener('load', () => {
          if (current === generation) setViewer(model);
        });
        model.addEventListener('error', () => {
          if (current === generation) {
            setViewer(null);
            model.remove();
          }
        });
        const variant = projection ? (compact.matches ? 'projection-mobile' : 'projection') : 'reveal';
        model.dataset.motion = projection ? 'projection' : 'reveal';
        model.src = `/hero/24-cell-${variant}.glb`;
        host.append(model);
      } catch {
        // The server-rendered specimen remains visible if the renderer cannot load.
      }
    }

    void load();
    motion.addEventListener('change', load);
    if (projection) compact.addEventListener('change', load);
    return () => {
      generation++;
      motion.removeEventListener('change', load);
      compact.removeEventListener('change', load);
      element?.remove();
    };
  }, []);

  useEffect(() => {
    if (!viewer) return;
    const enamel = viewer.model?.getMaterialByName('enamel');
    // Canvas resolves the active CSS token (including OKLCH) to an sRGB swatch.
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!enamel || !context) return;
    function tint() {
      if (!context || !viewer || !enamel) return;
      context.fillStyle = getComputedStyle(viewer)
        .getPropertyValue(swatchVars({ id: theme }).primary)
        .trim();
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
      enamel.pbrMetallicRoughness.setBaseColorFactor(`rgb(${r},${g},${b})`);
    }
    tint();
    const observer = new MutationObserver(tint);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => observer.disconnect();
  }, [viewer, theme]);

  useEffect(() => {
    const stage = mount.current;
    if (!viewer || !stage) return;
    viewer.autoRotate = !paused;
    if (paused) {
      viewer.pause();
      return;
    }
    let frame = 0;
    function scrub() {
      frame = 0;
      if (!viewer || !stage) return;
      // On small screens, let the sculpture enter the viewport before consuming its scroll range.
      const visibleTravel = Math.min(window.scrollY, window.innerHeight * 0.7 - stage.getBoundingClientRect().top);
      const progress = Math.max(0, Math.min(1, visibleTravel / (window.innerHeight * 0.35)));
      const blend = progress * progress * (3 - 2 * progress);
      const projection = viewer.dataset.motion === 'projection';
      viewer.style.transform = projection ? `scale(${1 - 0.12 * blend})` : '';
      viewer.style.opacity = String(projection ? 1 - 0.72 * blend : 1);
      viewer.appendAnimation('Ripple', { weight: 1 - blend });
      viewer.appendAnimation('Scroll', { weight: blend });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(scrub);
    }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [viewer, paused]);

  return (
    <div className="relative aspect-square w-3/4 max-w-96 sm:w-full">
      <div aria-hidden="true" className={viewer ? 'invisible' : undefined}>
        <div className="absolute inset-0 bg-primary mask-[url(/hero/24-cell-enamel.webp)] mask-size-[100%_100%]" />
        <div className="absolute inset-0 bg-[url(/hero/24-cell-surface.webp)] bg-size-[100%_100%]" />
      </div>
      <div ref={mount} aria-hidden="true" className="pointer-events-none absolute inset-0 text-primary" />
      {viewer && (
        <Button
          type="button"
          variant="ghost"
          intent="neutral"
          size="sm"
          className="absolute right-0 bottom-0 size-9 p-0"
          aria-label={paused ? 'Resume sculpture motion' : 'Pause sculpture motion'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      )}
    </div>
  );
}

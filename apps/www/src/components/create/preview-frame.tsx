'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { type Palette, type Preset, previewCss } from '@/lib/presets';
import { studioChange, studioPath } from '@/lib/studio';
import { previewFontStacks } from './fonts';
import { inspect, inspectionCss, type Selection } from './inspector';

type FrameSettings = { preset: Preset; mode?: 'light' | 'dark' };
type PreviewElement = HTMLIFrameElement & { settings?: FrameSettings };
const changed = 'dhatu-preview';
function subscribe(notify: () => void) {
  window.addEventListener(changed, notify);
  return () => window.removeEventListener(changed, notify);
}
// The parent owns the theme. Updating a same-origin frame in place keeps dialogs,
// form values and the current Studio route intact across edits.
export function useFrameSettings() {
  return useSyncExternalStore(
    subscribe,
    () => (window.frameElement as PreviewElement | null)?.settings,
    () => undefined,
  );
}
export function FrameStyle({ settings, palette }: { settings: FrameSettings; palette: Palette }) {
  const { preset, mode } = settings;
  const css = previewCss(preset, palette, previewFontStacks, true, mode);
  return <style>{`${css}${inspectionCss}#nd-nav,astro-dev-toolbar{display:none}`}</style>;
}

export function PreviewFrame({
  src,
  title,
  preset,
  mode,
  onInspect,
  onPath,
  onShortcut,
}: FrameSettings & {
  src: string;
  title: string;
  onInspect?: (selection: Selection) => void;
  onPath?: (path: string) => void;
  onShortcut: (event: KeyboardEvent) => void;
}) {
  const frame = useRef<PreviewElement>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    element.settings = { preset, mode };
    element.contentWindow?.dispatchEvent(new Event(changed));
  }, [preset, mode]);
  useEffect(() => {
    if (!doc) return;
    function syncPath() {
      if (doc?.location.pathname.startsWith('/workspace'))
        onPath?.(studioPath(doc.location.pathname + doc.location.search));
    }
    syncPath();
    doc.addEventListener('astro:page-load', syncPath);
    doc.defaultView?.addEventListener(studioChange, syncPath);
    doc.addEventListener('keydown', onShortcut);
    const stop = onInspect ? inspect(doc.documentElement, onInspect) : undefined;
    return () => {
      doc.removeEventListener('astro:page-load', syncPath);
      doc.defaultView?.removeEventListener(studioChange, syncPath);
      doc.removeEventListener('keydown', onShortcut);
      stop?.();
    };
  }, [doc, onInspect, onPath, onShortcut]);
  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      onLoad={(event) => setDoc(event.currentTarget.contentDocument)}
      className="block min-h-0 w-full flex-1 bg-background"
    />
  );
}

'use client';

import {
  Braces,
  Check,
  Columns2,
  Maximize as Expand,
  Link2,
  Minimize,
  Monitor,
  MousePointer2,
  Redo2,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Undo2,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { PreviewTheme, useSitePalette } from '@/components/site-palette';
import {
  DEFAULT_PRESET,
  DENSITY_OPTIONS,
  FONT_OPTIONS,
  findPalette,
  isDefaultPreset,
  PRESET_KEYS,
  type Preset,
  parsePreset,
  presetHref,
  previewCss,
  RADIUS_OPTIONS,
  SCALE_OPTIONS,
  SHADOW_OPTIONS,
  WEIGHT_OPTIONS,
} from '@/lib/presets';
import { studioChange, studioPath } from '@/lib/studio';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
} from '@/registry/dhatu/ui/select';
import './editor.css';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { Controls } from './controls';
import { ExportTheme } from './export-theme';
import { previewFontStacks } from './fonts';
import { Inspector, inspect, inspectionCss, type Selection } from './inspector';
import { Library } from './library';
import { FrameStyle, PreviewFrame, useFrameSettings } from './preview-frame';
import { Surface, views } from './surfaces';

function subscribe(notify: () => void) {
  window.addEventListener('popstate', notify);
  window.addEventListener(studioChange, notify);
  document.addEventListener('astro:page-load', notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener(studioChange, notify);
    document.removeEventListener('astro:page-load', notify);
  };
}
const surfaces = ['Studio', ...views];
const devices = [
  ['Desktop', Monitor],
  ['Tablet', Tablet],
  ['Mobile', Smartphone],
] as const;
const widths = { Desktop: '100%', Tablet: '768px', Mobile: '390px' };
const ghost = { size: 'sm', variant: 'ghost', intent: 'neutral' } as const;
const icon = 'size-8 shrink-0 p-0';
function ToolbarChoice({
  label,
  value,
  options,
  change,
  compare = false,
}: {
  label: string;
  value: string;
  options: readonly string[];
  change: (value: string) => void;
  compare?: boolean;
}) {
  return (
    <Select value={value} onValueChange={(next) => next && change(next)}>
      <SelectTrigger
        size="sm"
        aria-label={label}
        title={compare && value === 'Off' ? label : value}
        className={cn(
          'border-transparent shadow-none hover:bg-muted',
          compare ? 'compare-trigger' : 'surface-trigger',
          compare && value !== 'Off' && 'bg-muted',
        )}
      >
        {compare && <Columns2 className="size-4 shrink-0" />}
        <span className={cn('truncate', compare && 'compare-label')}>{value === 'Off' ? label : value}</span>
        <SelectIcon className={compare ? 'compare-label' : undefined} />
      </SelectTrigger>
      <SelectPopup>
        <SelectList>
          {options.map((item) => (
            <SelectItem key={item} value={item}>
              <SelectItemText>{item}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectList>
      </SelectPopup>
    </Select>
  );
}

function pick<T extends { id: string }>(options: readonly T[], value: string) {
  const choices = options.filter((option) => option.id !== value);
  return (choices[Math.floor(Math.random() * choices.length)] ?? options[0]).id as T['id'];
}

export function PresetBuilder({ children }: { children?: ReactNode }) {
  const { palettes, preset: site } = useSitePalette();
  const frame = useFrameSettings();
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => null,
  );
  const params = new URLSearchParams(search ?? '');
  const initial = PRESET_KEYS.some((key) => params.has(key)) ? parsePreset(params, palettes) : site;
  const view = views.find((v) => v === params.get('view'));
  const size = devices.find(([name]) => name === params.get('device'))?.[0] ?? 'Desktop';
  const pane = params.get('pane');
  if (frame || (!children && (pane === 'light' || pane === 'dark' || pane === 'live'))) {
    const settings = frame ?? { preset: initial, mode: pane === 'dark' || pane === 'light' ? pane : undefined };
    const palette = findPalette(palettes, settings.preset.theme);
    return (
      <>
        <FrameStyle settings={settings} palette={palette} />
        <PreviewTheme.Provider value={{ palette, preset: settings.preset }}>
          {children ?? <Surface palette={palette} view={view ?? 'Overview'} />}
        </PreviewTheme.Provider>
      </>
    );
  }
  const path = children && search !== null ? window.location.pathname + search : (params.get('studio') ?? '');
  const src = studioPath(path);
  return (
    <Editor
      key={children ? 'workspace' : search === null ? 'loading' : 'builder'}
      initialSurface={view ?? 'Studio'}
      initialDevice={size}
      initial={initial}
      ready={search !== null}
      src={src}
    >
      {children}
    </Editor>
  );
}

function Editor({
  initialSurface,
  initialDevice,
  initial,
  ready,
  src,
  children,
}: {
  initialSurface: string;
  initialDevice: keyof typeof widths;
  initial: Preset;
  ready: boolean;
  src: string;
  children?: ReactNode;
}) {
  const { palettes } = useSitePalette();
  const studio = !!children;
  const [edits, setEdits] = useState<Preset[]>([]);
  const [index, setIndex] = useState(0);
  const preset = edits[index] ?? initial;
  const before = edits[0] ?? initial;
  const palette = findPalette(palettes, preset.theme);
  const [locks, setLocks] = useState<(keyof Preset)[]>([]);
  const [open, setOpen] = useState(!studio);
  const [mobile, setMobile] = useState(false);
  const [full, setFull] = useState(false);
  const [inspecting, setInspecting] = useState(false);
  const [selection, setSelection] = useState<Selection>();
  const [surface, setSurface] = useState(initialSurface);
  const [device, setDevice] = useState(initialDevice);
  const [compare, setCompare] = useState('Off');
  const [status, setStatus] = useState('');
  // Keep the live iframe's src stable as navigation updates the link we share.
  const [startPath, setStartPath] = useState(src);
  const [path, setPath] = useState(src);
  const canvas = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const workspace = studio ? src : path;
  function link(next: Preset) {
    const query = new URLSearchParams(presetHref(next).split('?')[1]);
    if (workspace !== '/workspace') query.set('studio', workspace);
    if (surface !== 'Studio') query.set('view', surface);
    if (device !== 'Desktop') query.set('device', device);
    return `/create?${query}`;
  }
  const href = link(preset);
  function write(next: Preset) {
    if (!studio) window.history.replaceState(window.history.state, '', link(next));
    setStatus('');
  }
  function update(values: Partial<Preset>) {
    const next = { ...preset, ...values };
    if (PRESET_KEYS.every((key) => next[key] === preset[key])) return;
    setEdits([...(edits.length ? edits.slice(0, index + 1) : [preset]), next]);
    setIndex(index + 1);
    write(next);
  }
  function move(offset: number) {
    const next = edits[index + offset];
    if (next) {
      setIndex(index + offset);
      write(next);
    }
  }
  function shuffle() {
    const choice: Preset = {
      theme: pick(palettes, preset.theme),
      font: pick(FONT_OPTIONS, preset.font),
      radius: pick(RADIUS_OPTIONS, preset.radius),
      density: pick(DENSITY_OPTIONS, preset.density),
      weight: pick(WEIGHT_OPTIONS, preset.weight),
      shadow: pick(SHADOW_OPTIONS, preset.shadow),
      scale: pick(SCALE_OPTIONS, preset.scale),
    };
    for (const key of locks) Object.assign(choice, { [key]: preset[key] });
    update(choice);
  }
  function shortcut(event: KeyboardEvent) {
    if (
      event.defaultPrevented ||
      (event.target as Element)?.closest?.('input,textarea,select,[contenteditable=true],[role=dialog]')
    )
      return;
    if (event.key === 'Escape') {
      setInspecting(false);
      setFull(false);
      return;
    }
    if (!sidebar.current?.offsetWidth || !(event.metaKey || event.ctrlKey)) return;
    const key = event.key.toLowerCase();
    if (key === 'z') move(event.shiftKey ? 1 : -1);
    else if (event.shiftKey && key === 's') shuffle();
    else if (event.shiftKey && key === 'i') setInspecting(!inspecting);
    else return;
    event.preventDefault();
  }
  useEffect(() => {
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  });
  function select(part: Selection) {
    setSelection(part);
    setOpen(true);
    setMobile(true);
    setInspecting(false);
    if (panel.current) panel.current.scrollTop = 0;
  }
  useEffect(() => {
    if (studio && inspecting && canvas.current) return inspect(canvas.current, select);
  });
  async function share() {
    const link = new URL(href, window.location.href).href;
    try {
      await navigator.clipboard.writeText(link);
      setStatus('Copied');
    } catch {
      setStatus(link);
    }
  }
  const sampleCss = (mode: 'light' | 'dark') =>
    palettes
      .flatMap((p) =>
        ['primary', 'muted', 'primary-foreground'].map((k) => `--sample-${p.id}-${k}:${p[mode][k] ?? p.light[k]};`),
      )
      .join('');
  const split = compare !== 'Off';
  const frameSrc = surface === 'Studio' ? startPath : `/create?pane=live&view=${surface}`;
  const preview = (first: boolean) => {
    const mode = compare === 'Light / dark' ? (first ? 'light' : 'dark') : undefined;
    const label = mode ?? (first ? 'Before' : 'After');
    return (
      <div
        key={first ? 'baseline' : 'current'}
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[0.625rem] border border-border bg-background shadow-xs"
      >
        {split && (
          <div className={cn(typography.caption, 'border-b border-border px-3 py-1.5 capitalize')}>{label}</div>
        )}
        {ready && (
          <PreviewFrame
            preset={first && compare === 'Before / after' ? before : preset}
            mode={mode}
            src={first && surface === 'Studio' ? workspace : frameSrc}
            title={`${split ? `${label} ` : ''}${surface} preview`}
            onPath={!first && surface === 'Studio' ? setPath : undefined}
            onInspect={inspecting ? select : undefined}
            onShortcut={shortcut}
          />
        )}
      </div>
    );
  };
  const controls = (
    <aside
      ref={sidebar}
      className="theme-panel bg-background"
      aria-label="Theme controls"
      data-open={open}
      data-mobile={mobile}
    >
      <div className="flex items-center gap-1 border-b border-border px-3 py-2">
        <Button
          {...ghost}
          className={icon}
          title="Undo (⌘/Ctrl Z)"
          aria-label="Undo"
          disabled={!index}
          onClick={() => move(-1)}
        >
          <Undo2 />
        </Button>
        <Button
          {...ghost}
          className={icon}
          title="Redo (⌘/Ctrl Shift Z)"
          aria-label="Redo"
          disabled={!edits[index + 1]}
          onClick={() => move(1)}
        >
          <Redo2 />
        </Button>
        <Button
          {...ghost}
          className={icon}
          title="Reset theme"
          aria-label="Reset theme"
          disabled={isDefaultPreset(preset)}
          onClick={() => update(DEFAULT_PRESET)}
        >
          <RotateCcw />
        </Button>
        <Button
          {...ghost}
          variant="outline"
          className="ms-auto"
          title="Shuffle unlocked options (⌘/Ctrl Shift S)"
          disabled={locks.length === PRESET_KEYS.length}
          onClick={shuffle}
        >
          <Shuffle />
          Shuffle
        </Button>
        <Button
          {...ghost}
          className={icon}
          aria-label="Close controls"
          onClick={() => {
            setMobile(false);
            setOpen(false);
          }}
        >
          <X />
        </Button>
      </div>
      <div ref={panel} className="min-h-0 overflow-y-auto overscroll-contain">
        {selection && (
          <Inspector
            key={selection.slot}
            selection={selection}
            palette={palette}
            close={() => setSelection(undefined)}
          />
        )}
        <Library preset={preset} palettes={palettes} update={update} />
        <Controls
          preset={preset}
          palettes={palettes}
          update={update}
          fontStacks={previewFontStacks}
          locks={locks}
          toggleLock={(key) => setLocks(locks.includes(key) ? locks.filter((k) => k !== key) : [...locks, key])}
        />
        {studio && (
          <a href={href} className={cn(typography.label, 'block px-4 pb-5 text-primary underline')}>
            Compare in Theme builder
          </a>
        )}
      </div>
    </aside>
  );
  return (
    <div
      className={cn(
        'theme-editor flex flex-col bg-background text-foreground',
        full ? 'fixed inset-0 z-50 h-dvh' : 'h-[calc(100dvh-var(--spacing)*14)]',
      )}
    >
      <style>
        {previewCss(studio ? preset : DEFAULT_PRESET, palette, previewFontStacks, studio) +
          inspectionCss +
          `:root{${sampleCss('light')}}.dark{${sampleCss('dark')}}`}
      </style>
      <div className="theme-toolbar">
        {!studio && (
          <>
            <h1 className="sr-only">Theme builder</h1>
            <ToolbarChoice
              label="Preview surface"
              value={surface}
              options={surfaces}
              change={(next) => {
                setStartPath(workspace);
                setSurface(next);
                setStatus('');
              }}
            />
            <ToolbarChoice
              label="Compare"
              value={compare}
              options={['Off', 'Before / after', 'Light / dark']}
              change={setCompare}
              compare
            />
            <ToggleGroup
              size="sm"
              variant="ghost"
              aria-label="Viewport"
              className="editor-devices"
              value={[device]}
              onValueChange={(values) => values[0] && setDevice(values[0])}
            >
              {devices.map(([name, Icon]) => (
                <ToggleItem key={name} value={name} aria-label={name} title={name}>
                  <Icon />
                </ToggleItem>
              ))}
            </ToggleGroup>
          </>
        )}
        {studio && (
          <>
            <span className={cn(typography.label, 'ms-2')}>Studio</span>
            <div className="editor-devices gap-1">
              {devices.map(([name, Icon]) => (
                <Button
                  {...ghost}
                  className={icon}
                  key={name}
                  nativeButton={false}
                  aria-label={`Preview ${name} in Theme builder`}
                  title={`Preview ${name} in Theme builder`}
                  render={<a href={name === 'Desktop' ? href : `${href}&device=${name}`} />}
                >
                  <Icon />
                </Button>
              ))}
            </div>
          </>
        )}
        <div className="editor-actions">
          <Button
            {...ghost}
            aria-pressed={inspecting}
            variant={inspecting ? 'solid' : 'ghost'}
            aria-label="Inspect"
            title="Inspect a component"
            onClick={() => setInspecting(!inspecting)}
          >
            <MousePointer2 />
            <span>Inspect</span>
          </Button>
          <Button
            {...ghost}
            aria-label="Customize"
            title="Customize"
            variant="outline"
            onClick={() => {
              if (
                sidebar.current &&
                getComputedStyle(sidebar.current).getPropertyValue('--panel-position').trim() === 'bottom'
              )
                setMobile(!mobile);
              else setOpen(!open);
            }}
          >
            <SlidersHorizontal />
            <span>Customize</span>
          </Button>
          <Button {...ghost} aria-label="Share link" title="Share link" onClick={share}>
            {status === 'Copied' ? <Check /> : <Link2 />}
          </Button>
          <Dialog>
            <DialogTrigger render={<Button size="sm" aria-label="Export theme" />}>
              <Braces />
              <span>{studio ? 'Export theme' : 'Export'}</span>
            </DialogTrigger>
            <DialogPopup size="xl">
              <DialogHeader className="flex-row items-center justify-between">
                <DialogTitle>Use this theme</DialogTitle>
                <DialogClose aria-label="Close export" render={<Button {...ghost} />}>
                  <X />
                </DialogClose>
              </DialogHeader>
              <DialogBody>
                <ExportTheme preset={preset} palette={palette} />
              </DialogBody>
            </DialogPopup>
          </Dialog>
          <Button
            {...ghost}
            aria-label={full ? 'Exit fullscreen' : 'Fullscreen'}
            title={full ? 'Exit fullscreen' : 'Fullscreen'}
            className={icon}
            onClick={() => setFull(!full)}
          >
            {full ? <Minimize /> : <Expand />}
          </Button>
        </div>
      </div>
      {status && (
        <span role="status" className={status === 'Copied' ? 'sr-only' : 'break-all px-4'}>
          {status}
        </span>
      )}
      {inspecting && (
        <div role="status" className={cn(typography.caption, 'bg-accent px-4 py-2 text-center text-accent-foreground')}>
          Select a component to inspect its tokens and source. Press Esc to cancel.
        </div>
      )}
      <div className="theme-editor-body">
        <div ref={canvas} className={cn('min-h-0 min-w-0 flex-1 overflow-auto', !studio && 'bg-muted/60 p-2 sm:p-3')}>
          <PreviewTheme.Provider value={{ palette, preset }}>
            {children ?? (
              <div
                className={cn('mx-auto flex h-full flex-col gap-3', device !== 'Mobile' && 'md:flex-row')}
                style={{ maxWidth: split && device === 'Tablet' ? '1536px' : widths[device] }}
              >
                {split && preview(true)}
                {preview(false)}
              </div>
            )}
          </PreviewTheme.Provider>
        </div>
        {controls}
      </div>
    </div>
  );
}

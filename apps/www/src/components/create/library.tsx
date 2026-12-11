'use client';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_PRESET,
  describePreset,
  deserializePreset,
  findPalette,
  type Palette,
  type Preset,
  serializePreset,
} from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { previewFontStacks } from './fonts';

const collections: Record<string, Preset> = {
  Studio: DEFAULT_PRESET,
  Ledger: { ...DEFAULT_PRESET, theme: 'graphite', radius: '0', font: 'ibm-plex-sans', density: 'compact' },
  Folio: { ...DEFAULT_PRESET, theme: 'rose', radius: '0.5', font: 'source-serif-4', density: 'comfortable' },
  Orbit: { ...DEFAULT_PRESET, theme: 'indigo', radius: 'full', font: 'geist', weight: 'strong' },
};
const key = 'dhatu-favourites';

export function Library({
  preset,
  palettes,
  update,
}: {
  preset: Preset;
  palettes: Palette[];
  update: (preset: Preset) => void;
}) {
  const [saved, setSaved] = useState<string[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(list)) setSaved(list.filter((item) => typeof item === 'string'));
    } catch {
      setError(true);
    }
  }, []);
  const value = serializePreset(preset);
  const liked = saved.includes(value);
  function toggle() {
    const list = liked ? saved.filter((item) => item !== value) : [value, ...saved];
    setSaved(list);
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      setError(true);
    }
  }
  return (
    <div className="grid gap-2 border-b border-border px-4 py-3">
      <div className="flex items-center justify-between">
        <h3 className={typography.label}>Presets</h3>
        <Button size="sm" variant="ghost" intent="neutral" aria-pressed={liked} onClick={toggle}>
          <Heart fill={liked ? 'currentColor' : 'none'} />
          {liked ? 'Saved' : 'Save'}
        </Button>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {Object.entries(collections).map(([title, choice]) => (
          <button
            type="button"
            key={title}
            aria-pressed={serializePreset(choice) === value}
            className={cn(
              typography.caption,
              'grid gap-1 rounded-md border border-transparent p-0.5 text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:border-foreground aria-pressed:text-foreground',
            )}
            onClick={() => update(choice)}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: previewFontStacks[choice.font],
                color: `var(--sample-${choice.theme}-primary)`,
                background: `var(--sample-${choice.theme}-muted)`,
              }}
              className={cn(typography.sectionTitle, 'rounded-sm py-1')}
            >
              Aa
            </span>
            {title}
          </button>
        ))}
      </div>
      {error && (
        <p role="status" className={typography.caption}>
          Favourites are only available for this session.
        </p>
      )}
      {saved.length > 0 && (
        <details>
          <summary className={cn(typography.caption, 'cursor-pointer py-1')}>Favourites ({saved.length})</summary>
          {saved.map((entry) => {
            const choice = deserializePreset(entry, palettes);
            return (
              <Button
                key={entry}
                size="sm"
                variant="ghost"
                className={cn(typography.caption, 'h-auto w-full justify-start whitespace-normal text-start')}
                onClick={() => update(choice)}
              >
                {describePreset(choice, findPalette(palettes, choice.theme))}
              </Button>
            );
          })}
        </details>
      )}
    </div>
  );
}

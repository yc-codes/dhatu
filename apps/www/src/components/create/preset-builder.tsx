'use client';

import { ArrowUpRight, Check, Copy, Info, RotateCcw, Sparkles } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { formatInstallCommand, InstallCommand, usePackageManager } from '@/components/install-command';
import {
  CORNER_OPTIONS,
  DEFAULT_PRESET,
  DENSITY_OPTIONS,
  describePreset,
  FONT_OPTIONS,
  type FontId,
  type FontStacks,
  findPalette,
  isDefaultPreset,
  type Palette,
  type Preset,
  parsePreset,
  presetCss,
  presetHref,
  presetOverridesCss,
  previewCss,
  RADIUS_OPTIONS,
  swatchCss,
  swatchVars,
} from '@/lib/presets';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/dhatu/ui/avatar';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/dhatu/ui/card';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Metric, MetricDelta, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';
import { PasswordInput } from '@/registry/dhatu/ui/password-input';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/registry/dhatu/ui/slider';
import { Switch } from '@/registry/dhatu/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

export function PresetBuilder({
  palettes,
  initial,
  fontStacks,
}: {
  palettes: Palette[];
  initial: Preset;
  fontStacks: FontStacks;
}) {
  const params = useSearchParams();
  const preset = params ? parsePreset(new URLSearchParams(params), palettes) : initial;
  const palette = findPalette(palettes, preset.theme);
  const css = presetCss(preset, palette);
  const overrides = presetOverridesCss(preset, palette);
  const manager = usePackageManager();
  const installCommand = `shadcn@latest add @dhatu/${palette.name}`;
  const installCmd = formatInstallCommand(manager, installCommand);
  const [status, setStatus] = useState('');
  const [sliderValue, setSliderValue] = useState(68);
  const [saving, setSaving] = useState(false);

  function updatePreset(next: Partial<Preset>) {
    window.history.replaceState(null, '', presetHref({ ...preset, ...next }));
    setStatus('');
  }

  async function copy(value: string, success: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(success);
    } catch {
      setStatus('Copy manually from the code below or the address bar.');
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10 text-foreground">
      <style>{previewCss(preset, palette, fontStacks)}</style>
      <style>{swatchCss(palettes)}</style>

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="grid gap-1.5">
          <Badge variant="soft" intent="primary">
            <Sparkles />
            Live theme builder
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Create a theme</h1>
          <p className="text-sm text-muted-foreground">
            Active preset: <span className="font-medium text-foreground">{describePreset(preset, palette)}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!isDefaultPreset(preset) && (
            <Button size="sm" variant="ghost" intent="neutral" onClick={() => updatePreset(DEFAULT_PRESET)}>
              <RotateCcw />
              Reset
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            intent="neutral"
            onClick={() => copy(window.location.href, 'Preset link copied.')}
          >
            <Copy />
            Copy link
          </Button>
          <Button size="sm" onClick={() => copy(css, 'Full CSS copied.')}>
            <Copy />
            Copy CSS
          </Button>
        </div>
      </div>

      {status && (
        <div
          role="status"
          className="mb-6 flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm"
        >
          <Check className="size-4 text-success" />
          <span>{status}</span>
        </div>
      )}

      <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(340px,0.95fr)_minmax(0,2fr)]">
        {/* Controls panel */}
        <Card className="min-w-0 lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>Tokens</CardTitle>
            <CardDescription>Changes apply immediately across every component and portal.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            {/* Palette */}
            <div className="grid gap-2">
              <span className="text-sm font-medium">Palette</span>
              <div className="grid grid-cols-2 gap-2">
                {palettes.map((item) => {
                  const vars = swatchVars(item);
                  const active = preset.theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updatePreset({ theme: item.id })}
                      className={cn(
                        'flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-2 text-start text-sm font-medium',
                        'transition-[border-color,background-color] duration-150 ease-out motion-reduce:transition-none',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        active
                          ? 'border-primary bg-primary/8 text-foreground'
                          : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      <span className="flex shrink-0 items-center gap-1">
                        <span
                          aria-hidden="true"
                          className="size-3.5 rounded-full border border-background"
                          style={{ backgroundColor: `var(${vars.primary})` }}
                        />
                        <span
                          aria-hidden="true"
                          className="size-3.5 rounded-full border border-background"
                          style={{ backgroundColor: `var(${vars.neutral})` }}
                        />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-2">
              <span id="corner-style-label" className="text-sm font-medium">
                Corner style
              </span>
              <RadioGroup<Preset['corners']>
                orientation="horizontal"
                aria-labelledby="corner-style-label"
                value={preset.corners}
                onValueChange={(corners) => updatePreset({ corners })}
              >
                {CORNER_OPTIONS.map(({ id, label }) => (
                  <label
                    key={id}
                    htmlFor={`corner-style-${id}`}
                    className="flex min-h-control-sm cursor-pointer items-center gap-2 text-sm"
                  >
                    <Radio id={`corner-style-${id}`} value={id} size="sm" />
                    {label}
                  </label>
                ))}
              </RadioGroup>
            </div>

            {/* Corner radius */}
            <div className="grid gap-2">
              <span className="text-sm font-medium">Corner radius (rem)</span>
              <div className="grid grid-cols-5 gap-1 rounded-lg bg-muted p-1">
                {RADIUS_OPTIONS.map((option) => {
                  const active = preset.radius === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updatePreset({ radius: option.id })}
                      className={cn(
                        'h-8 cursor-pointer rounded-md px-1 text-xs font-medium tabular-nums',
                        'transition-[border-color,background-color,color] duration-150 ease-out motion-reduce:transition-none',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-background hover:text-foreground',
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typeface */}
            <div className="grid gap-2">
              <span className="text-sm font-medium">Typeface</span>
              <Select
                value={preset.font}
                onValueChange={(value) => {
                  if (value) updatePreset({ font: value as FontId });
                }}
              >
                <SelectTrigger aria-label="Typeface" className="w-full">
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPopup>
                  <SelectList>
                    {FONT_OPTIONS.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        <SelectItemText>{option.label}</SelectItemText>
                        <SelectItemIndicator />
                      </SelectItem>
                    ))}
                  </SelectList>
                </SelectPopup>
              </Select>
            </div>

            {/* Density */}
            <div className="grid gap-2">
              <span className="text-sm font-medium">Density</span>
              <div className="grid grid-cols-[1fr_1fr_auto] gap-1 rounded-lg bg-muted p-1">
                {DENSITY_OPTIONS.map((option) => {
                  const active = preset.density === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updatePreset({ density: option.id })}
                      className={cn(
                        'h-8 cursor-pointer rounded-md px-2 text-xs font-medium',
                        'transition-[border-color,background-color,color] duration-150 ease-out motion-reduce:transition-none',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-background hover:text-foreground',
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
          <CardFooter className="grid min-w-0 grid-cols-1 gap-2">
            <p className="text-xs font-medium text-muted-foreground">Install palette</p>
            <InstallCommand command={installCommand} />
          </CardFooter>
        </Card>

        {/* Live Preview + Export */}
        <div className="grid min-w-0 grid-cols-1 gap-6">
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <Metric>
              <MetricLabel>Weekly signups</MetricLabel>
              <MetricValue>2,418</MetricValue>
              <MetricDelta intent="success">+14.2% from last week</MetricDelta>
            </Metric>
            <Metric>
              <MetricLabel>Pending reviews</MetricLabel>
              <MetricValue>19</MetricValue>
              <MetricDelta intent="destructive">3 overdue today</MetricDelta>
            </Metric>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
            <Card className="flex min-w-0 flex-col">
              <CardHeader>
                <CardTitle>Workspace settings</CardTitle>
                <CardDescription>Configure defaults for new projects.</CardDescription>
                <CardAction>
                  <Badge variant="soft" intent="primary">
                    Active
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Field>
                  <FieldLabel>Project name</FieldLabel>
                  <Input defaultValue="North Clinic Portal" />
                </Field>
                <Field>
                  <FieldLabel>Deploy key</FieldLabel>
                  <PasswordInput defaultValue="dhatu_live_9821a" aria-label="Deploy key" />
                  <FieldDescription>Used by CI pipelines to publish previews.</FieldDescription>
                </Field>
                <label className="flex items-center justify-between gap-4 text-sm">
                  <span>Weekly digest emails</span>
                  <Switch defaultChecked />
                </label>
                <label className="flex items-center gap-2.5 text-sm">
                  <Checkbox defaultChecked />
                  <span>Require two-factor auth for admins</span>
                </label>
              </CardContent>
              <CardFooter className="mt-auto justify-between">
                <Dialog>
                  <DialogTrigger render={<Button variant="outline" intent="neutral" size="sm" />}>
                    Preview dialog
                  </DialogTrigger>
                  <DialogPopup>
                    <DialogHeader>
                      <DialogTitle>Publish preset</DialogTitle>
                      <DialogDescription>
                        Portaled overlays inherit your active palette, radius, density, and font stack automatically.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
                      <DialogClose render={<Button />}>Confirm</DialogClose>
                    </DialogFooter>
                  </DialogPopup>
                </Dialog>
                <Button
                  size="sm"
                  loading={saving}
                  onClick={() => {
                    setSaving(true);
                    window.setTimeout(() => setSaving(false), 900);
                  }}
                >
                  Save changes
                </Button>
              </CardFooter>
            </Card>

            <div className="flex h-full min-w-0 flex-col gap-4">
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle>Team & quota</CardTitle>
                  <CardDescription>Live states across badges, sliders, and progress.</CardDescription>
                  <CardAction>
                    <AvatarGroup>
                      <Avatar size="sm">
                        <AvatarFallback>YA</AvatarFallback>
                      </Avatar>
                      <Avatar size="sm">
                        <AvatarFallback>MI</AvatarFallback>
                      </Avatar>
                      <Avatar size="sm">
                        <AvatarFallback>+4</AvatarFallback>
                      </Avatar>
                    </AvatarGroup>
                  </CardAction>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="soft" intent="primary">
                      Primary
                    </Badge>
                    <Badge variant="soft" intent="success">
                      Healthy
                    </Badge>
                    <Badge variant="soft" intent="warning">
                      Degraded
                    </Badge>
                    <Badge variant="soft" intent="destructive">
                      Blocked
                    </Badge>
                  </div>
                  <Progress value={72}>
                    <ProgressLabel>Storage quota</ProgressLabel>
                    <ProgressValue />
                    <ProgressTrack>
                      <ProgressIndicator />
                    </ProgressTrack>
                  </Progress>
                  <Slider value={sliderValue} onValueChange={(v) => setSliderValue(Array.isArray(v) ? v[0] : v)}>
                    <SliderLabel>Rate limit</SliderLabel>
                    <SliderValue className="min-w-[3ch] text-end" />
                    <SliderControl>
                      <SliderTrack>
                        <SliderIndicator />
                        <SliderThumb />
                      </SliderTrack>
                    </SliderControl>
                  </Slider>
                </CardContent>
              </Card>

              <Alert variant="soft" intent="primary" className="mt-auto">
                <Info />
                <AlertTitle>Accessible contrast guaranteed</AlertTitle>
                <AlertDescription>
                  Every palette pair in Dhatu meets WCAG AA (4.5:1) in both light and dark modes.
                </AlertDescription>
              </Alert>
            </div>
          </div>

          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>Recent releases</CardTitle>
              <CardDescription>Tabular data, tabs, and theme CSS export.</CardDescription>
              <CardAction>
                <Button size="sm" variant="ghost" intent="neutral">
                  View all
                  <ArrowUpRight />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="grid min-w-0 grid-cols-1 gap-4">
              <TableContainer aria-label="Recent releases">
                <Table variant="lines" size="sm">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Release</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-end">Bundle</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">v0.4.2</TableCell>
                      <TableCell>
                        <Badge variant="soft" intent="success">
                          Published
                        </Badge>
                      </TableCell>
                      <TableCell className="text-end tabular-nums">14.2 kB</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">v0.4.1</TableCell>
                      <TableCell>
                        <Badge variant="soft" intent="neutral">
                          Archived
                        </Badge>
                      </TableCell>
                      <TableCell className="text-end tabular-nums">13.9 kB</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>

              <Tabs defaultValue="overrides">
                <TabsList variant="pill">
                  <TabsTab value="overrides">Overrides</TabsTab>
                  <TabsTab value="full">Full CSS</TabsTab>
                </TabsList>
                <TabsPanel value="overrides">
                  <pre className="max-h-72 overflow-auto rounded-md border border-border bg-muted p-4 font-mono text-xs">
                    {overrides
                      ? `${installCmd}\n\n${overrides}`
                      : `${installCmd}\n\n/* Using ${palette.label} defaults — no overrides needed. */`}
                  </pre>
                </TabsPanel>
                <TabsPanel value="full">
                  <pre className="max-h-72 overflow-auto rounded-md border border-border bg-muted p-4 font-mono text-xs">
                    {css}
                  </pre>
                </TabsPanel>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

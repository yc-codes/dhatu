'use client';

import { ArrowRight, Bell, Check, Copy, Layers, Palette as PaletteIcon, ShieldCheck, Terminal } from 'lucide-react';
import Link from 'next/link';
import { useId, useState } from 'react';
import { DEFAULT_PRESET, findPalette, type Palette, previewCss, swatchCss, swatchVars } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/dhatu/ui/avatar';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import { ColorPicker } from '@/registry/dhatu/ui/color-picker';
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
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Metric, MetricDelta, MetricLabel, MetricValue } from '@/registry/dhatu/ui/metric';
import { PasswordInput } from '@/registry/dhatu/ui/password-input';
import { Popover, PopoverDescription, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/dhatu/ui/popover';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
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
import { Stepper, StepperDescription, StepperItem, StepperTitle } from '@/registry/dhatu/ui/stepper';
import { Switch } from '@/registry/dhatu/ui/switch';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { ToastProvider, ToastViewport, useToastManager } from '@/registry/dhatu/ui/toast';
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';
import { VerificationCode, VerificationCodeInput } from '@/registry/dhatu/ui/verification-code';

function ToastTriggerButton() {
  const manager = useToastManager();
  return (
    <Button
      size="sm"
      variant="soft"
      intent="primary"
      onClick={() =>
        manager.add({
          title: 'Deployment queued',
          description: 'Preview build #418 is running now.',
          type: 'success',
        })
      }
    >
      <Bell />
      Trigger toast
    </Button>
  );
}

const INSTALL_CMD = 'bunx shadcn@latest add @dhatu/button';
const OTP_POSITIONS = [1, 2, 3, 4];

export function HomeShowcase({ palettes, description }: { palettes: Palette[]; description: string }) {
  const [themeId, setThemeId] = useState(DEFAULT_PRESET.theme);
  const [copied, setCopied] = useState(false);
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() => new Date(2026, 11, 10));
  const [accentColor, setAccentColor] = useState('#5b5bd6');
  const otpId = useId();

  const palette = findPalette(palettes, themeId);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable.
    }
  }

  return (
    <ToastProvider>
      <TooltipProvider>
        <style>{swatchCss(palettes)}</style>
        {themeId !== DEFAULT_PRESET.theme && (
          <style>{previewCss({ ...DEFAULT_PRESET, theme: themeId }, palette, {})}</style>
        )}

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 py-14 sm:py-20">
          {/* Hero */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="soft" intent="primary">
                  धातु · root, element
                </Badge>
                <Badge variant="outline" intent="neutral">
                  62 components · Base UI + Tailwind v4
                </Badge>
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                The roots every interface is built from.
              </h1>
              <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                {description} Copy-paste source code you own, styled from semantic OKLCH tokens with accessibility from
                Base UI.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/docs" className={buttonVariants({ size: 'lg' })}>
                  Get started
                  <ArrowRight />
                </Link>
                <Link
                  href="/docs/components/button"
                  className={buttonVariants({ variant: 'outline', intent: 'neutral', size: 'lg' })}
                >
                  Browse components
                </Link>
                <Link
                  href={`/create${themeId !== DEFAULT_PRESET.theme ? `?theme=${themeId}` : ''}`}
                  className={buttonVariants({ variant: 'ghost', size: 'lg' })}
                >
                  Theme builder
                </Link>
              </div>

              <div className="flex max-w-md items-center gap-2 rounded-lg border border-border bg-card p-1.5 ps-3 shadow-xs">
                <Terminal className="size-4 shrink-0 text-muted-foreground" />
                <code className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">{INSTALL_CMD}</code>
                <Button
                  size="sm"
                  variant="ghost"
                  intent="neutral"
                  aria-label="Copy install command"
                  onClick={copyInstall}
                >
                  {copied ? <Check className="text-success" /> : <Copy />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </Button>
              </div>
            </div>

            {/* Live palette switcher + axes card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Try a palette live</CardTitle>
                <CardDescription>Every component on this page reads the same CSS variables.</CardDescription>
                <CardAction>
                  <Badge variant="soft" intent="success">
                    WCAG AA
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="flex flex-wrap gap-2">
                  {palettes.map((item) => {
                    const vars = swatchVars(item);
                    const active = themeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setThemeId(item.id)}
                        className={cn(
                          'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium',
                          'transition-[border-color,background-color] duration-150 ease-out motion-reduce:transition-none',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                          active
                            ? 'border-primary bg-primary/10 text-foreground'
                            : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="size-3 rounded-full"
                          style={{ backgroundColor: `var(${vars.primary})` }}
                        />
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-2.5 rounded-lg border border-border bg-muted/30 p-4">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm">Solid</Button>
                    <Button size="sm" variant="soft">
                      Soft
                    </Button>
                    <Button size="sm" variant="outline">
                      Outline
                    </Button>
                    <Button size="sm" variant="ghost">
                      Ghost
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" intent="neutral">
                      Neutral
                    </Button>
                    <Button size="sm" variant="soft" intent="success">
                      Success
                    </Button>
                    <Button size="sm" variant="soft" intent="destructive">
                      Destructive
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      loading={loadingDemo}
                      onClick={() => {
                        setLoadingDemo(true);
                        window.setTimeout(() => setLoadingDemo(false), 1100);
                      }}
                    >
                      Test loading
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <AvatarGroup>
                    <Avatar size="sm">
                      <AvatarFallback>DH</AvatarFallback>
                    </Avatar>
                    <Avatar size="sm">
                      <AvatarFallback>AT</AvatarFallback>
                    </Avatar>
                    <Avatar size="sm">
                      <AvatarFallback>UI</AvatarFallback>
                    </Avatar>
                  </AvatarGroup>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="solid" intent="primary">
                      Beta
                    </Badge>
                    <Badge variant="soft" intent="warning">
                      2 pending
                    </Badge>
                    <Badge variant="outline" intent="success">
                      Passing
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Bento showcase */}
          <section aria-label="Component showcase" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Forms */}
            <Card>
              <CardHeader>
                <CardTitle>Forms & validation</CardTitle>
                <CardDescription>Accessible fields, password reveal, OTP, and pickers.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Field>
                  <FieldLabel>Team email</FieldLabel>
                  <Input type="email" placeholder="alex@northclinic.org" />
                </Field>
                <Field>
                  <FieldLabel>Passphrase</FieldLabel>
                  <PasswordInput defaultValue="correct-horse-battery" aria-label="Passphrase" />
                </Field>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
                  <Field>
                    <FieldLabel>Region</FieldLabel>
                    <Select defaultValue="us-east">
                      <SelectTrigger aria-label="Region" className="w-full">
                        <SelectValue />
                        <SelectIcon />
                      </SelectTrigger>
                      <SelectPopup>
                        <SelectList>
                          <SelectItem value="us-east">
                            <SelectItemText>US East</SelectItemText>
                            <SelectItemIndicator />
                          </SelectItem>
                          <SelectItem value="eu-west">
                            <SelectItemText>EU West</SelectItemText>
                            <SelectItemIndicator />
                          </SelectItem>
                          <SelectItem value="ap-south">
                            <SelectItemText>AP South</SelectItemText>
                            <SelectItemIndicator />
                          </SelectItem>
                        </SelectList>
                      </SelectPopup>
                    </Select>
                  </Field>
                  <div className="grid gap-1.5">
                    <span className="text-sm font-medium">Accent</span>
                    <ColorPicker
                      aria-label="Accent color"
                      value={accentColor}
                      onValueChange={setAccentColor}
                      showValue={false}
                    />
                  </div>
                </div>
                <div className="grid gap-1.5 text-sm">
                  <label htmlFor={otpId} className="font-medium">
                    One-time code
                  </label>
                  <VerificationCode id={otpId} length={OTP_POSITIONS.length}>
                    {OTP_POSITIONS.map((pos) => (
                      <VerificationCodeInput
                        key={pos}
                        aria-label={pos === 1 ? undefined : `Digit ${pos} of ${OTP_POSITIONS.length}`}
                      />
                    ))}
                  </VerificationCode>
                </div>
                <label className="flex items-center justify-between gap-4 border-t border-border pt-3 text-sm">
                  <span>Auto-publish registry updates</span>
                  <Switch defaultChecked />
                </label>
              </CardContent>
            </Card>

            {/* Card 2: Overlays & Navigation */}
            <Card>
              <CardHeader>
                <CardTitle>Overlays & navigation</CardTitle>
                <CardDescription>Smooth motion with Base UI focus and keyboard handling.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Tabs defaultValue="overlays">
                  <TabsList variant="pill" className="w-full">
                    <TabsTab value="overlays" className="flex-1">
                      Overlays
                    </TabsTab>
                    <TabsTab value="steps" className="flex-1">
                      Workflow
                    </TabsTab>
                  </TabsList>
                  <TabsPanel value="overlays" className="grid gap-4 pt-2">
                    <div className="flex flex-wrap gap-2">
                      <Dialog>
                        <DialogTrigger render={<Button size="sm" variant="outline" intent="neutral" />}>
                          Open dialog
                        </DialogTrigger>
                        <DialogPopup>
                          <DialogHeader>
                            <DialogTitle>Confirm deployment</DialogTitle>
                            <DialogDescription>
                              Dhatu dialogs trap focus, restore it on close, and animate with pure CSS transitions.
                            </DialogDescription>
                          </DialogHeader>
                          <DialogFooter>
                            <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
                            <DialogClose render={<Button />}>Deploy</DialogClose>
                          </DialogFooter>
                        </DialogPopup>
                      </Dialog>

                      <Popover>
                        <PopoverTrigger render={<Button size="sm" variant="outline" intent="neutral" />}>
                          Popover
                        </PopoverTrigger>
                        <PopoverPopup size="sm">
                          <PopoverTitle>Registry sync</PopoverTitle>
                          <PopoverDescription>
                            Popovers auto-position around boundaries and follow your theme tokens.
                          </PopoverDescription>
                        </PopoverPopup>
                      </Popover>

                      <Tooltip>
                        <TooltipTrigger render={<Button size="sm" variant="ghost" intent="neutral" />}>
                          Hover tip
                        </TooltipTrigger>
                        <TooltipPopup>Shared provider eliminates hover delay across sibling triggers.</TooltipPopup>
                      </Tooltip>

                      <ToastTriggerButton />
                    </div>
                  </TabsPanel>
                  <TabsPanel value="steps" className="pt-2">
                    <Stepper orientation="vertical" size="sm">
                      <StepperItem status="complete">
                        <StepperTitle>Install tokens</StepperTitle>
                        <StepperDescription>Semantic OKLCH variables added</StepperDescription>
                      </StepperItem>
                      <StepperItem status="current">
                        <StepperTitle>Add components</StepperTitle>
                        <StepperDescription>Copied straight into your repo</StepperDescription>
                      </StepperItem>
                      <StepperItem status="upcoming">
                        <StepperTitle>Customize</StepperTitle>
                        <StepperDescription>Edit source or override CSS vars</StepperDescription>
                      </StepperItem>
                    </Stepper>
                  </TabsPanel>
                </Tabs>

                <Alert variant="soft" intent="success">
                  <ShieldCheck />
                  <AlertTitle>Zero runtime style injection</AlertTitle>
                  <AlertDescription>Pure Tailwind v4 utilities and CSS custom properties.</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Card 3: Calendar & Metrics */}
            <Card className="md:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle>Scheduling & metrics</CardTitle>
                <CardDescription>Data display, progress, and date selection.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <Metric size="sm">
                    <MetricLabel>Uptime</MetricLabel>
                    <MetricValue>99.98%</MetricValue>
                    <MetricDelta intent="success">+0.04%</MetricDelta>
                  </Metric>
                  <Metric size="sm">
                    <MetricLabel>Latency</MetricLabel>
                    <MetricValue>42 ms</MetricValue>
                    <MetricDelta intent="neutral">p95</MetricDelta>
                  </Metric>
                </div>
                <Progress value={84} intent="primary">
                  <ProgressLabel>Accessibility coverage</ProgressLabel>
                  <ProgressValue />
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                </Progress>
                <div className="flex justify-center">
                  <Calendar
                    size="sm"
                    mode="single"
                    aria-label="Schedule date"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Principles */}
          <section className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-1.5">
              <PaletteIcon className="size-5 text-primary" />
              <h2 className="font-semibold">Tokens only</h2>
              <p className="text-sm text-muted-foreground">
                No hardcoded hex values or <code className="font-mono text-xs">dark:</code> overrides. Swap palettes at
                root or scope per tenant.
              </p>
            </div>
            <div className="grid gap-1.5">
              <Layers className="size-5 text-primary" />
              <h2 className="font-semibold">Independent axes</h2>
              <p className="text-sm text-muted-foreground">
                Every variant and intent composes cleanly without combinatorial overrides or brittle CSS specificity.
              </p>
            </div>
            <div className="grid gap-1.5">
              <ShieldCheck className="size-5 text-primary" />
              <h2 className="font-semibold">Base UI foundation</h2>
              <p className="text-sm text-muted-foreground">
                Focus trapping, roving tabindex, ARIA wiring, and pointer/swipe physics come from Base UI primitives.
              </p>
            </div>
            <div className="grid gap-1.5">
              <Terminal className="size-5 text-primary" />
              <h2 className="font-semibold">Built for coding agents</h2>
              <p className="text-sm text-muted-foreground">
                Serve clean Markdown via{' '}
                <Link href="/llms.txt" className="underline underline-offset-4">
                  /llms.txt
                </Link>{' '}
                and{' '}
                <Link href="/docs/agents" className="underline underline-offset-4">
                  MCP-ready registry JSON
                </Link>
                .
              </p>
            </div>
          </section>
        </main>
        <ToastViewport />
      </TooltipProvider>
    </ToastProvider>
  );
}

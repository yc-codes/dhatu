'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Layers,
  Palette as PaletteIcon,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import Link from 'next/link';
import { useId, useState } from 'react';
import { InstallCommand } from '@/components/install-command';
import { DEFAULT_PRESET, findPalette, type Palette, previewCss, swatchCss, swatchVars } from '@/lib/presets';
import { cn } from '@/lib/utils';
import BookingsWorkspaceDemo from '@/registry/dhatu/examples/bookings-workspace-demo';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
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

const OTP_POSITIONS = [1, 2, 3, 4];

export function HomeShowcase({ palettes }: { palettes: Palette[] }) {
  const [themeId, setThemeId] = useState(DEFAULT_PRESET.theme);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() => new Date(2026, 11, 10));
  const [accentColor, setAccentColor] = useState('#5b5bd6');
  const otpId = useId();

  const palette = findPalette(palettes, themeId);

  return (
    <ToastProvider>
      <TooltipProvider>
        <style>{swatchCss(palettes)}</style>
        {themeId !== DEFAULT_PRESET.theme && (
          <style>{previewCss({ ...DEFAULT_PRESET, theme: themeId }, palette, {}, false)}</style>
        )}

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-14 px-4 pb-16 pt-6 sm:gap-20 sm:px-8 lg:px-12 lg:pt-10">
          <section aria-labelledby="home-title" className="border-y border-border">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="flex min-w-0 flex-col items-start justify-center py-10 sm:py-14 lg:pe-10">
                <p className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
                  <span lang="sa" className="font-serif text-2xl text-primary">
                    धातु
                  </span>
                  <span aria-hidden="true" className="h-px w-7 bg-border" />
                  root, element
                </p>
                <h1
                  id="home-title"
                  className="mt-5 text-[clamp(3.8rem,7.8vw,7.25rem)] leading-[0.91] font-semibold tracking-[-0.075em]"
                >
                  Interface{' '}
                  <span className="block font-serif font-normal italic tracking-[-0.065em] text-primary">
                    elements.
                  </span>
                </h1>
                <p className="mt-6 max-w-sm text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Open-source React components for forms, tables, and the screens they make together. Install the source
                  and make it yours.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <Link href="/docs/installation" className={buttonVariants({ size: 'lg' })}>
                    Get started <ArrowRight />
                  </Link>
                  <Link href="/docs/agents" className={buttonVariants({ variant: 'ghost', intent: 'neutral' })}>
                    For agents <ArrowUpRight />
                  </Link>
                </div>
              </div>
              <div className="grid min-w-0 content-center gap-4 border-t border-border bg-muted/40 px-3 py-6 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:12px_12px] sm:px-8 sm:py-9 lg:border-s lg:border-t-0">
                <div className="[&_[data-slot=bookings-header]]:bg-primary [&_[data-slot=bookings-header]]:text-primary-foreground [&_[data-slot=bookings-header]]:py-6 [&_[data-slot=bookings-header]]:[background-image:repeating-radial-gradient(ellipse_at_120%_170%,transparent_0_15px,color-mix(in_oklab,var(--primary-foreground)_14%,transparent)_16px_17px)] [&_[data-slot=bookings-workspace]]:shadow-lg">
                  <BookingsWorkspaceDemo />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <fieldset className="flex flex-wrap items-center gap-1">
                    <legend className="sr-only">Workspace palette</legend>
                    {palettes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Use ${item.label} palette`}
                        title={item.label}
                        aria-pressed={item.id === themeId}
                        onClick={() => setThemeId(item.id)}
                        className={cn(
                          'grid size-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                          item.id === themeId && 'ring-1 ring-foreground',
                        )}
                      >
                        <span
                          className="grid size-5 place-items-center rounded-full text-primary-foreground"
                          style={{ backgroundColor: `var(${swatchVars(item).primary})` }}
                        >
                          {item.id === themeId && <Check aria-hidden="true" className="size-3.5" />}
                        </span>
                      </button>
                    ))}
                  </fieldset>
                  <Link
                    href={`/create?theme=${themeId}`}
                    className={buttonVariants({ size: 'sm', variant: 'link', intent: 'neutral' })}
                  >
                    Theme builder <ArrowUpRight />
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid items-center gap-4 border-t border-border py-4 sm:grid-cols-2 sm:gap-8">
              <Link
                href="/workspace/bookings"
                className="group w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span className="block font-mono text-xs text-muted-foreground">Open the reference app</span>
                <span className="mt-1 flex items-center gap-2 font-medium group-hover:underline">
                  Bookings workspace <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
              <InstallCommand command="shadcn@latest add @dhatu/bookings-workspace" terminal />
            </div>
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
                        <TooltipTrigger
                          render={
                            <Button
                              size="sm"
                              variant="ghost"
                              intent="neutral"
                              className="underline decoration-dotted underline-offset-4"
                            />
                          }
                        >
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

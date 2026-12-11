'use client';
import { Bell, ShieldCheck } from 'lucide-react';
import { useId, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Button } from '@/registry/dhatu/ui/button';
import { Calendar } from '@/registry/dhatu/ui/calendar';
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

const OTP_POSITIONS = [1, 2, 3, 4];

function ConsolePanels() {
  const otpId = useId();
  const manager = useToastManager();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() => new Date(2026, 11, 10));
  function queueBuild() {
    manager.add({ title: 'Deployment queued', description: 'Your preview build is in the queue.', type: 'success' });
  }
  return (
    <Tabs defaultValue="schedule" className="min-w-0 gap-0">
      <TabsList aria-label="Deployment console" className="flex-wrap @sm:px-2">
        <TabsTab value="release" className="px-2 @sm:px-3">
          Release
        </TabsTab>
        <TabsTab value="settings" className="px-2 @sm:px-3">
          Settings
        </TabsTab>
        <TabsTab value="schedule" className="px-2 @sm:px-3">
          Schedule
        </TabsTab>
      </TabsList>
      <TabsPanel
        value="release"
        className="grid min-w-0 grid-cols-1 content-start gap-section-gap py-4 @sm:p-page-gutter"
      >
        <Tabs defaultValue="overlays">
          <TabsList aria-label="Release tools" variant="pill" className="w-full">
            <TabsTab value="overlays" className="flex-1">
              Build actions
            </TabsTab>
            <TabsTab value="steps" className="flex-1">
              Workflow
            </TabsTab>
          </TabsList>
          <TabsPanel value="overlays" className="grid gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              <Dialog>
                <DialogTrigger render={<Button size="sm" variant="outline" intent="neutral" />}>
                  Review deployment
                </DialogTrigger>
                <DialogPopup>
                  <DialogHeader>
                    <DialogTitle>Confirm deployment</DialogTitle>
                    <DialogDescription>Queue a preview build using the current registry source.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" intent="neutral" />}>Cancel</DialogClose>
                    <DialogClose onClick={queueBuild} render={<Button />}>
                      Deploy
                    </DialogClose>
                  </DialogFooter>
                </DialogPopup>
              </Dialog>

              <Popover>
                <PopoverTrigger render={<Button size="sm" variant="outline" intent="neutral" />}>
                  Sync details
                </PopoverTrigger>
                <PopoverPopup size="sm">
                  <PopoverTitle>Registry sync</PopoverTitle>
                  <PopoverDescription>
                    The preview environment reads component source from the Dhatu registry.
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
                  Build info
                </TooltipTrigger>
                <TooltipPopup>Preview builds run against the current registry source.</TooltipPopup>
              </Tooltip>

              <Button size="sm" variant="soft" onClick={queueBuild}>
                <Bell data-icon="inline-start" />
                Queue preview
              </Button>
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
          <AlertTitle>Registry available</AlertTitle>
          <AlertDescription>The registry can accept preview builds.</AlertDescription>
        </Alert>
      </TabsPanel>
      <TabsPanel
        value="settings"
        keepMounted
        className="[&[hidden]]:hidden grid min-w-0 grid-cols-1 content-start gap-form-gap py-4 @sm:p-page-gutter"
      >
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
          <div className="grid gap-field-gap">
            <span className="text-sm font-medium">Accent</span>
            <ColorPicker aria-label="Accent color" showValue={false} />
          </div>
        </div>
        <div className="grid gap-field-gap text-sm">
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
      </TabsPanel>
      <TabsPanel
        value="schedule"
        className="grid min-w-0 grid-cols-1 grid-rows-[auto_1fr] gap-section-gap py-4 @sm:p-page-gutter @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:grid-rows-1"
      >
        <div className="grid min-w-0 content-center gap-form-gap">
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
            <ProgressLabel>Build progress</ProgressLabel>
            <ProgressValue />
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
        </div>
        <div className="grid min-w-0 place-items-center">
          <Calendar
            size="sm"
            mode="single"
            aria-label="Schedule date"
            defaultMonth={new Date(2026, 11, 10)}
            selected={selectedDate}
            onSelect={setSelectedDate}
          />
        </div>
      </TabsPanel>
    </Tabs>
  );
}
export function ReleaseConsole() {
  return (
    <ToastProvider>
      <TooltipProvider>
        <ConsolePanels />
        <ToastViewport />
      </TooltipProvider>
    </ToastProvider>
  );
}

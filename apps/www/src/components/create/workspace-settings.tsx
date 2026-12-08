'use client';
import { useState } from 'react';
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
import { PasswordInput } from '@/registry/dhatu/ui/password-input';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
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
export function WorkspaceSettings() {
  const [sliderValue, setSliderValue] = useState(68);
  const [saving, setSaving] = useState(false);

  const [saved, setSaved] = useState(false);
  return (
    <div className="grid gap-4 @3xl:grid-cols-2" onChange={() => setSaved(false)}>
      <Card className="flex min-w-0 flex-col">
        <CardHeader>
          <CardTitle>Workspace settings</CardTitle>
          <CardDescription>Manage publishing and team preferences.</CardDescription>
          <CardAction>
            <Badge variant="soft" intent="primary">
              Active
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Field>
            <FieldLabel>Project name</FieldLabel>
            <Input defaultValue="Index Studio" />
          </Field>
          <Field>
            <FieldLabel>Billing contact</FieldLabel>
            <Input type="email" defaultValue="billing@index.studio" />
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
              Publish settings
            </DialogTrigger>
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Publish workspace settings?</DialogTitle>
                <DialogDescription>
                  These defaults will apply to new projects in this preview workspace.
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
              window.setTimeout(() => {
                setSaving(false);
                setSaved(true);
              }, 900);
            }}
          >
            {saving ? 'Saving…' : saved ? 'Saved' : 'Save changes'}
          </Button>
        </CardFooter>
      </Card>

      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Team & quota</CardTitle>
          <CardDescription>Manage capacity for this workspace.</CardDescription>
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
    </div>
  );
}

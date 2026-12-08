'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/workspace/parts';
import { type StudioPreferences, useStudio } from '@/components/workspace/studio';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/dhatu/ui/alert-dialog';
import { Button } from '@/registry/dhatu/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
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
import { Switch } from '@/registry/dhatu/ui/switch';
import { useToastManager } from '@/registry/dhatu/ui/toast';

const locales = [
  { value: 'en-GB', label: 'English (United Kingdom)' },
  { value: 'en-US', label: 'English (United States)' },
  { value: 'de-DE', label: 'Deutsch (Deutschland)' },
];
export default function Settings() {
  const { preferences, setPreferences, record, reset } = useStudio();
  const toasts = useToastManager();
  const [typed, setTyped] = useState('');
  const [draft, setDraft] = useState(preferences);
  const [message, setMessage] = useState('');
  const dirty = (Object.keys(preferences) as (keyof StudioPreferences)[]).some(
    (key) => preferences[key] !== draft[key],
  );
  function edit(change: Partial<StudioPreferences>) {
    setDraft((current) => ({ ...current, ...change }));
    setMessage('');
  }

  return (
    <>
      <PageHeader title="Workspace settings" description="Preferences apply to every studio screen for this session." />
      <form
        className="grid min-w-0 gap-form-gap"
        onSubmit={(event) => {
          event.preventDefault();
          const saved = { ...draft, name: draft.name.trim() };
          if (!saved.name) return;
          setPreferences(saved);
          setDraft(saved);
          record('Settings', 'Updated the workspace settings');
          setMessage('Workspace settings saved.');
        }}
      >
        <Card>
          <CardHeader>
            <h2 className={typography.sectionTitle}>General</h2>
          </CardHeader>
          <CardContent className="grid gap-form-gap sm:grid-cols-2">
            <Field>
              <FieldLabel>Workspace name</FieldLabel>
              <Input
                required
                pattern=".*\S.*"
                title="Enter a workspace name"
                maxLength={60}
                value={draft.name}
                onChange={(event) => edit({ name: event.target.value })}
              />
              <FieldDescription>Shown in the sidebar and schedule heading.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel>Date format</FieldLabel>
              <Select
                value={draft.locale}
                items={locales}
                onValueChange={(value) => {
                  if (value) {
                    edit({ locale: value });
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPopup>
                  <SelectList>
                    {locales.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        <SelectItemText>{item.label}</SelectItemText>
                        <SelectItemIndicator />
                      </SelectItem>
                    ))}
                  </SelectList>
                </SelectPopup>
              </Select>
              <FieldDescription>
                Example:{' '}
                {new Intl.DateTimeFormat(draft.locale, { dateStyle: 'full', timeZone: 'UTC' }).format(
                  new Date('2026-12-10'),
                )}
              </FieldDescription>
            </Field>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className={typography.sectionTitle}>Booking lists</h2>
            <CardDescription>Adjust how bookings appear in Agenda and Services.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-form-gap">
            <div className="grid gap-field-gap">
              <span id="density-label" className={typography.label}>
                Row density
              </span>
              <RadioGroup
                aria-labelledby="density-label"
                orientation="horizontal"
                value={draft.compact ? 'compact' : 'standard'}
                onValueChange={(value) => edit({ compact: value === 'compact' })}
              >
                <label htmlFor="density-standard" className="flex items-center gap-2 text-sm">
                  <Radio id="density-standard" value="standard" />
                  Standard
                </label>
                <label htmlFor="density-compact" className="flex items-center gap-2 text-sm">
                  <Radio id="density-compact" value="compact" />
                  Compact
                </label>
              </RadioGroup>
            </div>
          </CardContent>
          <CardFooter>
            <label className="flex w-full items-center justify-between gap-4 text-sm font-medium">
              Show booking counts beside group headings
              <Switch checked={draft.showCounts} onCheckedChange={(showCounts) => edit({ showCounts })} />
            </label>
          </CardFooter>
        </Card>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" focusableWhenDisabled disabled={!dirty}>
            Save changes
          </Button>
          <Button
            type="button"
            variant="ghost"
            intent="neutral"
            focusableWhenDisabled
            disabled={!dirty}
            onClick={() => {
              setDraft(preferences);
              setMessage('Changes discarded.');
            }}
          >
            Cancel
          </Button>
          <p role="status" className={typography.bodySmall}>
            {message}
          </p>
        </div>
      </form>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle>Danger zone</CardTitle>
          <CardDescription>
            Resetting puts bookings, conversations, the team, billing and these settings back to how the demo started.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <AlertDialog onOpenChange={(open) => !open && setTyped('')}>
            <AlertDialogTrigger render={<Button variant="outline" intent="destructive" />}>
              Reset workspace
            </AlertDialogTrigger>
            <AlertDialogPopup size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Reset {preferences.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  Every change you made in the studio is discarded, including the activity log. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <Field>
                <FieldLabel>
                  Type <span className="font-semibold">{preferences.name}</span> to confirm
                </FieldLabel>
                <Input autoComplete="off" value={typed} onChange={(event) => setTyped(event.target.value)} />
              </Field>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="outline" intent="neutral" />}>
                  Keep my changes
                </AlertDialogClose>
                <AlertDialogClose
                  render={
                    <Button intent="destructive" disabled={typed.trim() !== preferences.name} focusableWhenDisabled />
                  }
                  onClick={() => {
                    reset();
                    setDraft({ name: 'Studio', locale: 'en-GB', compact: false, showCounts: true });
                    setMessage('');
                    toasts.add({ type: 'success', title: 'Workspace reset' });
                  }}
                >
                  Reset workspace
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogPopup>
          </AlertDialog>
        </CardFooter>
      </Card>
    </>
  );
}

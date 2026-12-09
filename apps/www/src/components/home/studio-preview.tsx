'use client';

import { useState } from 'react';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

const checks = ['Set the palette', 'Review type scale', 'Check focus rings'];
export function StudioPreview() {
  const [complete, setComplete] = useState([true, true, false]);
  const [studioName, setStudioName] = useState('Dhatu Studio');
  const [draft, setDraft] = useState(studioName);
  const [saved, setSaved] = useState(false);
  const done = complete.filter(Boolean).length;
  return (
    <Tabs defaultValue="settings" className="gap-0">
      <TabsList aria-label="Studio examples" className="px-3 pt-2">
        <TabsTab value="settings">Studio settings</TabsTab>
        <TabsTab value="review">Theme review</TabsTab>
      </TabsList>
      <TabsPanel value="settings">
        <form
          className="grid gap-form-gap px-1 py-4"
          onSubmit={(event) => {
            event.preventDefault();
            const name = draft.trim();
            if (!name) return;
            setStudioName(name);
            setDraft(name);
            setSaved(true);
          }}
        >
          <div className="border-s-2 border-primary ps-3">
            <p className={`${typography.caption} text-muted-foreground`}>Booking confirmation preview</p>
            <p className={`${typography.sectionTitle} break-words`}>{studioName}</p>
          </div>
          <Field>
            <FieldLabel>Studio name</FieldLabel>
            <Input
              required
              maxLength={60}
              pattern=".*\S.*"
              title="Enter a studio name"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setSaved(false);
              }}
            />
            <FieldDescription>Save to update the name on the booking confirmation.</FieldDescription>
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={draft.trim() === studioName} focusableWhenDisabled>
              Save changes
            </Button>
            <span role="status" className={typography.bodySmall}>
              {saved && 'Studio name saved.'}
            </span>
          </div>
        </form>
      </TabsPanel>
      <TabsPanel value="review">
        <div className="grid gap-4 p-4  sm:p-5">
          <div className="flex flex-col items-start justify-between gap-4">
            <div>
              <Badge intent={done === 3 ? 'success' : 'primary'}>{done === 3 ? 'Ready' : 'In review'}</Badge>
              <h2 className={`${typography.sectionTitle} mt-2`}>Theme review</h2>
            </div>
            <Progress value={Math.round((done / 3) * 100)} className="w-full">
              <ProgressLabel>Checklist</ProgressLabel>
              <ProgressValue />
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
          </div>
          <div className="grid divide-y divide-border">
            {checks.map((label, i) => (
              <label key={label} className="flex items-center gap-3 py-2 text-sm">
                <Checkbox
                  checked={complete[i]}
                  onCheckedChange={(v) => setComplete((prev) => prev.map((old, j) => (j === i ? v : old)))}
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </TabsPanel>
    </Tabs>
  );
}

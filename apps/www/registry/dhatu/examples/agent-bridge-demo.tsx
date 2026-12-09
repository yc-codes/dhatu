'use client';

import { Check, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { type AgentStep, createAgent } from '@/registry/dhatu/lib/agent';
import { typeScale, typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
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

const views = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const steps: AgentStep[] = [
  { ref: 'Project name', action: 'setValue', args: ['Atlas'] },
  { ref: 'Default view', action: 'setValue', args: ['Month'] },
  { ref: 'Email updates', action: 'setChecked', args: [false] },
  { ref: 'Delete project', action: 'press' },
];

type Line = { text: string; ok: boolean };

export default function AgentBridgeDemo() {
  const form = useRef<HTMLFormElement>(null);
  const [lines, setLines] = useState<Line[]>([]);

  async function run() {
    if (!form.current) return;
    // No `allow` is passed, so the step on the control marked `data-agent-confirm` is refused.
    const result = await createAgent({ root: form.current }).act({ steps });
    const done = result.steps.map((step, index) => {
      const args = steps[index].args?.map((arg) => JSON.stringify(arg)).join(', ') ?? '';
      return { text: `${step.ref}: ${step.action}(${args})`, ok: true };
    });
    setLines(result.error ? [...done, { text: result.error.message, ok: false }] : done);
  }

  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
      <form
        ref={form}
        aria-label="Project settings"
        className="grid content-start gap-form-gap"
        onSubmit={(event) => event.preventDefault()}
      >
        <Field>
          <FieldLabel>Project name</FieldLabel>
          <Input defaultValue="Apollo" />
        </Field>
        <Field>
          <FieldLabel>Default view</FieldLabel>
          <Select defaultValue="week" items={views}>
            <SelectTrigger>
              <SelectValue />
              <SelectIcon />
            </SelectTrigger>
            <SelectPopup>
              <SelectList>
                {views.map((view) => (
                  <SelectItem key={view.value} value={view.value}>
                    <SelectItemText>{view.label}</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </Select>
        </Field>
        <label className={`flex items-center gap-2 ${typography.label}`}>
          <Switch defaultChecked />
          Email updates
        </label>
        <Button
          type="button"
          variant="outline"
          intent="destructive"
          className="justify-self-start"
          data-agent-confirm="Delete this project for everyone"
        >
          Delete project
        </Button>
      </form>
      <div className="grid content-start gap-3">
        <Button type="button" intent="neutral" className="justify-self-start" onClick={run}>
          Run agent steps
        </Button>
        <ol aria-live="polite" aria-label="Agent steps" className={`grid gap-2 ${typeScale.bodySmall}`}>
          {lines.map((line) => (
            <li key={line.text} className="flex items-start gap-2">
              {line.ok ? (
                <Check aria-label="Done" className="mt-0.5 size-4 shrink-0 text-success" />
              ) : (
                <X aria-label="Refused" className="mt-0.5 size-4 shrink-0 text-destructive" />
              )}
              <span className={line.ok ? 'font-mono' : undefined}>{line.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

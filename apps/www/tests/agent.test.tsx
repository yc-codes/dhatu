import { afterEach, expect, mock, test } from 'bun:test';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import ComboboxDemo from '@/registry/dhatu/examples/combobox-demo';
import DialogForm from '@/registry/dhatu/examples/dialog-form';
import MenuDemo from '@/registry/dhatu/examples/menu-demo';
import NumberFieldDemo from '@/registry/dhatu/examples/number-field-demo';
import SliderDemo from '@/registry/dhatu/examples/slider-demo';
import TabsDemo from '@/registry/dhatu/examples/tabs-demo';
import ToggleGroupDemo from '@/registry/dhatu/examples/toggle-group-demo';
import { type AgentResult, type AgentStep, createAgent, registerTools } from '@/registry/dhatu/lib/agent';
import { Button } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Radio, RadioGroup } from '@/registry/dhatu/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';
import { Switch } from '@/registry/dhatu/ui/switch';

afterEach(cleanup);

const views = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
];

function Settings({ log }: { log: (name: string, value: unknown) => void }) {
  return (
    <form aria-label="Workspace">
      <Field>
        <FieldLabel>Project name</FieldLabel>
        <Input defaultValue="Apollo" onChange={(event) => log('name', event.target.value)} />
        <FieldDescription>Shown to your team.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <Input type="password" defaultValue="hunter2" />
      </Field>
      <Field>
        <FieldLabel>Calendar view</FieldLabel>
        <Select defaultValue="week" items={views} onValueChange={(value) => log('view', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            <SelectList>
              {views.map((view) => (
                <SelectItem key={view.value} value={view.value}>
                  <SelectItemText>{view.label}</SelectItemText>
                </SelectItem>
              ))}
            </SelectList>
          </SelectPopup>
        </Select>
      </Field>
      <label>
        <Checkbox onCheckedChange={(value) => log('terms', value)} /> Accept terms
      </label>
      <label>
        <Switch defaultChecked onCheckedChange={(value) => log('notify', value)} /> Email me
      </label>
      <RadioGroup aria-label="Plan" defaultValue="free" onValueChange={(value) => log('plan', value)}>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: Radio is the control */}
        <label>
          <Radio value="free" /> Free
        </label>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: Radio is the control */}
        <label>
          <Radio value="pro" /> Pro
        </label>
      </RadioGroup>
      <Button disabled>Archive</Button>
      <Button intent="destructive" data-agent-confirm="Delete the workspace" onClick={() => log('delete', true)}>
        Delete
      </Button>
      <div data-agent-ignore>
        <Button>Internal</Button>
      </div>
    </form>
  );
}

async function run(steps: AgentStep[], options?: Parameters<typeof createAgent>[0]) {
  let result: AgentResult | undefined;
  await act(async () => {
    result = await createAgent(options).act({ steps });
  });
  if (!result) throw new Error('No result');
  return result;
}

test('snapshot lists controls by label with their value, state and actions', () => {
  render(<Settings log={() => {}} />);
  const nodes = createAgent().snapshot();
  expect(nodes.map((node) => node.ref)).toEqual([
    'Project name',
    'Password',
    'Calendar view',
    'Accept terms',
    'Email me',
    'Plan',
    'Archive',
    'Delete',
  ]);
  expect(nodes[0]).toEqual({
    ref: 'Project name',
    kind: 'textbox',
    component: 'input',
    label: 'Project name',
    section: 'Workspace',
    value: 'Apollo',
    description: 'Shown to your team.',
    actions: ['setValue', 'clear'],
  });
  // A password can be set but is never read back.
  expect(nodes[1]).not.toHaveProperty('value');
  expect(nodes[2]).toMatchObject({ kind: 'select', value: 'Week', expanded: false, actions: ['setValue', 'press'] });
  expect(nodes[3]).toMatchObject({ kind: 'checkbox', value: false, actions: ['setChecked'] });
  expect(nodes[4]).toMatchObject({ kind: 'switch', value: true });
  expect(nodes[5]).toMatchObject({ kind: 'radiogroup', value: 'Free', options: ['Free', 'Pro'] });
  expect(nodes[6]).toMatchObject({ kind: 'button', disabled: true });
  expect(nodes[7]).toMatchObject({ confirm: 'Delete the workspace' });
  expect(
    createAgent()
      .snapshot({ text: 'plan' })
      .map((node) => node.ref),
  ).toEqual(['Plan']);
});

test('act sets every kind of form value once, through the component', async () => {
  const log = mock();
  render(<Settings log={log} />);
  const result = await run([
    { ref: 'Project name', action: 'setValue', args: ['Atlas'] },
    { ref: 'calendar view', action: 'setValue', args: ['Day'] },
    { ref: 'Accept terms', action: 'setChecked', args: [true] },
    { ref: 'Email me', action: 'setChecked', args: [false] },
    { ref: 'Email me', action: 'setChecked', args: [false] },
    { ref: 'Plan', action: 'setValue', args: ['Pro'] },
  ]);
  expect(result.error).toBeUndefined();
  expect(result.ok).toBe(true);
  expect(log.mock.calls).toEqual([
    ['name', 'Atlas'],
    ['view', 'day'],
    ['terms', true],
    ['notify', false],
    ['plan', 'pro'],
  ]);
  expect(result.steps[1].after).toMatchObject({ ref: 'Calendar view', value: 'Day' });
  expect(result.snapshot.map((node) => node.value).slice(0, 6)).toEqual([
    'Atlas',
    undefined,
    'Day',
    true,
    false,
    'Pro',
  ]);
});

test('act stops at the first failed step and says why', async () => {
  const log = mock();
  render(<Settings log={log} />);
  const failures: [AgentStep, string][] = [
    [{ ref: 'Calendar view', action: 'setValue', args: ['Month'] }, 'has no option "Month"'],
    [{ ref: 'Plan', action: 'setValue', args: ['Team'] }, 'It has: Free, Pro.'],
    [{ ref: 'Archive', action: 'press' }, 'is disabled'],
    [{ ref: 'Project name', action: 'setChecked', args: [true] }, 'It has: setValue, clear.'],
    [{ ref: 'Internal', action: 'press' }, 'No control has the ref'],
    [{ ref: 'Delete', action: 'press' }, 'Needs a person: Delete the workspace'],
  ];
  for (const [step, message] of failures) {
    const result = await run([step, { ref: 'Project name', action: 'clear' }]);
    expect(result.ok).toBe(false);
    expect(result.steps).toEqual([]);
    expect(result.error?.step).toBe(0);
    expect(result.error?.message).toContain(message);
  }
  expect(log).not.toHaveBeenCalled();
});

test('allow approves or refuses each step and sees the confirmation text', async () => {
  const log = mock();
  render(<Settings log={log} />);
  const allow = mock((request: { confirm?: string }) => request.confirm === undefined);
  const refused = await run(
    [
      { ref: 'Project name', action: 'clear' },
      { ref: 'Delete', action: 'press' },
    ],
    { allow },
  );
  expect(refused.steps.map((step) => step.ref)).toEqual(['Project name']);
  expect(refused.error).toEqual({ step: 1, message: 'The person said no to "Delete the workspace".' });
  expect(allow.mock.calls[1][0]).toMatchObject({ ref: 'Delete', kind: 'button', action: 'press', args: [] });
  expect(log.mock.calls).toEqual([['name', '']]);

  expect((await run([{ ref: 'Delete', action: 'press' }], { allow: () => true })).ok).toBe(true);
  expect(log.mock.calls.at(-1)).toEqual(['delete', true]);
});

test('popups: fields in a dialog and items in a menu', async () => {
  render(
    <>
      <DialogForm />
      <MenuDemo />
    </>,
  );
  const opened = await run([{ ref: 'Add guest', action: 'press' }]);
  expect(opened.error).toBeUndefined();
  // Only the open dialog is listed, and its fields carry its title as their section.
  const name = opened.snapshot.find((node) => node.ref === 'Name');
  expect(name).toMatchObject({ kind: 'textbox', section: 'Add a guest', required: true });
  expect(opened.snapshot.some((node) => node.ref === 'Booking actions')).toBe(false);
  const closed = await run([
    { ref: 'Name', action: 'setValue', args: ['Asha Rao'] },
    { ref: 'Cancel', action: 'press' },
  ]);
  expect(closed.error).toBeUndefined();

  // happy-dom closes a Base UI menu again on the click that follows its opening mousedown, so the
  // tests open menus and selects themselves. Pressing them through the bridge is checked in a browser.
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Booking actions' }));
  });
  const menu = createAgent().snapshot();
  expect(menu.find((node) => node.ref === 'Booking actions')).toMatchObject({ expanded: true });
  expect(menu.filter((node) => node.kind === 'menuitem').map((node) => node.ref)).toEqual([
    'View details',
    'Reschedule',
    'Send reminder',
    'Cancel booking',
  ]);
  const picked = await run([{ ref: 'Reschedule', action: 'press' }]);
  expect(picked.error).toBeUndefined();
  expect(picked.steps[0]).toMatchObject({ ref: 'Reschedule', action: 'press' });
});

test('an open select lists its options, and an option can be pressed', async () => {
  const log = mock();
  render(<Settings log={log} />);
  await act(async () => {
    fireEvent.mouseDown(screen.getByRole('combobox'));
  });
  const opened = createAgent().snapshot();
  expect(opened.find((node) => node.ref === 'Calendar view')).toMatchObject({
    expanded: true,
    options: ['Day', 'Week'],
  });
  expect(opened.filter((node) => node.kind === 'option').map((node) => node.ref)).toEqual(['Day', 'Week']);
  const picked = await run([{ ref: 'Day', action: 'press' }]);
  expect(picked.error).toBeUndefined();
  expect(log.mock.calls).toEqual([['view', 'day']]);
});

test('tabs, toggles, sliders, number fields and comboboxes', async () => {
  render(
    <>
      <TabsDemo />
      <ToggleGroupDemo />
      <SliderDemo />
      <NumberFieldDemo />
      <ComboboxDemo />
    </>,
  );
  const before = createAgent().snapshot();
  expect(before.find((node) => node.ref === 'Details')).toMatchObject({ kind: 'tab', value: true });
  expect(before.find((node) => node.ref === 'Tuesday')).toMatchObject({ kind: 'toggle', value: false });
  expect(before.find((node) => node.ref === 'Volume')).toMatchObject({ kind: 'slider', value: 40, min: 0, max: 100 });

  const result = await run([
    { ref: 'Payments', action: 'press' },
    { ref: 'Tuesday', action: 'setPressed', args: [true] },
    { ref: 'Volume', action: 'setValue', args: [65] },
    { ref: 'Duration in minutes', action: 'setValue', args: ['45'] },
    { ref: 'Increase duration', action: 'press' },
  ]);
  expect(result.error).toBeUndefined();
  const after = (ref: string) => result.snapshot.find((node) => node.ref === ref);
  expect(after('Payments')?.value).toBe(true);
  expect(after('Details')?.value).toBe(false);
  expect(after('Tuesday')?.value).toBe(true);
  expect(after('Volume')?.value).toBe(65);
  expect(after('Duration in minutes')?.value).toBe('50');

  const out = await run([{ ref: 'Volume', action: 'setValue', args: [140] }]);
  expect(out.error?.message).toBe('"Volume" takes a number from 0 to 100.');

  // Typing opens the list. While it is open the rest of the page is hidden from agents, as it is from screen readers.
  const typed = await run([{ ref: 'Service', action: 'setValue', args: ['vacc'] }]);
  expect(typed.error).toBeUndefined();
  expect(typed.snapshot.map((node) => node.ref)).toEqual(['Service', 'Vaccination']);
  const picked = await run([{ ref: 'Vaccination', action: 'press' }]);
  expect(picked.error).toBeUndefined();
  expect(picked.snapshot.find((node) => node.ref === 'Service')?.value).toBe('Vaccination');
});

test('registerTools registers both tools on document.modelContext and removes them', async () => {
  render(<Settings log={() => {}} />);
  expect(registerTools(createAgent())).toBeInstanceOf(Function);

  const tools = new Map<string, { execute: (input?: object) => Promise<unknown> }>();
  const registerTool = mock(
    async (tool: { name: string; execute: () => Promise<unknown> }, options: { signal: AbortSignal }) => {
      tools.set(tool.name, tool);
      options.signal.addEventListener('abort', () => tools.delete(tool.name));
    },
  );
  Object.defineProperty(document, 'modelContext', { value: { registerTool }, configurable: true });
  try {
    const unregister = registerTools(createAgent());
    expect([...tools.keys()]).toEqual(['ui_snapshot', 'ui_act']);
    expect(await tools.get('ui_snapshot')?.execute({ text: 'plan' })).toHaveLength(1);
    unregister();
    expect(tools.size).toBe(0);
  } finally {
    Reflect.deleteProperty(document, 'modelContext');
  }
});

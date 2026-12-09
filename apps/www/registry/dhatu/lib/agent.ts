/**
 * Agent bridge. Lets an AI agent read and operate an interface through its controls,
 * by label and value, instead of through screenshots and clicks.
 *
 * It reads the roles, labels and `data-slot` names that Dhatu components already render,
 * so it needs no changes to the components and has no dependencies.
 */

export type AgentKind =
  | 'button'
  | 'link'
  | 'textbox'
  | 'combobox'
  | 'select'
  | 'checkbox'
  | 'switch'
  | 'toggle'
  | 'radiogroup'
  | 'slider'
  | 'tab'
  | 'menuitem'
  | 'option';

export type AgentActionName = 'press' | 'setValue' | 'clear' | 'setChecked' | 'setPressed';

/** One control, as an agent sees it. */
export interface AgentNode {
  /** Pass this to `act`. It is the label, with a number added when two controls share one. */
  ref: string;
  kind: AgentKind;
  /** The `data-slot` of the Dhatu part, such as `select-trigger`. */
  component?: string;
  label: string;
  /** The dialog, group, tab panel or form the control is in. */
  section?: string;
  /** Text for text controls and selects, a number for sliders, `true` or `false` for the rest. Left out for passwords. */
  value?: string | number | boolean;
  /** The choices of a radio group or select. A Dhatu Select lists them while its popup is open. */
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  /** Whether the popup or panel this control opens is open. */
  expanded?: boolean;
  description?: string;
  disabled?: true;
  readOnly?: true;
  required?: true;
  invalid?: true;
  /** The text of `data-agent-confirm`. Acting on this control needs approval from `allow`. */
  confirm?: string;
  actions: AgentActionName[];
}

export interface AgentStep {
  ref: string;
  action: AgentActionName;
  args?: unknown[];
}

/** A step, resolved to its control, as `allow` receives it. */
export interface AgentRequest extends Required<AgentStep> {
  kind: AgentKind;
  label: string;
  confirm?: string;
}

export interface AgentStepResult {
  ref: string;
  action: AgentActionName;
  /** The control after the step. Left out when the step removed it, such as a menu item that closed its menu. */
  after?: AgentNode;
}

export interface AgentResult {
  ok: boolean;
  /** The steps that ran. A failed step is not listed, and earlier steps stay applied. */
  steps: AgentStepResult[];
  error?: { step: number; message: string };
  /** The interface after the last step that ran. */
  snapshot: AgentNode[];
}

export interface AgentOptions {
  /** Limits the bridge to one part of the page. Defaults to the document body, which includes portaled popups. */
  root?: ParentNode;
  /** Approves or refuses a step before it runs. Controls marked with `data-agent-confirm` cannot be used without it. */
  allow?: (request: AgentRequest) => boolean | Promise<boolean>;
}

export interface Agent {
  /** Every control an agent can use now. `text` keeps the controls whose label or section contains it. */
  snapshot(filter?: { text?: string }): AgentNode[];
  /** Runs steps in order and stops at the first that fails. */
  act(input: { steps: AgentStep[] }): Promise<AgentResult>;
}

const candidates = 'a[href],button,input,textarea,select,[role]';
const hidden = '[hidden],[aria-hidden="true"],[inert],[data-agent-ignore]';
const sections =
  '[role=dialog],[role=alertdialog],[role=tabpanel],[role=group],[role=radiogroup],[role=region],[role=menu],[role=listbox],fieldset,form,section,nav';
const roleKinds: Record<string, AgentKind> = {
  button: 'button',
  link: 'link',
  textbox: 'textbox',
  searchbox: 'textbox',
  spinbutton: 'textbox',
  checkbox: 'checkbox',
  switch: 'switch',
  radiogroup: 'radiogroup',
  tab: 'tab',
  menuitem: 'menuitem',
  menuitemcheckbox: 'menuitem',
  menuitemradio: 'menuitem',
  option: 'option',
};
const named = new Set<AgentKind>(['button', 'link', 'toggle', 'tab', 'menuitem', 'option']);

type Entry = { element: HTMLElement; node: AgentNode };

function text(element: Element | null | undefined) {
  return (element?.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function referenced(element: Element, attribute: string) {
  const ids = element.getAttribute(attribute)?.split(/\s+/) ?? [];
  return ids
    .map((id) => text(element.ownerDocument.getElementById(id)))
    .filter(Boolean)
    .join(' ');
}

function has(element: Element, ...attributes: string[]) {
  return attributes.some((attribute) => {
    const value = element.getAttribute(attribute);
    return value !== null && value !== 'false';
  });
}

function kindOf(element: HTMLElement): AgentKind | undefined {
  const role = element.getAttribute('role')?.split(' ')[0];
  if (element instanceof HTMLInputElement) {
    if (['hidden', 'file', 'image', 'color'].includes(element.type)) return undefined;
    if (element.type === 'checkbox') return role === 'switch' ? 'switch' : 'checkbox';
    if (element.type === 'radio') return 'option';
    if (element.type === 'range') return 'slider';
    if (['button', 'submit', 'reset'].includes(element.type)) return 'button';
    return role === 'combobox' ? 'combobox' : 'textbox';
  }
  if (element instanceof HTMLTextAreaElement) return 'textbox';
  if (element instanceof HTMLSelectElement) return 'select';
  if (role === 'combobox') return 'select';
  // A radio in a group is one of the group's options, not a control of its own.
  if (role === 'radio') return element.closest('[role=radiogroup]') ? undefined : 'option';
  if (role) return roleKinds[role];
  if (element instanceof HTMLButtonElement) return element.hasAttribute('aria-pressed') ? 'toggle' : 'button';
  if (element instanceof HTMLAnchorElement) return 'link';
  return undefined;
}

function labelOf(element: HTMLElement, kind: AgentKind) {
  const explicit = referenced(element, 'aria-labelledby') || element.getAttribute('aria-label')?.trim();
  if (explicit) return explicit;
  const id = element.id && CSS.escape(element.id);
  const label = (id && element.ownerDocument.querySelector(`label[for="${id}"]`)) || element.closest('label');
  if (label) return text(label);
  if (named.has(kind)) return text(element) || element.getAttribute('title')?.trim() || '';
  return element.getAttribute('placeholder')?.trim() || element.getAttribute('title')?.trim() || '';
}

function sectionOf(element: HTMLElement) {
  for (
    let parent = element.parentElement?.closest(sections);
    parent;
    parent = parent.parentElement?.closest(sections)
  ) {
    const name =
      referenced(parent, 'aria-labelledby') ||
      parent.getAttribute('aria-label')?.trim() ||
      text(parent.querySelector(':scope > legend'));
    if (name) return name;
  }
  return undefined;
}

/** Base UI keeps the form value of a custom control in a hidden input next to it, and listens to it for autofill. */
function proxyOf(element: HTMLElement, kind: AgentKind) {
  if (element instanceof HTMLInputElement) return element;
  if (kind === 'select') {
    const input = element.id ? element.ownerDocument.getElementById(`${element.id}-hidden-input`) : null;
    return input instanceof HTMLInputElement ? input : undefined;
  }
  const next = element.nextElementSibling;
  return next instanceof HTMLInputElement && next.getAttribute('aria-hidden') === 'true' ? next : undefined;
}

function radios(group: HTMLElement) {
  return Array.from(group.querySelectorAll<HTMLElement>('[role=radio]')).filter((radio) => !radio.closest(hidden));
}

function checked(element: HTMLElement) {
  if (element instanceof HTMLInputElement) return element.checked;
  return element.getAttribute('aria-checked') === 'true' || element.getAttribute('aria-selected') === 'true';
}

function describe(element: HTMLElement, kind: AgentKind): Omit<AgentNode, 'ref'> {
  const node: Omit<AgentNode, 'ref'> = { kind, label: labelOf(element, kind), actions: ['press'] };
  const slot = element.getAttribute('data-slot');
  if (slot) node.component = slot;
  const section = sectionOf(element);
  if (section && section !== node.label) node.section = section;

  if (element instanceof HTMLInputElement && kind === 'slider') {
    node.value = Number(element.value);
    node.min = Number(element.min || 0);
    node.max = Number(element.max || 100);
    node.step = Number(element.step || 1);
    node.actions = ['setValue'];
  } else if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    if (kind === 'textbox' || kind === 'combobox') {
      if (element.type !== 'password') node.value = element.value;
      node.actions = ['setValue', 'clear'];
    } else if (kind === 'button') {
      node.label ||= element.value;
    } else {
      node.value = checked(element);
      node.actions = kind === 'option' ? ['press'] : ['setChecked'];
    }
  } else if (element instanceof HTMLSelectElement) {
    node.value = element.selectedOptions[0]?.label ?? '';
    node.options = Array.from(element.options, (option) => option.label);
    node.actions = ['setValue'];
  } else if (kind === 'select') {
    const value = element.querySelector('[data-slot=select-value]') ?? element;
    node.value = element.hasAttribute('data-placeholder') ? '' : text(value);
    const list = element.getAttribute('aria-controls');
    const options = list ? element.ownerDocument.getElementById(list)?.querySelectorAll('[role=option]') : undefined;
    if (options?.length) node.options = Array.from(options, text);
    node.actions = proxyOf(element, kind) ? ['setValue', 'press'] : ['press'];
  } else if (kind === 'radiogroup') {
    const items = radios(element);
    node.options = items.map((radio) => labelOf(radio, 'option'));
    node.value = node.options[items.findIndex(checked)] ?? '';
    node.actions = ['setValue'];
  } else if (kind === 'checkbox' || kind === 'switch') {
    node.value = checked(element);
    node.actions = ['setChecked'];
  } else if (kind === 'toggle') {
    node.value = element.getAttribute('aria-pressed') === 'true';
    node.actions = ['setPressed', 'press'];
  } else if (kind === 'tab' || kind === 'option' || element.hasAttribute('aria-checked')) {
    node.value = checked(element);
  }

  const expanded = element.getAttribute('aria-expanded');
  if (expanded) node.expanded = expanded === 'true';
  const description = referenced(element, 'aria-describedby');
  if (description) node.description = description;
  if (has(element, 'disabled', 'aria-disabled', 'data-disabled')) node.disabled = true;
  if (has(element, 'readonly', 'aria-readonly', 'data-readonly')) node.readOnly = true;
  if (has(element, 'required', 'aria-required', 'data-required')) node.required = true;
  if (has(element, 'aria-invalid', 'data-invalid')) node.invalid = true;
  const confirm = element.closest('[data-agent-confirm]')?.getAttribute('data-agent-confirm');
  if (confirm != null) node.confirm = confirm || node.label;
  return node;
}

function collect(root: ParentNode): Entry[] {
  const found: { element: HTMLElement; node: Omit<AgentNode, 'ref'> }[] = [];
  for (const element of root.querySelectorAll<HTMLElement>(candidates)) {
    if (element.closest(hidden) || element.checkVisibility?.() === false) continue;
    const kind = kindOf(element);
    // A button that is not a native one and cannot take focus is a screen reader helper, such as
    // the dismiss control Base UI adds beside a popup.
    if (kind === 'button' && !(element instanceof HTMLButtonElement) && !(element instanceof HTMLInputElement)) {
      if (!element.hasAttribute('tabindex')) continue;
    }
    if (kind) found.push({ element, node: describe(element, kind) });
  }
  // The label is the ref. Controls that share a label are numbered in document order.
  const totals = new Map<string, number>();
  for (const { node } of found) totals.set(node.label || node.kind, (totals.get(node.label || node.kind) ?? 0) + 1);
  const seen = new Map<string, number>();
  return found.map(({ element, node }) => {
    const base = node.label || node.kind;
    const index = (seen.get(base) ?? 0) + 1;
    seen.set(base, index);
    const ref = totals.get(base) === 1 && node.label ? base : `${base} [${index}]`;
    return { element, node: { ref, ...node } };
  });
}

function find(entries: Entry[], ref: string) {
  const exact = entries.find((entry) => entry.node.ref === ref);
  if (exact) return exact;
  const wanted = ref.trim().toLowerCase();
  const matches = entries.filter((entry) => entry.node.label.toLowerCase() === wanted);
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) {
    throw new Error(
      `"${ref}" matches ${matches.length} controls: ${matches.map((entry) => entry.node.ref).join(', ')}.`,
    );
  }
  throw new Error(`No control has the ref "${ref}". Take a new snapshot.`);
}

/** Lets React and Base UI finish the updates an event started. */
function settle() {
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

/**
 * Writes a value the way the browser does, so React sees the change. `typed` marks it as typing, which
 * opens the list of a Combobox; without it the change looks like autofill, which Base UI's hidden inputs accept.
 */
function write(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, value: string, typed = false) {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value')?.set;
  if (setter) setter.call(input, value);
  else input.value = value;
  const inputType = value ? 'insertText' : 'deleteContentBackward';
  input.dispatchEvent(
    typed
      ? new InputEvent('input', { bubbles: true, inputType, data: value || null })
      : new Event('input', { bubbles: true }),
  );
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

/** The events of one mouse click. Base UI opens some popups on `mousedown` and checks how a click began. */
function press(element: HTMLElement) {
  const view = element.ownerDocument.defaultView ?? window;
  const Pointer = view.PointerEvent ?? view.MouseEvent;
  const rect = element.getBoundingClientRect();
  const base = {
    bubbles: true,
    cancelable: true,
    composed: true,
    view,
    detail: 1,
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2,
    pointerId: 1,
    pointerType: 'mouse',
    isPrimary: true,
  };
  const down = { ...base, button: 0, buttons: 1 };
  const up = { ...base, button: 0, buttons: 0 };
  element.dispatchEvent(new Pointer('pointerdown', down));
  element.dispatchEvent(new view.MouseEvent('mousedown', down));
  element.focus({ preventScroll: true });
  element.dispatchEvent(new Pointer('pointerup', up));
  element.dispatchEvent(new view.MouseEvent('mouseup', up));
  element.dispatchEvent(new Pointer('click', up));
}

function same(a: string, b: string) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

async function run(entry: Entry, action: AgentActionName, args: unknown[]) {
  const { element, node } = entry;
  const { kind } = node;
  if (!node.actions.includes(action)) {
    throw new Error(`"${node.ref}" is a ${kind} and has no ${action} action. It has: ${node.actions.join(', ')}.`);
  }
  if (node.disabled) throw new Error(`"${node.ref}" is disabled.`);
  if (node.readOnly && action !== 'press') throw new Error(`"${node.ref}" is read-only.`);

  if (action === 'press') {
    press(element);
    return;
  }

  if (action === 'setChecked' || action === 'setPressed') {
    if (typeof args[0] !== 'boolean') throw new Error(`${action} takes true or false.`);
    if (node.value === args[0]) return;
    // A click on the hidden input is the one path that fires once whether or not a label wraps the control.
    const target = proxyOf(element, kind);
    if (target && target !== element) target.click();
    else press(element);
    await settle();
    if (describe(element, kind).value !== args[0]) throw new Error(`"${node.ref}" did not change.`);
    return;
  }

  const value = action === 'clear' ? '' : args[0];
  if (kind === 'slider') {
    const next = typeof value === 'string' && value.trim() ? Number(value) : value;
    const { min = 0, max = 100 } = node;
    if (typeof next !== 'number' || Number.isNaN(next)) throw new Error('setValue on a slider takes a number.');
    if (next < min || next > max) throw new Error(`"${node.ref}" takes a number from ${min} to ${max}.`);
    write(element as HTMLInputElement, String(next));
    return;
  }
  if (typeof value !== 'string' && typeof value !== 'number') throw new Error(`${action} takes a string.`);
  const wanted = String(value);

  if (kind === 'radiogroup') {
    const radio = radios(element).find((item) => {
      return same(labelOf(item, 'option'), wanted) || same(proxyOf(item, 'option')?.value ?? '', wanted);
    });
    if (!radio) throw new Error(`"${node.ref}" has no option "${wanted}". It has: ${node.options?.join(', ')}.`);
    if (has(radio, 'aria-disabled', 'data-disabled')) throw new Error(`The option "${wanted}" is disabled.`);
    if (!checked(radio)) (proxyOf(radio, 'option') ?? radio).click();
    return;
  }

  if (element instanceof HTMLSelectElement) {
    const option = Array.from(element.options).find((item) => same(item.label, wanted) || same(item.value, wanted));
    if (!option) throw new Error(`"${node.ref}" has no option "${wanted}". It has: ${node.options?.join(', ')}.`);
    write(element, option.value);
    return;
  }

  if (kind === 'select') {
    const input = proxyOf(element, kind);
    if (!input) throw new Error(`"${node.ref}" cannot be set directly. Press it, then press an option.`);
    write(input, wanted);
    await settle();
    await settle();
    const after = describe(element, kind).value;
    if (!same(String(after), wanted) && !same(input.value, wanted)) {
      throw new Error(`"${node.ref}" has no option "${wanted}". Press it and take a snapshot to list its options.`);
    }
    return;
  }

  const input = element as HTMLInputElement | HTMLTextAreaElement;
  input.focus({ preventScroll: true });
  write(input, wanted, true);
}

/** Creates the bridge. Call it in the browser; reading the page is deferred until the first snapshot. */
export function createAgent(options: AgentOptions = {}): Agent {
  const entries = () => collect(options.root ?? document.body);

  function snapshot(filter?: { text?: string }) {
    const nodes = entries().map((entry) => entry.node);
    const wanted = filter?.text?.trim().toLowerCase();
    if (!wanted) return nodes;
    return nodes.filter((node) => `${node.label} ${node.section ?? ''}`.toLowerCase().includes(wanted));
  }

  async function act(input: { steps: AgentStep[] }): Promise<AgentResult> {
    const steps: AgentStepResult[] = [];
    let error: AgentResult['error'];
    for (const [index, step] of input.steps.entries()) {
      try {
        const entry = find(entries(), step.ref);
        const request: AgentRequest = {
          ref: entry.node.ref,
          action: step.action,
          args: step.args ?? [],
          kind: entry.node.kind,
          label: entry.node.label,
          ...(entry.node.confirm != null && { confirm: entry.node.confirm }),
        };
        if (request.confirm != null && !options.allow) throw new Error(`Needs a person: ${request.confirm}`);
        if (options.allow && !(await options.allow(request))) {
          throw new Error(request.confirm != null ? `The person said no to "${request.confirm}".` : 'Not allowed.');
        }
        await run(entry, request.action, request.args);
        await settle();
        const after = entries().find((item) => item.element === entry.element)?.node;
        steps.push({ ref: request.ref, action: request.action, ...(after && { after }) });
      } catch (cause) {
        error = { step: index, message: cause instanceof Error ? cause.message : String(cause) };
        break;
      }
    }
    return { ok: !error, steps, ...(error && { error }), snapshot: snapshot() };
  }

  return { snapshot, act };
}

/** The two tools of the bridge, described for a model. */
export const agentTools = [
  {
    name: 'ui_snapshot',
    description:
      'Lists the controls on the page that can be used now: ref, kind, label, section, value, options and actions. Call it before ui_act, and again after a step opens a dialog, menu or popup.',
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: 'Keep only the controls whose label or section contains this text.' },
      },
    },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
  },
  {
    name: 'ui_act',
    description:
      'Runs steps on controls, in order, and stops at the first that fails. Each step names a ref from ui_snapshot, one of its actions, and args: setValue takes one string (a number for a slider), setChecked and setPressed take true or false, press and clear take none. Returns what ran and a new snapshot.',
    inputSchema: {
      type: 'object',
      properties: {
        steps: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              ref: { type: 'string' },
              action: { type: 'string', enum: ['press', 'setValue', 'clear', 'setChecked', 'setPressed'] },
              args: { type: 'array' },
            },
            required: ['ref', 'action'],
          },
        },
      },
      required: ['steps'],
    },
    annotations: { consequentialHint: true, untrustedContentHint: true },
  },
] as const;

type ModelContext = {
  registerTool?: (tool: object, options?: { signal?: AbortSignal }) => Promise<void> | undefined;
};

/**
 * Registers the bridge as WebMCP tools on `document.modelContext`, for agents built into the browser.
 * Does nothing where the browser has no WebMCP. Returns a function that removes the tools.
 */
export function registerTools(agent: Agent) {
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (typeof context?.registerTool !== 'function') return () => {};
  const controller = new AbortController();
  const handlers = {
    ui_snapshot: async (input: { text?: string }) => agent.snapshot(input),
    ui_act: (input: { steps: AgentStep[] }) => agent.act(input),
  };
  for (const tool of agentTools) {
    const execute = (input: object = {}) => handlers[tool.name](input as never);
    // A second registration of the same name is rejected; the first one keeps working.
    Promise.resolve(context.registerTool({ ...tool, execute }, { signal: controller.signal })).catch(() => {});
  }
  return () => controller.abort();
}

/**
 * Puts the bridge on `window` under `name`, for agents that drive the page from outside
 * with a browser tool that can run JavaScript. Returns a function that removes it.
 */
export function exposeAgent(agent: Agent, name = 'dhatuAgent') {
  const target = window as unknown as Record<string, unknown>;
  target[name] = agent;
  return () => {
    if (target[name] === agent) delete target[name];
  };
}

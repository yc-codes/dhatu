---
name: dhatu
description: Build React interfaces with Dhatu, a shadcn-compatible component registry on Base UI and Tailwind CSS v4. Use when a project has the @dhatu registry in components.json, imports Dhatu components from its ui folder, or the user asks for a screen, form or component built with Dhatu.
---

# Dhatu

Dhatu components are copied into the project as source with the shadcn CLI. The installed file is the source of truth for a component's props. The docs are the source of truth for how to compose it.

Docs origin: `https://dhatu-9y2.pages.dev`

## 1. Find the component

Do not write an import from memory. Read the page first.

- `/llms.txt` lists every docs page with a one-line description.
- Add `.md` to any docs URL for its Markdown, with the example code inlined: `/docs/components/select.md`.
- `/r/registry.json` lists every installable item. `/r/<name>.json` has one item's source, npm dependencies and registry dependencies.
- `/studio.json` lists installable designs, their default imports and templates. For a Studio board link, look up the comma-separated design IDs from `board` in order. See `/docs/studio.md` for the export workflow.
- `/llms-full.txt` is every page in one file. Fetch it only when a task spans many components.

Each component page has the same sections: Installation, Usage, Anatomy (every part, as a JSX tree), examples, Guidelines, and API with a Styling hooks table. In the Markdown, a line starting `Try it:` after an example says what to do in it and what should happen. Use those lines to check the behaviour of what you build.

## 2. Install it

Check `components.json` for the `@dhatu` registry. If it is missing, add it:

```bash
bunx shadcn@latest registry add '@dhatu=https://dhatu-9y2.pages.dev/r/{name}.json'
```

Then install by name. Use the project's package runner (`bunx`, `pnpm dlx`, `npx`).

```bash
bunx shadcn@latest add @dhatu/field @dhatu/input @dhatu/button
```

Before installing, look in the project's ui folder. If a file with the same name exists and is not Dhatu's, the CLI will ask to replace it. Stop and ask the user, because Dhatu's props differ from shadcn/ui's.

Import from the alias in `components.json`, usually `@/components/ui/<name>`.

## 3. Compose

- Start with a Dhatu component before writing new markup.
- Button has two independent axes: `variant` for emphasis (`solid`, `soft`, `outline`, `ghost`, `link`) and `intent` for meaning (`primary`, `neutral`, `destructive`, `success`). Give each view one solid primary button. Badge uses the same two axes.
- Pass `loading` to Button while its action runs. Do not add a spinner by hand.
- Style a navigation link with `buttonVariants()`. Do not put a link inside a Button.
- Compose a trigger with `render`, so one element handles focus and activation:

  ```tsx
  <DialogTrigger render={<Button />}>New appointment</DialogTrigger>
  ```

  Never nest a Button inside a trigger.
- Wrap each Input, Textarea and Select in a Field with a FieldLabel. Field wires the label, description and error, so leave out `id`, `htmlFor` and `aria-describedby`.
- Label a Checkbox or Switch by wrapping it in a label. Use Checkbox in a form and Switch for a setting that applies at once.
- Give every Dialog a DialogTitle, and every icon-only button an `aria-label`.
- Keyboard handling, focus management and ARIA come from Base UI. Do not reimplement them.

## 4. Style

- Use semantic tokens: `bg-primary`, `text-muted-foreground`, `border-border`. No raw colours (`bg-blue-500`, hex values) and no `dark:` colour overrides. The tokens already change in dark mode.
- Change one instance with `className`. It is merged after the component's own classes.
- Target a part from a parent with its `data-slot`, and a state with a data attribute: `data-disabled`, `data-pressed`, `data-popup-open`, `data-highlighted`, `data-selected`, `data-invalid`. The names are in the Styling hooks table on each page.
- Text sizes come from `typography` and `typeScale` in `@/lib/foundations`, and spacing from `gap-field-gap`, `gap-form-gap` and `gap-section-gap`. Read `/docs/foundations.md` before laying out a form or a page.
- Change the look of the whole library with a theme token, not by editing each component. Read `/docs/theming.md`.

## 5. Check

- Tab through the screen. Every control is reachable and shows a focus ring.
- Clicking a field label focuses its control.
- The screen reads correctly in light and dark.
- The project's typecheck and lint pass.

## Checking a screen in the browser

If the project has `@/lib/agent` (install it with `@dhatu/agent`) and exposes it with `exposeAgent`, drive the page through it instead of clicking. Evaluate these in the page with your browser tool:

```js
window.dhatuAgent.snapshot()
await window.dhatuAgent.act({ steps: [{ ref: 'Project name', action: 'setValue', args: ['Atlas'] }] })
```

`snapshot()` lists every control with its `ref`, `kind`, `label`, `value` and `actions`. `act()` runs steps in order, stops at the first failure, and returns a new snapshot. A control listed without a label is missing its accessible name; fix that in the code. Read `/docs/agent-bridge.md` for the actions of each kind of control.

## When a component looks wrong

1. Read the installed file in the project's ui folder. It may have been edited locally, or be older than the docs. Reinstalling shows a diff before it overwrites.
2. If the registry source itself is at fault, work around it in the project so the task can finish, and tell the user what you worked around.
3. Offer to report it at `https://github.com/yc-codes/dhatu/issues`. Search the existing issues first, and show the user the issue text before posting it.

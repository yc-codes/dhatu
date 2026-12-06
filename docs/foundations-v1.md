# Dhatu application foundations

Implementation brief for the first application design-system release. The bookings workspace is the first consumer. The second consumer is an incident queue with live updates and bulk actions. It tests different pressures from a bookings form.

## Baseline

The working registry has 63 UI items, one bookings block, six full palettes, and a separate extension-token item. Components install into existing shadcn projects. The registry build generates the site stylesheet. The public Markdown examples rewrite imports to consumer paths.

| Existing decision                                                                                                                  | First migration                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button, Input, and Select repeat heights of 8, 9, and 11 spacing units.                                                            | Define small, medium, and large control sizes in one place. Retain the current dimensions at default density and check input, trigger, and button together in one toolbar. |
| Field labels use small medium-weight text. Help and error messages use small regular text. Dialog titles use larger semibold text. | Name the roles and give each a size, line height, weight, and intended use. Preserve heading levels and native label relationships.                                        |
| Density presets change the base spacing unit.                                                                                      | Check what shrinks at each density, including icon buttons, touch targets, row padding, and gaps. Keep text readable when a user increases their default font size.        |
| A component can install extension tokens without installing a Dhatu palette.                                                       | Verify typography and layout defaults on an existing shadcn theme and in an app with the full Dhatu theme installed. Preserve consumer colors and fonts.                   |

## Three reproducible gaps

These observations come from the local production build in Chromium with the current bookings example. They establish a baseline for implementation.

1. **Focus after a row disappears.** Filter bookings to December 10, open Mira Shah by keyboard, move her booking to December 11, then save. Two rows remain and focus lands on the document body. When the edited row survives, the existing drawer already restores focus. For a departing row, use Base UI's supported return-focus mechanism and a stable workspace target. Verify the active filter remains and announce that the booking moved outside it.
2. **Scope across a portal.** Override the primary token on the workspace section and open its drawer. The drawer inherits the page's primary token. Establish an overlay-container convention for embedded workspaces. Check nested selects, focus containment, clipping, stacking, and scroll lock with two differently themed workspaces on one page.
3. **Ambiguous dates.** In an English (UK) browser, the example shows December 10 as `12/10`. Keep the date-only value in its ISO form for editing and sorting. Format its display with the chosen locale. Define whether a session represents a local studio time or an instant before adding time-zone conversion.

## First implementation slice

1. Establish two consumer fixtures first. Install Data Table and Drawer into a stock shadcn app with an existing brand, then render two differently themed workspaces together. Preserve consumer tokens, align the portaled overlay with its workspace, and test both keyboard return paths. Use the three baseline cases above as regression cases.
2. Introduce semantic type roles for caption, label, compact body, body, section title, and page title. Start with the existing label and compact-body metrics. Prototype section and page headings on an actual list and detail page before fixing their sizes. Put token definitions in the registry and regenerate the stylesheet.
3. Apply the roles to Field, Button, Input, Select, and the bookings workspace. Specify gaps for a label and control, adjacent fields, page sections, and outer gutters. Document which values respond to density. Preserve existing component props and aliases.
4. Exercise a complete edit, failed save, retry, and row departure in a small application shell. Add one detail route and one settings route. Preserve the list query and focus across navigation. Then try an incident queue with incoming updates, bulk selection, and records leaving the current view. Promote a shared layout primitive when both applications use it.

## Release evidence

| Check                | Passing result                                                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Consumer install     | Install the block into a fresh project and a project with an existing theme. Both typecheck. The existing project's brand overrides survive.                                                                       |
| Keyboard             | Tab to a booking, open it, submit a conflicting time, correct it, and save. Verify focus and feedback both when the row stays and when it leaves the filter.                                                       |
| Assistive technology | Record a VoiceOver/Safari and NVDA/Firefox pass for the core edit flow. Check the field name, error, dialog title, sort direction, and save announcement. Record manual results separately from automated results. |
| Visual preferences   | Exercise light, dark, forced colors, reduced motion, enlarged text, and a narrow viewport. Focus remains visible and the action needed to finish the workflow is reachable.                                        |
| Localization         | Compare US and UK date displays, a long translated label, Arabic RTL navigation, and an input containing mixed-direction text. Check ordering and overlays alongside copy.                                         |
| Agent and human docs | A developer or agent can find the pattern, install it, identify the persistence callback, and build the second screen from published docs. Test the same example through the page and its Markdown response.       |

## Implementation entry points

- [Registry definitions](../apps/www/registry.json) drive [token generation](../apps/www/scripts/build-tokens.ts). Cover both generated site CSS and a clean consumer install. A token available only in the docs build can hide a broken installation.
- [Preset generation](../apps/www/src/lib/presets.ts) supplies the theme builder's exported CSS. Check that changing palette, font, or density preserves the new role definitions.
- [Field](../apps/www/registry/dhatu/ui/field.tsx) and [Input](../apps/www/registry/dhatu/ui/input.tsx) are the smallest place to test type and spacing roles together. Use one labeled field with help, error, and disabled examples.
- [Bookings Workspace](../apps/www/registry/dhatu/blocks/bookings-workspace.tsx) currently owns each drawer inside its row. Prototype keeping the drawer mounted at workspace level with Base UI's detached triggers and `finalFocus` before extracting a reusable edit pattern.
- [Drawer](../apps/www/registry/dhatu/ui/drawer.tsx) owns the portal. Base UI exposes `Drawer.Portal.container`; evaluate forwarding that capability before introducing an application-wide theme provider.
- [Markdown example generation](../apps/www/src/lib/examples.ts) and the [agent guide](../apps/www/content/docs/agents.mdx) are the existing paths for publishing the conventions consumers need.

## External review and decisions

Gemini 4 Neon reviewed the brief in AI Studio. Its URL context reached the repository landing page and README. Its review of the local bookings example and registry behavior relied on the supplied description.

- Test an ordinary consumer install before migrating component typography. Dhatu already offers separate palette and extension-token items. Protect that behavior with a real install fixture; add a token alias only for a demonstrated missing role.
- Distribute small compositions proven in two applications. Keep full-page layouts as reference screens while routing, data fetching, and permission conventions are still changing.
- Exercise one cold-start agent task using the published Markdown and registry. Give it a filtered list with an edit drawer, then check imports, typechecking, focus recovery, and preservation of the consumer's theme. Generate role references from the registry where possible.
- Include translated copy expanded by roughly 40 percent at narrow widths and test directional navigation icons in RTL. Keep manual assistive-technology results distinct from automated checks. This preparation reproduced the baseline issues in Chromium; Firefox and screen-reader verification are outstanding.

## First implementation results

The bookings workspace now uses one drawer per workspace, including when editing removes its trigger from the current results. Successful saves give visible and announced feedback. The date filter and drawer portal into the workspace's own scope. Display dates use the browser or application locale and retain their studio calendar day across time zones.

The Chromium regression flow covers preserving the active date filter, closing by keyboard, focus recovery after a row disappears, and inheritance of workspace color and RTL direction. Component tests also mount two workspaces with separate locales. The consumer install check typechecked the generated files in fresh and branded projects and preserved the branded project's primary colors and font. The reference workspace now connects the bookings list, booking detail, display preferences, and an incident queue. The queue exercises selection by ID while simulated records arrive. The foundations registry item supplies six type roles. Field, Input, Button, and Select use shared type or spacing tokens, and every full palette exports the same defaults.

In Safari on macOS, native accessibility focus moved from the named guest edit button to the named drawer, into the date field, and back to the original button on Escape. Spoken output could not be captured, so the VoiceOver announcement checks are still open. NVDA with Firefox remains unverified because no Windows test session was available.

---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=245-3518&m=dev
palette_hash: 045443f193593a43b70ffd72861daeabe60adda6f74364c78b9a4ae06e1d8694
content_hash: abca2a406b3b65770f3dd205298b0946d9f44c6bc26cce9159d95c2a17258071
open_questions: 0
---
# Student color role proposal

Color and text plans do not carry the component plan's `source_kind` / `source_ref`. This header uses only the template's keys. `source_url` is the imported node link (one of the `nodes` in `.ds/figma-variables.json`), not a bare file link. Revision 3 points it at the newest imported node, because `scripts/figma-tokens.mjs` writes the newest import's `file_key` and merges both node lists, and the validator requires `source_url` to belong to that file key.

Typography keeps the starter defaults. No typography plan and no extra steps unless the student asks for a change.

Student Figma file / node / time of read:
- Import 1 — file `bZ6RbgXG6IFZ9uZGznmaOl` (Airbnb UI Kit, Community), node `232:1780` (section "Cards"), run 2026-12-09. Result: 9 colors + 1 non-color layout value; sample colors removed.
- Import 2 — file `kzK9A4WHeQOLS4GrcVWNeG` (Redesign-Airbnb-UI-Kit), node `245:3518`, run 2026-12-09. Result: 15 values added, none changed, 8 kept. The palette is now **20 color primitives** and **60 layout tokens**; both nodes are kept in `.ds/figma-variables.json`.
- Converted: `elevation-03` → `--shadow-elevation-03: 0px 6px 16px 0px #0000001F`.
- Not received: Figma sent no value for `Gradient 01`, `Gradient 02` or `Gradient 03`, so no gradient token exists. Gradients must come from a part's own design read.
- Text styles: 9 Figma text styles are now generated as `--text-type-*` / `--font-type-*` / `--font-weight-type-*` / `--tracking-type-*` layout tokens. Import 2 added `Body Copy/12pt Regular` (12px / 400) and `Body Copy/18pt Semibold` (18px / 590). The starter text roles `--text-body-1`, `--text-body-2` and `--text-title` are unchanged, so no typography plan is needed. They are visible in Storybook → Foundation → Typography.
- Node column convention used below: a primitive first brought in by import 1 keeps node `232:1780`; a primitive added by import 2 carries node `245:3518`. Both are in the imported node list, which is what the validator checks.

Basis for the role choices, and the question the student has to decide:
- Figma declared **no** semantic tier for these variables (no `Semantic/` collection, no `semantic/` name prefix), so every mapping below is an **AI proposal**, not a Figma declaration. The student accepted the revision 3 proposal in chat, so `open_questions` is 0; the answer is recorded in Q&A.
- Proposal basis: the Airbnb variable names themselves (`Shade`, `Neutral 01…08`, `Primary 01/02`, `Accent 01/02`, `Error 01/02`, `Link`, `Discounts`) and the standard Airbnb usage of each step.
- What revision 3 changes and why. Import 2 supplied three colors that revision 2 had to approximate, so four roles move:
  - `danger` moves from `Primary 02` #FF385C to `Error 02` #C13515 — a real error red now exists, which ends the danger/primary collision and lifts contrast on white from 3.52:1 to 5.58:1.
  - `info` moves from `Neutral 07` #717171 to `Link` #004CC4 — a real blue now exists, and info is conventionally blue. Contrast on white rises from 4.88:1 to 7.42:1.
  - `primary-hover` and `primary-active` move from `Primary 02` #FF385C to `Accent 02` #D03660, the darker brand step Airbnb's primary gradient runs toward. `Primary 01` #F6475F was rejected because it is not darker: its relative luminance (0.2493) is effectively identical to `Primary 02` (0.2477). `on-primary` on the new hover/active rises from 3.52:1 to 4.80:1, which passes.
  - The other 12 roles are unchanged, so `text`, `text-secondary`, `text-disabled`, `border`, `bg`, `surface` and `surface-raised` keep the exact values the approved `ListingCard` part already binds to.
- Gaps that remain, stated plainly:
  - **No amber exists in either import**, so `warning` can still only repeat `Primary 02` #FF385C. Add an amber variable in Figma and re-run the import to fix it.
  - `Gradient 01`, `02` and `03` have no values, so the true Airbnb primary hover (a gradient) cannot be reproduced. `Accent 02` is the closest imported solid step, not a substitute for the gradient.
  - `Shade 02 - 5%` and `Shade 02 - 30%` both reach `src/tokens/tokens.css` as solid `#222222`; the generator dropped their alpha. Neither can be used as a translucent overlay from the token layer. This is why the approved `ListingCard` reproduces its 30% heart fill with the SVG's own `fill-opacity` attribute instead.

Colors with no role, kept as raw primitives exactly as imported. The role list is fixed at 16 by `scripts/lib/student-palette.mjs`, so these cannot become rows; they stay available as `--color-*` primitives:

| Primitive | Value | What it is in the Airbnb kit |
|---|---|---|
| accent-01 | #F6D7DF | pale brand tint, used for soft accent fills |
| error-01 | #FEF8F6 | pale error surface tint, the background behind `Error 02` text |
| neutral-01 | #F7F7F7 | lightest neutral, an app-shell or page background step |
| neutral-02 | #EBEBEB | light neutral divider step |
| neutral-04 | #D3D3D3 | neutral step between `border` and `Neutral 05` |
| neutral-05 | #C2C2C2 | neutral step just above `text-disabled` |
| primary-01 | #F6475F | lighter brand step, same luminance as `Primary 02` |
| shade-02-5 | #222222 | 5% alpha overlay; alpha dropped by the generator |
| shade-02-30 | #222222 | 30% alpha overlay; alpha dropped by the generator |

Note for the student: guard rule G1 bars component CSS from referencing a primitive directly, so these nine colors are usable today only through a semantic role or by an explicit exception. If a part needs one of them, that is a new question, not something to solve silently.

Roles already declared in Figma are not repeated in the table below.
Primitive names and values in the table come from the student token calculation (`src/tokens/tokens.css`). Roles sharing one primitive each give their own reason.
The node column holds the imported Figma node number, not a variable id.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 232:1780 | #FFFFFF | Unchanged from revision 2. Airbnb page background is white. `Neutral 01` #F7F7F7 is now available as a primitive if an app-shell background is ever wanted, but nothing in the student's designs asks for it. |
| surface | shade-01 | 232:1780 | #FFFFFF | Unchanged. Card and panel surfaces are white, separated from the page by `Elevation 03` rather than by a second surface color. The approved `ListingCard` binds its white icon strokes here. |
| surface-raised | shade-01 | 232:1780 | #FFFFFF | Unchanged. No primitive is lighter than white, so a raised surface repeats `Shade 01` and is lifted with `--shadow-elevation-03`. |
| border | neutral-03 | 232:1780 | #DDDDDD | Unchanged. `Neutral 03` is the Airbnb hairline step used for card and input outlines. The approved `ListingCard` binds its inactive photo dots here. |
| border-strong | neutral-07 | 232:1780 | #717171 | Unchanged value. Airbnb's emphasized outline step. `Neutral 04` #D3D3D3 and `Neutral 05` #C2C2C2 are now available and would give a softer strong border, but changing it would move every consumer for no design evidence, so it stays. |
| text | shade-02 | 232:1780 | #222222 | Unchanged. `Shade 02` is Airbnb's standard body and heading text color. |
| text-secondary | neutral-08 | 232:1780 | #5E5E5E | Unchanged from revision 2, which set it from the student's own Figma (`Redesign-Airbnb-UI-Kit`, node 238:2494, layers 238:2501 and 238:2502). Keeping it means the approved `ListingCard` meta lines stay exact. |
| text-disabled | neutral-06 | 232:1780 | #B0B0B0 | Unchanged. `Neutral 06` is the lightest neutral step below the border color. Disabled text is exempt from the 4.5:1 rule. The approved `ListingCard` also binds its photo placeholder here, so keeping the value keeps that part exact. |
| primary | primary-02 | 232:1780 | #FF385C | Unchanged. `Primary 02` is the Airbnb brand action color (Rausch). |
| primary-hover | accent-02 | 245:3518 | #D03660 | Revision 3. `Accent 02` is the darker brand step that Airbnb's primary gradient runs toward, and it is the only imported color darker than `Primary 02`. `Primary 01` #F6475F was rejected because its luminance is effectively identical to `Primary 02`. The true hover is `Gradient 01`/`02`, for which Figma sent no value. White on #D03660 measures 4.80:1 and passes, against 3.52:1 for the revision 2 value. |
| primary-active | accent-02 | 245:3518 | #D03660 | Revision 3. Same evidence as `primary-hover`. No third brand step was imported, so pressed repeats the hover step rather than inventing a darker color. |
| on-primary | shade-01 | 232:1780 | #FFFFFF | Unchanged. Airbnb puts white labels on `Primary 02`. White on #FF385C measures 3.52:1, which passes 3:1 for large text and UI components but not 4.5:1 for small text; the kit never adjusts a color automatically, so the warning is reported and left. |
| danger | error-02 | 245:3518 | #C13515 | Revision 3. `Error 02` is a real error red, imported by name from the student's Figma. It ends the revision 2 collision where danger, warning and primary were all #FF385C, and contrast on white rises from 3.52:1 to 5.58:1. Its pale partner `Error 01` #FEF8F6 stays a primitive because there is no subtle-danger role. |
| success | discounts | 232:1780 | #008A05 | Unchanged. `Discounts` is the only green in either import and carries Airbnb's positive and price-drop meaning. |
| warning | primary-02 | 232:1780 | #FF385C | Unchanged, still a gap. Neither import contains an amber. `Primary 02` remains the only alert-colored primitive, so warning repeats it rather than falling back to a neutral that would not read as a warning. Add an amber Figma variable and re-run the import for a distinct warning color. |
| info | link | 245:3518 | #004CC4 | Revision 3. `Link` is a real blue imported by name from the student's Figma, and info is conventionally blue. Contrast on white rises from 4.88:1 to 7.42:1, and white text on it (used by `Tag`'s info variant) is 7.42:1. There is no `link` role in the fixed list of 16, so this is the only place the blue can live; the raw `--color-link` primitive also stays available. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 6.48:1 | pass |
| text-secondary | surface | 6.48:1 | pass |
| text-secondary | surface-raised | 6.48:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.17:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.17:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 4.80:1 | pass |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 3.52:1 | warning |
| warning | surface | 3.52:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Q&A

- Q: Use the proposed role → color mappings above? → A: "Option 1, but keep the kit's default amber for warning. Info can use the gray. Only map roles my Card actually uses: background, text, secondary text, border, and danger for the heart icon." (AI proposal, chosen in chat)
- Q: Which color should the warning role use, given that the imported palette has no amber? → A: warning = primary-02 #FF385C (chosen in chat)
- Q: The two secondary lines in Figma node 238:2494 are #5E5E5E, but revision 1 mapped `text-secondary` to #717171 and `info` to #5E5E5E. How should the exact value be bound? → A: "Token plan revision 2: swap them" — `text-secondary` → neutral-08 #5E5E5E, `info` → neutral-07 #717171 (chosen in chat)
- Q: Revision 3, after importing node 245:3518. Use the four role moves above — `danger` → error-02 #C13515, `info` → link #004CC4, `primary-hover` and `primary-active` → accent-02 #D03660 — with the other 12 roles unchanged? → A: "Use these roles" — all four moves accepted as proposed, the other 12 roles unchanged (AI proposal, chosen in chat)

How the first answer was applied:
- `info = neutral-08` #5E5E5E — accepted as proposed at the time; superseded by revision 2 and again by revision 3.
- `warning` — the requested "kit's default amber" is not available: the Figma import removed the sample colors, and the plan validator accepts only primitives that came from the student's Figma. Inventing a variable or picking a nearest color is not allowed. Asked again as its own question; the student then chose `primary-02` #FF385C. Neither import has added an amber since, so revision 3 keeps that choice.
- "Only map roles my Card actually uses" — not applicable. `missingStudentRoles` in `scripts/lib/student-palette.mjs` requires all 16 standard roles to exist, or `pnpm ds:tokens` fails with BLOCKED_INPUT and no component can be built. All 16 rows stay. Mapping a role does not make a part use it: each part's CSS references only the roles its own Figma design shows.
- "danger for the heart icon" — resolved in the ListingCard component plan, not here. The Figma heart in node 238:2494 is #222222 at 30% opacity with a white stroke, and the student chose to build it exactly as drawn, so `ListingCard` does not reference `--color-danger` at all. Revision 3 changing `danger` therefore has no effect on that part.

Revision 2 impact, from a read-only search of `src/` for the two role names (R07: report the affected parts, do not touch unrelated ones):
- `--color-text-secondary` changed from #717171 to #5E5E5E (darker). Referenced by the student's adopted parts `src/components/Text/Text.css` (`.ds-text--secondary`) and `src/components/Icon/Icon.css` (`.ds-icon--secondary`), by `Icon.stories.tsx`, by `src/docs/foundation/Elevation.stories.tsx`, and by these starter sample parts: CodeSnippet, TreeView, FileUploader, Dropdown, DatePicker, ContentSwitcher, Toggletip, ContainedList, Breadcrumb, Accordion, ComboBox, NumberInput, Toggle, RadioButton, Notification, MultiSelect, Modal, TimePicker, ProgressIndicator, Loading, Tabs, Tile, ProgressBar, StructuredList, InlineLoading, TextInput, Slider, Textarea, OverflowMenu, Pagination, Select, Search.
- `--color-info` changed from #5E5E5E to #717171 (lighter). Referenced by `Badge.css`, `Notification.css` and `Tag.css`.

Revision 3 impact, from a read-only search of `src/` for the four role names that move. No component file is edited by this revision; every consumer picks the new value up when `pnpm ds:apply-token-plan` regenerates `src/tokens/tokens.css`:
- `--color-danger` #FF385C → #C13515 (darker red). Referenced by InlineLoading, FileUploader (error status and remove hover), IconButton (danger background), Dropdown, ComboBox, DatePicker, Checkbox (invalid outline and message), ProgressIndicator (error step), TimePicker, ProgressBar (error fill and help), Notification (danger background and left border), MultiSelect, TextInput, OverflowMenu (danger item), Modal (danger top border), Textarea, NumberInput, Tag (danger background with white text), Slider, Badge (danger background), Select. All of these are error and invalid states, which is what `Error 02` is for. White on #C13515 is 5.58:1, so `Tag`'s danger variant improves.
- `--color-info` #717171 → #004CC4 (gray to blue). Referenced by `Badge.css` (info background), `Notification.css` (info background, mark and left border) and `Tag.css` (`.ds-tag--info` background with `--color-on-primary` text). White on #004CC4 is 7.42:1. This is the largest visual change in the revision: those three info treatments go from neutral gray to blue.
- `--color-primary-hover` and `--color-primary-active` #FF385C → #D03660. Referenced by `Button.css` (`.ds-button--primary:hover` and `:active`), `IconButton.css` (the same two states) and `Toggle.css` (background). **Also `Link.css`, which uses `--color-primary-hover` for the link color and `--color-primary-active` for its active state** — so links would shift from #FF385C to #D03660. That is a side effect of the kit's `Link` sample binding its color to a hover role, not a decision this plan makes about links. The newly imported `--color-link` #004CC4 primitive is available if the student later wants `Link` to use a real link color, but changing `Link.css` is a separate component task and is not done here.
- Parts not affected: `ListingCard` binds only `--color-text`, `--color-text-secondary`, `--color-text-disabled`, `--color-surface` and `--color-border`, none of which moves, so the approved part stays pixel-exact.

## Student review

- Student decisions and the reasons for them: recorded in Q&A above once answered in chat.
- `open_questions` is reduced to 0 only after the student's real answer is recorded here. The AI does not answer for the student and does not delete the question.
- `pnpm ds:apply-token-plan --prepare` fixes the contrast table and the hashes. That command does not approve anything.
- Questions are asked with `ask_user_question`; answers are recorded here by the AI as `Q: … → A: … (chosen in chat)`. After prepare, the AI summarizes role → color in chat and asks "Approve revision N" / "Change something". Only after the student picks approval does the AI write the single `status: approved` line and run `pnpm ds:apply-token-plan`. The student is never asked to open or edit this file, and no JSON is edited directly.
- Content changes after approval need a new revision and a new review. The AI never writes `approved` without the student's approval choice.

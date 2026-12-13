---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=208-3237&m=dev
facts_complete: true
open_questions: 0
---

# Accordion implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: one part, `component: Accordion`, in its own plan file `docs/plans/components/Accordion.md`. The hook resolved node `208:3237` to the existing component `Accordion` — "The requested part (or the only group that owns the variants) matches an existing component name" — so the existing part is updated in place. No wrapper component is created (C03, R05).

Scope: no `scope_nodes` line, so both variants the hook read are in scope: `208:3236` State=Open (628×242) and `208:3235` State=Closed (628×50).

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task E — map the Figma `Accordion` set onto the existing `Accordion` part. Standing constraints: verify and report the set name first, update the existing part in place with no new wrapper, reuse existing props and add new ones only where Figma facts require them, real component state and keyboard accessibility for open and closed, a Focus story only if Figma defines focus, no cleanup, no refactor outside this part, no work outside this set, checks once at the end.
- Name verification, reported before planning: the hook printed `## Target: Accordion · code name Accordion` and confirmed the part name matches an existing component. The label and the part match, so the task proceeded.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, node `208:3237`, pre-read by the prompt hook on 2026-12-11, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-208-3237.json`. Facts read from `facts-…-208-3237.md` plus the named variant file `208-3235` for State=Closed. The AI called no Figma design tool and ran no `curl`, because both asset SVG bodies were inlined in the facts file.
- Import and tokens: **no import was run.** The hook did not request one, and the three colors this node uses — `Shade 02` #222222, `Neutral 07` #717171 and `Neutral 04` #D3D3D3 — are all already in the palette from earlier imports. So the palette is unchanged at 20 colors, `docs/plans/tokens.md` revision 3 is untouched, and **no typography re-approval is needed**, contrary to the standing expectation the student set. There is no gradient in this node.
- Commands: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Node 208:3237 has exactly two variants, `State=Open` (628×242) and `State=Closed` (628×50). Each is one titled row with a chevron, an optional content block, and a full-width 628 divider below. The existing `Accordion` already implements the WAI-ARIA accordion pattern over an `items` array. | A disclosure widget: a titled button that shows or hides its panel. The Figma node shows one item; the existing part renders a stack of them, which is the same part at a different count, not a different role. | Confirmed by the student's Task E instruction and the hook's mapping |
| 누를 수 있는 영역 | The `title / chevron` row (208:3151 open, 208:3144 closed) spans the full 628 width and holds the title and the 16×16 chevron. The content block and the divider are not pressable. | The whole title row is the trigger, which is what the existing part already renders as a native `button`. | Confirmed |
| 클릭/선택/열림 동작 | Figma defines two states, Open and Closed, and nothing else. No prototype interaction was read. | Clicking the trigger toggles that item's panel, using the existing real component state (`useState` over `defaultOpen`). No `state` prop is created, per R02 and the `ai:check` rule against one. | Confirmed by the student: real component state, keyboard accessible |
| 키보드·포커스 범위 | No Focus variant exists in this set — only Open and Closed. The existing trigger is a native `button`, so Enter and Space work, and the part already adds ArrowUp, ArrowDown, Home and End between titles. | Keyboard behavior is unchanged. No Focus story is added, because the required Focus story is gated on Figma declaring a focus state and it does not. The existing `:focus-visible` outline rule is left byte-identical. | Confirmed by the student: a Focus story only if Figma defines focus |
| disabled 동작 | No Disabled variant exists in this set. | The existing `disabled` and `item.disabled` behavior and styling are left byte-identical. Nothing is invented. | Confirmed by absence in the source |
| hover 동작 | No Hover variant exists in this set. The current CSS adds a `--color-surface-raised` background on trigger hover. | Kept exactly as today, on the same reasoning the student applied to `Link`: Figma is silent, the behavior already exists, and removing it would leave no pointer feedback. | AI interpretation carried from the Link decision, surfaced for the student at approval |

## 3. 기존 부품과 변경 범위

- Existing component: `src/components/Accordion/`. `Accordion.tsx` exports `AccordionSize`, `AccordionAlign`, `AccordionItem`, `AccordionProps` and a `forwardRef` component with real open state, `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby` and arrow-key navigation. `Accordion.css` styles the root, item, heading, trigger, title, chevron, panel and content, with `sm` and `lg` padding overrides and a reduced-motion guard.
- Public import: `src/components/Accordion/index.ts`. **No exported name and no prop signature changes**, so no call site breaks and `index.ts` is not edited.
- Files to change: `Accordion.tsx` (the chevron path, and one modifier class on the item so the open-state spacing has a hook), `Accordion.css` (the base metrics, colors and the removal of the chevron rotation), `Accordion.stories.tsx` (add Open and Closed stories, and add the play functions the kit's checks require).
- `Accordion.figma.tsx` is untouched: Code Connect files carry the generator marker and C11 forbids writing that marker by hand.
- Pre-existing check debt found while reading, and fixed as part of this task because the required checks cannot pass without it: `Accordion.tsx` renders a `button`, so `componentQualityProblems` requires a story that uses `userEvent.click` and asserts a callback was called, and no current story does; and `ai:verify` requires a play function on any story named exactly `Disabled`, which the existing `Disabled` story lacks. Both are added in §10. This is not cleanup: the checks for this part fail without it.
- What is deliberately left byte-identical: the `size` and `align` props and their behavior, `disabled` and `item.disabled`, `single`, `defaultOpen`, `children`, the arrow-key navigation, all ARIA wiring, `data-testid="ds-accordion"`, the `:focus-visible` outline, the trigger hover background, the `sm` and `lg` padding overrides, the reduced-motion guard, and the existing `Sm`, `Md`, `Lg`, `Disabled` and `Matrix` stories' arguments.
- No refactor outside this part, and no cleanup elsewhere.
- Not a git repository, so the px-literal rule applies to `Accordion.css`. Every new px value above 2 becomes a token or a `calc(var(--spacing) * n)` multiple; the 1px divider is written as `var(--border-width-thin)`.
- `components.baseline.json` is not edited: it is the Carbon-derived scaffold catalog.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file for `208:3237` has no nested-instance section, and the hook's pre-analysis carries no "Nested instance facts" table. Both variants contain only frames, text layers and two SVG pictures. Both assets are drawn inside this part from their Figma sources, which is the template's "none, drawn inside this part from the Figma SVG" case, and neither gets a row because neither is a Figma instance.
- Kit `Icon` was considered for the chevron and rejected on evidence: the quality check requires the original Figma path data to be present in `Accordion.tsx` itself, and matching a kit part by appearance is forbidden by R05.
- Kit `Text` was considered for the title and body and rejected on the evidence recorded for Button and Card: it cannot produce 22px at weight 400 or 18px with a 24px leading through its public props, and passing `className` or `style` to a nested shared part is forbidden. The title and body stay native `p` and span content supplied through the existing `items` prop.
- The panel's underlined "Learn more" paragraph in the Figma sample is **content**, not part of this component. It arrives through the existing `item.content: ReactNode` prop, so the story supplies it and no new prop is created.

## 5. Figma 상태·크기 전체 목록

Both variants were read in full.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3236 · `State=Open` · 628×242 | Read in full; base variant code in the facts file | Persistent, from the part's own open state. Reached by a real click or by Enter and Space on the trigger | Whole item | It is the base for the open state: root column gap 32, title row `pt-24`, text column gap 16 to the content, then the 628 divider. Title 22px weight 400 #222222, chevron 16×16, body 18px with a 24px leading in #717171, and an underlined 18px weight 510 #222222 link paragraph | Yes: `imgMedium` 16×16, and `imgLine18` for the divider | `.ds-accordion__item--open` plus the existing trigger, panel and content classes | Confirmed |
| 208:3235 · `State=Closed` · 628×50 | Read in full; variant file 238-3235 | Persistent, from the part's own open state | Whole item | Root column gap 24, **no** top padding on the title row, and no content block. The height closes exactly: 26 title line box plus the 24 gap is 50 | Yes: the same `imgMedium` and `imgLine18` | `.ds-accordion__item` without the open modifier | Confirmed |

- Chevron orientation, confirmed from both variant files: **Open and Closed draw the identical asset with no rotation.** The closed variant's `Medium` frame and the open variant's are the same 16×16 node with the same `imgMedium` source, and neither carries a transform. So the existing `transform: rotate(180deg)` on `[aria-expanded="true"]` is removed, per the student's decision. This is positive evidence from two read states, not an absence of evidence.
- Top padding is genuinely state-dependent: the open variant's title row carries `pt-[24px]` and the closed variant's carries none. The arithmetic confirms it rather than assuming it — the open height closes as 24 + 26 + 16 + 144 + 32 = 242, where 144 is six 24px lines of content, and the closed height closes as 26 + 24 = 50. So expanding an item shifts its title down by 24px. That is what the source draws; it is reproduced and flagged, not smoothed away.
- States and combinations that genuinely do not exist in Figma: Hover, Focus, Pressed, Disabled, and any second size or alignment. The set's only property is `State`, with two values. The existing `size` and `align` props therefore have no Figma basis in this node and keep their current behavior.
- Combination not read and how it is handled: `size="sm"` and `size="lg"` are not defined by Figma. Their existing padding overrides are kept and are placed after the new base rules in the file, so at those two sizes the existing padding still wins over the flush base and over the open-state top padding. Only the default `md` size becomes flush, which is what the student chose.
- Reads that failed, were truncated or are missing: none. Both asset SVG bodies were inlined in the facts file, so no `curl` fetch was needed. `Gradient 01`, `02` and `03` still have no values but this node has no gradient. The parent canvas was not read; the accordion root is transparent, so the story canvas shows through and stays a story parameter only.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Title 208:3145 and 208:3152 | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Chevron `imgMedium` stroke | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` through `currentColor` | #222222 | Value matches; the role is an icon stroke that Figma draws in the same color as the title it sits beside | Resolved by the student: bind to `--color-text`. This changes the chevron from today's `--color-text-secondary` |
| Panel body text 208:3154 | #717171 / `Neutral 07` | `--color-neutral-07` | `--color-border-strong` | #717171 | Value matches exactly; the role name describes a border, not body text | Resolved by the student: bind the exact-value token, consistent with the standing instruction. It is the only semantic token holding #717171. Recorded as a role-name compromise, not a value compromise |
| Panel link paragraph, weight 510 | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None. This paragraph is consumer content supplied through `item.content`, so the story styles it, not `Accordion.css` |
| Divider `imgLine18` | #D3D3D3 / `Neutral 04` | `--color-neutral-04` | none exists | #D3D3D3 | No semantic token holds this value | Resolved by the student: reference `var(--color-neutral-04)` directly, reusing the same C09 exception already approved for this palette in `docs/plans/components/Button.md`. Writing a literal would fail guard error G10, and `--color-border` #DDDDDD would be a forbidden approximation |
| Root and item background | no fill read on either | none | none | transparent | Value and role agree | None. The accordion is transparent and the canvas shows through |

- Component fill versus Figma parent background, separated: nothing in this node is opaque except the text and the 1px divider. The preview background stays a story parameter and never moves into `Accordion.css` (R06).
- Basis for choosing among candidates sharing one value: #222222 had four candidates in other nodes' reads; here the title and chevron roles are unambiguous. #717171 and #D3D3D3 each have at most one exact-value holder, so no value-only choice arose.
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed, so the #D3D3D3 gap is covered by the already-approved C09 exception rather than a new token (R08).
- The divider is drawn as the item's `border-bottom`, not as an inline SVG. `imgLine18` is a single `line` element with no `path`, so the icon-path check does not require it, and a 1px bottom border in the same color reproduces the identical rendered result with no extra markup. Recorded as an equivalent implementation, not a deviation.
- px conversions for the new rules: title row gap 16 becomes `calc(var(--spacing) * 4)`; open-state top padding 24 becomes `calc(var(--spacing) * 6)`; the open gap before the divider 32 becomes `calc(var(--spacing) * 8)`; the closed gap 24 becomes `calc(var(--spacing) * 6)`; the title-to-content gap 16 becomes `calc(var(--spacing) * 4)`; the chevron box 16 is already carried by the SVG's own width and height attributes; the title font size 22 becomes `var(--text-type-header-22pt-regular)` with its matching family, weight and tracking tokens; the body font size 18 becomes `var(--text-type-body-copy-18pt-regular)` with its matching family, weight and tracking tokens; the divider 1px is `var(--border-width-thin)`.
- Line height: the title declares `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in both variant files, so `line-height: normal` is written. The body paragraphs declare an explicit `leading-[24px]` on an 18px size, which is exactly 1.3333, so `var(--leading-normal)` is used — the value the approved typography plan already binds to that ratio. No literal line-height is written anywhere.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so the closed item renders a few px taller than Figma's 50 and the open item taller than 242.
- Contrast: #222222 on white is 15.91:1 and #717171 on white is 4.88:1; both pass 4.5:1. The #D3D3D3 divider is decorative and carries no text.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgMedium`, nodes 208:3208 (open) and 208:3208 (closed), layer `Medium` | Facts-file SVG inlined in full, asset id `0f1fdf7ff91d9028336d9aa022257dadd202c6c9`; one path, data `M2.66667 6L8 11.3333L13.3333 6` | 16×16, viewBox 0 0 16 16; no fill; stroke #222222 at width 1.77778 with round cap and join, taken from `currentColor` in code so the chevron follows the title color; no rotation in either state | Both variants, after the title, in a row with a 16 gap | Never absent — every variant draws it | Confirmed from the facts file. The path data is copied verbatim into JSX, which the icon-path check requires, and it replaces the starter's shorter `M4 6l4 4 4-4` path at width 1.5 |
| `imgLine18`, nodes 208:3155 (open) and 208:3147 (closed), layer `Line 18` | Facts-file SVG inlined in full, asset id `f7f75faaaeeddc7b55740a580efb47625f596da8`; one `line` element and no path | 628×1, viewBox 0 0 628 1; `y1` and `y2` both 0.5, `x2` 628; stroke #D3D3D3; no fill; no rotation | Both variants, as the divider below the item | Never absent | Confirmed from the facts file. It carries no `path`, so the icon-path check does not apply. It is rendered as the item's 1px `border-bottom` in `--color-neutral-04` at full width, which is the identical rendered result |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `items` | Existing public API | `AccordionItem[]`, default empty | Each entry renders one title row plus its panel, matching the single item Figma draws | Each title is a native `button` | Confirmed, existing API reused |
| `defaultOpen` | Existing public API, and the only thing Figma's `State` property maps to | `string[]`, default empty | Items whose id is listed start expanded, reproducing `State=Open`; the rest reproduce `State=Closed` | Not applicable | Confirmed. Figma's `State` is a design-time property, not a prop, so no `state` prop is created (R02) |
| `single` | Existing public API | `boolean`, default `false` | Unchanged. Figma draws one item, so it says nothing about exclusive opening | Unchanged | Confirmed, existing behavior preserved |
| `size` | Existing public API | `"sm" \| "md" \| "lg"`, default `"md"` | Unchanged values. Figma defines only one size, so the new metrics apply to the base and the existing `sm` and `lg` padding overrides keep winning at those sizes | Unchanged | Confirmed by the student: apply Figma metrics to the base |
| `align` | Existing public API | `"start" \| "end"`, default `"end"` | Unchanged. Figma draws the chevron after the title, which is the existing `end` default; no `align=start` variant exists | Unchanged | Confirmed by absence in the source |
| `disabled` and `item.disabled` | Existing public API | `boolean`, default `false` | Unchanged, including the `--color-text-disabled` styling and `cursor: not-allowed`. Figma defines no Disabled variant | A disabled trigger is not focusable and is skipped by the arrow-key navigation, which the existing code already does | Confirmed by absence in the source |
| Toggle behavior | The existing `onClick` on the trigger | Not a new prop | Clicking the trigger toggles that item between the two Figma states using the part's own `useState` | Enter and Space work through the native `button`; ArrowUp, ArrowDown, Home and End move between titles, unchanged | Confirmed by the student: real component state, keyboard accessible |
| `className`, `children`, `ref` and the remaining native div attributes | Existing public API | As before | Unchanged | Unchanged | Confirmed |
| Any new prop | Not needed | Not applicable | Every Figma property maps onto an existing prop: `State` to the part's own open state driven by `defaultOpen` and the toggle | Not applicable | Confirmed by the student: new props only where Figma facts require them, and none do |

- No `state` prop is created. R02 and the `ai:check` rule against it forbid moving Open or Closed into a prop; both are real component state, which the part already has.
- `data-testid="ds-accordion"` stays on the root, unchanged.
- The only new class name is `ds-accordion__item--open`, added so the open-state top padding and gap have a hook without reaching into the DOM with `:has()`. No Tailwind utility from the Figma export is copied.
- The chevron SVG keeps `aria-hidden` and `focusable="false"`; the trigger's accessible name comes from its title text.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The 628px divider is #D3D3D3, which no semantic token holds. It is the `neutral-04` primitive. The current Accordion uses `--color-border` (#DDDDDD), and a literal `rgba` or hex in component CSS fails guard error G10. | A reference `var(--color-neutral-04)` directly, reusing the C09 exception already approved for this palette in the Button plan; B keep `--color-border`, which is an approximation and breaches the no-close-colors rule | A, chosen by the student: `var(--color-neutral-04)`. Exact Figma value, no new precedent, no approximation | answered in chat |
| Q-02 | The open panel's body text is #717171. The only semantic token with that exact value is `--color-border-strong`, whose role name describes a border. The current Accordion uses `--color-text-secondary`, which is #5E5E5E. | A bind `--color-border-strong`, exact value with a mismatched role name; B keep `--color-text-secondary`, right role name but the wrong value | A, chosen by the student, consistent with the standing instruction to bind exact-value tokens | answered in chat |
| Q-03 | Figma has no horizontal padding and defines only one size, while the part has `sm`, `md` and `lg` at 12, 16 and 20px padding. | A apply Figma's metrics to the base `.ds-accordion`, so the default `md` size matches Figma exactly and the existing `sm` and `lg` overrides keep winning at those sizes; B keep the 16px padding everywhere and adopt only the type, colors, chevron and divider | A, chosen by the student: apply Figma metrics to the base | answered in chat |
| Q-04 | Both read variants draw the identical downward chevron with no transform, while the current CSS rotates it 180 degrees when expanded. | A remove the rotation to match both Figma states; B keep the rotation for a stronger affordance, adding motion neither state shows | A, chosen by the student: remove the rotation, match Figma. The chevron `transition: transform` rule and its reduced-motion guard are left in place and become inert; removing them would be unrelated cleanup, which the student ruled out | answered in chat |
| Q-05 | The open variant's title row carries `pt-[24px]` and the closed variant's carries none, so expanding an item shifts its title down by 24px. The heights confirm this is real: open closes as 24 + 26 + 16 + 144 + 32 = 242 and closed as 26 + 24 = 50. | A reproduce it, so the part matches both read states exactly and the title moves on expand; B use one constant top padding for both states, which contradicts the closed variant's measured 50 | A, as an AI interpretation from the measured source, surfaced here for the student to reject at approval. The 24px shift on expand is what the design specifies; if it is a board artifact the student can reject this row and a revision will follow | AI interpretation, surfaced for the student at approval |
| Q-06 | Figma defines no Hover state, but the current CSS adds a `--color-surface-raised` background on trigger hover. | A keep the existing hover, since Figma is silent and removing it would leave no pointer feedback; B remove it to match the two states literally | A, as an AI interpretation carried forward from the decision the student made for `Link` in the same situation, surfaced here for rejection at approval | AI interpretation, surfaced for the student at approval |
| Q-07 | The root currently draws a `border-top`. The Figma item draws only a bottom divider, and the node contains a single item, so nothing in the read shows a line above the first title. | A remove the root `border-top` so the base matches the read exactly; B keep it, adding a line Figma does not draw | A, as an AI interpretation from the read, surfaced here for the student to reject at approval. Each item keeps its own bottom divider, so a stack still shows a line between and after items | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-05, Q-06 and Q-07 are AI interpretations and are restated in the chat summary so the student can reject them at approval. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | The accordion is transparent, so the story canvas shows through. The title is 22px weight 400 in #222222, the chevron is 16×16 stroked in #222222, the open body is 18px with a 24px leading in #717171, and the divider is 1px #D3D3D3 at the item's full width | Open the Accordion stories in a real Storybook iframe and read computed style | Recorded computed values, compared with a device-pixel tolerance so browser zoom and OS scaling cannot produce a false failure |
| Every state and size in scope | Both combinations: `State=Open` and `State=Closed`. Open shows the panel and the 24px title top padding; Closed hides the panel and has no top padding | An `Open` story with `defaultOpen` set and a `Closed` story without it; the Open story's play clicks the trigger and asserts `aria-expanded` flips | `play` results and check output |
| Typography | Title 22px at weight 400 with 0 letter-spacing and a normal leading; body 18px at weight 400 with a 24px leading | Computed style on the title and the panel content | Recorded computed values |
| Icons and where they appear | `imgMedium` appears in both states at 16×16 after the title, stroked in the title color, with **no rotation** in either state. `imgLine18` appears in both states as the bottom divider | `pnpm ai:check Accordion` verifies the source path is present verbatim in `Accordion.tsx`; a story asserts the chevron exists and that its computed transform is `none` in both states | Check output plus story assertions |
| Click, input and selection | A real click on the trigger toggles that item and fires the anchor's own click callback | An `Open` story play uses `userEvent.click` on the trigger and asserts the callback was called, which is also what the kit's button check requires | `play` results from `pnpm ai:verify Accordion` |
| disabled, Tab and Focus | No Disabled or Focus variant exists in Figma, so no visual state is added. The native `disabled` attribute still applies, and the existing `:focus-visible` outline is unchanged | The `Disabled` story gains a play asserting its triggers are disabled, which `ai:verify` requires for any story named `Disabled`. No Focus story is added, because the required Focus story is gated on Figma declaring a focus state and it does not | `play` results, and the recorded absence of a Focus story with its reason |
| Nested parts identity | No nested kit part is used, as §4 records, so no child test id is expected inside the root | `pnpm ai:check Accordion` reads the approved Nested parts table | Check output |
| Nested part to composite callback | Not applicable: no nested shared Button or IconButton | Not run | Recorded as not applicable |
| Sizes and alignment outside the Figma read | `size="sm"` and `size="lg"` keep their existing 12px and 20px padding, and `align="start"` still puts the chevron before the title | The existing `Sm`, `Lg` and `Matrix` stories are left unedited and still render | Recorded diff scope |
| Existing consumers | `pnpm typecheck` stays clean because no prop signature changes | `pnpm typecheck` | Command output |
| Common rules | No raw hex in `Accordion.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className`, and only `span` and `svg` inside the trigger button | `pnpm ai:check Accordion` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: Task E maps the Accordion set onto the existing `Accordion` part in place with no wrapper; the divider binds to `var(--color-neutral-04)`; the panel body binds to `--color-border-strong`; Figma's metrics apply to the base so the default `md` size matches and `sm` and `lg` keep their overrides; the chevron rotation is removed to match both Figma states; existing props are reused and no new prop is added; no cleanup and no refactor outside this part; checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-05, the open state's 24px title top padding is reproduced even though it shifts the title on expand, because both read heights confirm it; Q-06, the existing trigger hover background is kept because Figma defines no hover; Q-07, the root `border-top` is removed because the read item draws only a bottom divider.
- Reported, not corrected: the chevron's `transition: transform` rule and its reduced-motion guard remain in the CSS and become inert once the rotation is removed, because deleting them would be unrelated cleanup; SF Pro is not installed, so rendered heights run a few px over Figma's 242 and 50; the panel's underlined 510-weight link paragraph is consumer content, so the story styles it rather than `Accordion.css`.
- Also reported: two pre-existing check failures in this part are fixed by this revision, because the required checks cannot pass without them — no story used `userEvent.click` with a callback assertion even though the part renders a `button`, and the story named `Disabled` had no play function.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

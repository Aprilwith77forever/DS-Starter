---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=237-2219&m=dev
facts_complete: true
open_questions: 0
---

# Tabs (variant "pill") implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: one part, `component: Tabs`, in its own plan file `docs/plans/components/Tabs.md`. The hook reported `## Target: Pill Tabs · name not decided` and read the set as a "pill" kind of the existing `Tabs` component, whose variants are `line` and `contained`. The student was asked and chose to add `"pill"` as a third variant of the existing part rather than create a new one, so the existing part is updated in place and no wrapper is created.

Scope: no `scope_nodes` line, so all three states the hook read are in scope: `237:2217` State=Default, `237:2216` State=Hover and `237:2218` State=Focus, each 310×41.

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task H — map the Figma `Pill Tabs` set onto the kit. Standing constraints: verify and report the set name first, use the existing part's own plan file and update it in place if it maps, reuse existing props and add new ones only where Figma facts require them, selected state as real component state, keyboard accessible with arrow keys per the kit rules, a Focus story because Figma defines focus, no cleanup, no extra measurement, checks once at the end.
- Name verification before any work: the hook printed `Pill Tabs · name not decided` with the note that it looks like a pill kind of the existing `Tabs`. Reported to the student, who chose `variant="pill"` on the existing part.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, component-set node `237:2219`, pre-read by the prompt hook on 2026-12-12, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-237-2219.json`. Facts read from `facts-…-237-2219.md` plus the two named variant files `237-2216` (Hover) and `237-2218` (Focus). The AI called no Figma design tool and ran no `curl`, because no asset SVG was needed.
- Import and tokens: **no import was run.** The hook did not request one, and every color this node uses is already in the palette: #222222 as `--color-text`, #FFFFFF as `--color-shade-01`, #EBEBEB as `--color-neutral-02` and #F7F7F7 as `--color-neutral-01`. So the palette stays at 20 colors, `docs/plans/tokens.md` revision 3 is untouched, and **no typography re-approval is needed**, contrary to the standing expectation the student set. There is no gradient in this node.
- Commands: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Node 237:2219 is a segmented control: a #EBEBEB track with 4 padding and a fully rounded shape, holding two equal pills. The selected pill is white with a drop shadow; the unselected pill is transparent. Labels are 14px weight 590 #222222. The existing `Tabs` implements the WAI-ARIA tabs pattern with a roving tabindex, arrow-key movement and `role="tablist"`, `role="tab"` and `role="tabpanel"`. | A tab list in a pill presentation. The existing part already provides the required real selected state and keyboard behavior, so the Figma set is a visual variant of it, not a new role. | Confirmed by the student: add `variant="pill"` to Tabs |
| 누를 수 있는 영역 | Each pill is one pressable region carrying its label. The track is not pressable. | The existing per-item native `button` elements are the pressable regions, unchanged. | Confirmed |
| 클릭/선택/열림 동작 | Three states are read: Default, Hover and Focus. Selection itself is not a read state, but the Default variant shows one pill selected, and the existing part already toggles selection on click with `onTabChange`. | Clicking a pill selects it through the existing `select` path. No new callback is added; `onTabChange` already reports the id. | Confirmed by the student: selected state must be real component state |
| 키보드·포커스 범위 | A Focus state exists (237:2218), so a Focus story is required. The existing part uses a roving tabindex: one Tab press enters the list, arrow keys move between tabs, Home and End jump, and the moved-to tab is focused and selected. | Keyboard behavior is unchanged and already satisfies the kit rules. The Focus state is rendered with `:focus-visible` on the tab button. | Confirmed by the student: keyboard accessible with arrow keys, Focus story because Figma defines focus |
| disabled 동작 | No Disabled state exists in this set. | The existing `item.disabled` behavior and styling are left byte-identical. Nothing is invented. | Confirmed by absence in the source |
| 배경 | The track is opaque #EBEBEB in all three states, so the canvas never shows through. | The track color binds to `--color-neutral-02` under the approved exception. No preview background is needed beyond a story parameter. | Confirmed by the student in Q-02 |

## 3. 기존 부품과 변경 범위

- Existing component: `src/components/Tabs/`. `Tabs.tsx` exports `TabsVariant = "line" | "contained"`, `TabsSize`, `TabsOrientation`, `TabItem`, `TabsProps` and a `forwardRef` component with real selected state, `onTabChange`, roving tabindex and full ARIA wiring. `Tabs.css` styles the list, tabs, selected underline and contained fills, panels, and an `sm` override.
- Public import: `src/components/Tabs/index.ts`. The only signature change is that `TabsVariant` gains `"pill"`, which is additive, so no existing call site breaks and `index.ts` is not edited.
- Files to change: `Tabs.tsx` (one union member), `Tabs.css` (the pill rules, appended), `Tabs.stories.tsx` (add `Pill` and `FocusPill` stories and the `pill` option to the variant control; keep the existing `Line`, `Contained` and `Matrix` stories).
- `Tabs.figma.tsx` is untouched: Code Connect files carry the generator marker and C11 forbids writing that marker by hand.
- What is deliberately left byte-identical: the `line` and `contained` variant rules, the `size` and `orientation` behavior, the panel rendering and its focus outline, the disabled styling, the roving tabindex and arrow-key logic, `onTabChange`, `data-testid="ds-tabs"`, and the existing stories' arguments.
- Panels: the existing part renders one `role="tabpanel"` per item for every variant. The Figma pill control shows no panels, but suppressing them would break the ARIA contract that ties each tab to a panel, so panels stay and consumers pass content or leave it empty. Recorded as an AI interpretation.
- No refactor outside this part and no cleanup.
- Not a git repository, so `ai:check` treats every CSS file as new and its px-literal rule applies to `Tabs.css`. Every new px value above 2 becomes a token or a `calc(var(--spacing) * n)` multiple; §6 lists each conversion.
- `components.baseline.json` is not edited: it is the Carbon-derived scaffold catalog.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file for `237:2219` has no nested-instance section, the hook's pre-analysis carries no "Nested instance facts" table, and both variant files contain only frames and text layers. No SVG appears in any of the three states, so there is no icon to draw and no icon-path obligation.
- Kit `Text` was considered for the labels and rejected on the evidence recorded for the other parts: it cannot produce 14px at weight 590 through its public props, and passing `className` or `style` to a nested shared part is forbidden. Labels stay the existing `item.label` text inside the tab button.
- Kit `Button` was considered for the pills and rejected: the tabs pattern requires `role="tab"` inside a `role="tablist"` with a roving tabindex, which the existing part already provides; nesting buttons would break that contract.

## 5. Figma 상태·크기 전체 목록

All three states were read in full.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 237:2217 · State=Default · 310×41 | Read in full; base variant code in the facts file | None, resting | Whole control | It is the base: #EBEBEB track with 4 padding and a fully rounded shape; two equal 151-wide pills with 8 vertical and 12 horizontal padding and a fully rounded shape; the unselected pill is transparent and the selected pill is white with a drop shadow; labels 14px weight 590 #222222 | No | `variant="pill"`; `.ds-tabs--pill`, `.ds-tabs--pill .ds-tabs__tab`, selected styling on `[aria-selected="true"]` | Confirmed |
| 237:2216 · State=Hover · 310×41 | Read in full; variant file 237-2216 | Transient pointer hover | The hovered **unselected** pill only | The unselected pill gains a white background and **no** shadow. The selected pill is unchanged | No | CSS `:hover:not([aria-selected="true"]):not(:disabled)` on the pill tab | Confirmed |
| 237:2218 · State=Focus · 310×41 | Read in full; variant file 237-2218 | Transient keyboard focus | The focused **selected** pill | The focused pill's background becomes #F7F7F7 and it gains a 2px #222222 border, and it **keeps** its drop shadow. The overall box stays 310×41, so the border does not grow the pill | No | CSS `:focus-visible` on the pill tab: background, border color, and the shared outline removed | Confirmed |

- Exact range the focus indicator covers, and its basis: the focused pill itself, drawn as a 2px border in #222222 around that pill plus a #F7F7F7 fill. It is not a ring around the whole control and not split left and right (C06). Because the variant box is unchanged at 310×41, the border must not grow the pill, so the implementation reserves a transparent 2px border on every pill and reduces the padding by 2 on each axis, keeping Figma's exact 8 and 12 insets in every state.
- States and combinations that genuinely do not exist in Figma: Disabled, Pressed, Selected-as-a-state (selection is shown inside Default), any size axis and any orientation. Two combinations were not read and are therefore undefined: the **selected** pill under hover, and an **unselected** pill under focus. Neither is styled, so a selected pill keeps its shadow on hover and an unselected focused pill shows the shared focus treatment only through the pill rules that do apply. Recorded rather than invented (G04).
- Reads that failed, were truncated or are missing: none. No SVG appears in any state, so nothing needed fetching. `Gradient 01`, `02` and `03` still have no values but this node has no gradient. The parent canvas was not read; the track is opaque in all three states, so the canvas never shows through.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Track background, all states | #EBEBEB / `Neutral 02` | `--color-neutral-02` | none exists | #EBEBEB | No semantic token holds this value | Resolved by the student in Q-02 as a C09 exception, the same class already approved for `neutral-04` in Button, Accordion and Review. A literal would fail guard error G10 |
| Pill label, all states | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Selected pill background, Default and Hover | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | Value matches; four candidates share it and the role is chosen as a raised white pill carrying a shadow, consistent with Card, Callout and Review | AI interpretation, surfaced for the student at approval |
| Hovered unselected pill background | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | As above, without the shadow | Confirmed from the Hover variant file |
| Focused pill background | #F7F7F7 / `Neutral 01` | `--color-neutral-01` | none exists | #F7F7F7 | No semantic token holds this value | Resolved by the student in Q-02 under the same C09 exception |
| Focused pill border | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value matches; the role name describes text, not a border | Resolved under the student's standing instruction to bind exact-value tokens as before; it is the only semantic token holding #222222 |
| Selected pill shadow | `drop-shadow(0px 6px 8.5px #00000014)`, an ad-hoc effect | none | `--shadow-elevation-03` | 0px 6px 16px 0px #0000001F | **Value does not match exactly**: offset matches, alpha is 0.12 against 0.08 and blur 16 against 8.5 | Resolved by the student in Q-03, the same approximation approved for the Reservation Card. A literal would fail guard error G10 |

- Component fill versus Figma parent background, separated: the track is opaque #EBEBEB in every state, so unlike several earlier parts the canvas never shows through and no preview background is needed.
- Basis for choosing among candidates sharing one value: #FFFFFF had four candidates and is bound on role function, a raised white pill with a shadow, with the reasoning recorded rather than picked by value alone (R01).
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed, so the two unmapped neutrals are referenced as primitives under the approved exception instead of inventing roles (R08).
- Token generation path and verification: colors come only through the existing palette; `src/tokens/tokens.css` is never edited directly. Every variable referenced by the new `Tabs.css` rules is checked against the generated file by `pnpm ai:check Tabs` and `pnpm ds:guard`, and rendered values are read back from computed style in the story plays.
- px conversions for the new rules: track padding 4 becomes `var(--spacing)`; track radius 50 and pill radius 500 both become `var(--radius-full)`, because on a 41px-tall track a 50 radius clamps to the same fully rounded shape and 500 is a pill by definition; pill vertical inset 8 becomes `calc(var(--spacing) * 1.5)` plus the reserved 2 border, and horizontal inset 12 becomes `calc(var(--spacing) * 2.5)` plus the same border; the focus border 2 becomes `var(--border-width-thick)`; the list gap becomes 0. Font size 14 and weight 590 become `var(--text-type-body-copy-14pt-semibold)` and its matching family, weight and tracking tokens.
- Line height: the label style declares `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in all three variant files, so `line-height: normal` is written.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so the rendered control is a few px taller than Figma's 41.
- Contrast: #222222 on #EBEBEB is 12.6:1 and on #F7F7F7 is 14.7:1, both passing comfortably.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| none | The hook reports "no SVG found" for all three states and neither variant file contains an image or vector layer | Not applicable | Not applicable | Every state | Confirmed absence. There is no icon to draw, so no icon-path obligation arises and nothing is invented |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Existing public API, extended by the Figma set | `"line" \| "contained" \| "pill"`, default `"line"` | `"pill"` renders the Figma segmented control. The other two values are unchanged | Unchanged | Confirmed by the student: add pill as a Tabs variant |
| `items` | Existing public API | `TabItem[]`, default empty | Each entry renders one pill with its label; `content` feeds the existing panel | Unchanged | Confirmed, existing API reused |
| `defaultTab` and `onTabChange` | Existing public API | `string`, callback | Selection is real component state; the callback reports the id. Figma's Default variant shows the second pill selected, which the story reproduces through `defaultTab` | Unchanged | Confirmed by the student: selected state must be real component state |
| `size` and `orientation` | Existing public API | `"sm" \| "md"`, `"horizontal" \| "vertical"` | Unchanged values. Figma defines neither axis for this set, so the pill rules apply at both sizes and the vertical modifier keeps working | Unchanged | Confirmed by absence in the source |
| Keyboard behavior | Existing implementation | Not a prop | Roving tabindex: one Tab press enters the list, ArrowLeft and ArrowRight move and select, Home and End jump. Already satisfies the kit rules and the student's requirement | Native `button` elements; disabled items are skipped by the arrow logic | Confirmed, existing behavior reused |
| `label`, `children`, `className`, `ref` and the remaining native div attributes | Existing public API | As before | Unchanged | Unchanged | Confirmed |
| Any new prop | Not needed | Not applicable | Every Figma property maps onto existing props: `State` to CSS pseudo-classes and the part's own selected state, and the two pills to `items` | Not applicable | Confirmed by the student: new props only where Figma facts require them, and none do |

- No `state` prop is created. R02 and the `ai:check` rule against it forbid moving Hover or Focus into a prop; both are CSS pseudo-classes, and selection is the part's own state.
- `data-testid="ds-tabs"` stays on the root, unchanged.
- The only new class usage is the existing `ds-tabs--pill` produced by the current `ds-tabs--${variant}` template. No new element classes are introduced, so no Tailwind utility is copied and the foreign-class rule is untouched.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Part identity. The hook read the set as a pill kind of the existing `Tabs` but left the name undecided, and a segmented control could also be its own part. | A add `"pill"` to the existing `Tabs` variant union, reusing its ARIA tabs pattern, roving tabindex and arrow keys; B create a new part, duplicating that keyboard and ARIA logic, which C03 discourages | A, chosen by the student: add variant="pill" to Tabs | answered in chat |
| Q-02 | Two colors have no semantic role: the #EBEBEB track (`neutral-02`) and the #F7F7F7 focus background (`neutral-01`). The 16 roles are fixed and neither fits one; a literal would fail guard error G10. | A bind both to their primitives under the C09 exception already approved for other neutrals in Button, Accordion and Review; B drop both details | A, chosen by the student: approve both exceptions | answered in chat |
| Q-03 | The selected pill carries `drop-shadow(0px 6px 8.5px #00000014)`, which no token matches exactly. | A `--shadow-elevation-03`, matching offset with a wider blur and stronger alpha, the same approximation approved for the Reservation Card; B omit the shadow, losing the selected pill's only depth cue | A, chosen by the student | answered in chat |
| Q-04 | Each pill is 151 wide inside a 310 track, which is two equal pills plus 4 padding on each side. | A equal-width pills with `flex: 1 1 0` in a fluid track, reproducing the read proportions for any labels and container; B fixed 151 pills, which would clip longer labels and freeze the control at 310 | A, chosen by the student: equal-width pills, fluid track | answered in chat |
| Q-05 | Figma's focused pill keeps the same 310×41 box while gaining a 2px border, so the border cannot grow the pill. Adding a border only on focus would shift the layout by 4px. | A reserve a transparent 2px border on every pill and reduce the padding by 2 per axis, keeping Figma's exact 8 and 12 insets in all states with no shift; B add the border only on focus and accept a 4px jump | A, as an AI interpretation from the measured invariant box, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-06 | The Figma control shows no panels, while the existing part renders one `role="tabpanel"` per item for every variant. | A keep rendering panels so the ARIA contract that ties each tab to a panel stays valid, with consumers passing content or leaving it empty; B suppress panels for pill, producing a tablist with no tabpanels | A, as an AI interpretation, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-07 | Two combinations were not read: the selected pill under hover, and an unselected pill under focus. | A style neither, so a selected pill keeps its shadow on hover and an unselected focused pill shows only the pill rules that apply; B invent a hover or focus treatment for them | A, as an AI interpretation under G04, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-05, Q-06 and Q-07 are AI interpretations and are restated in the chat summary so the student can reject them at approval. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | The track is opaque #EBEBEB in all three states, so the canvas never shows through. Pills are equal width with 8 and 12 insets and fully rounded | Open the `Pill` story in a real Storybook iframe and read computed style for the list and a tab | Recorded computed values, compared with a device-pixel tolerance so browser zoom and OS scaling cannot produce a false failure |
| Every state in scope | Default shows the selected pill white with the elevation shadow and the other transparent; Hover turns an unselected pill white without a shadow; Focus gives the focused pill a #F7F7F7 background and a 2px #222222 border while keeping the shadow | The `Pill` story asserts default colors; hover is checked by the student with a real pointer per V03; the `FocusPill` story moves focus with a real keyboard tab and reads the background and border | `play` results plus the student's own hover review |
| Selection is real state | Clicking the unselected pill moves `aria-selected` and fires `onTabChange`; the panel switches | The `Pill` story play clicks the second tab and asserts `aria-selected` and the callback | `play` results from `pnpm ai:verify Tabs` |
| Keyboard | One Tab press enters the list; ArrowRight and ArrowLeft move and select between the two pills; Home and End jump | The `FocusPill` story play presses Tab then an arrow key and asserts focus and selection moved | `play` results |
| Typography | Labels 14px at weight 590 in #222222 with 0 letter-spacing and a normal leading | Computed style on a tab label | Recorded computed values |
| Icons and where they appear | None in any state | Nothing to assert; recorded as confirmed absence | Recorded absence |
| Other variants unaffected | `line` and `contained` keep their underline, fills, borders and panel styling; `sm` and `vertical` keep their overrides | The existing `Line`, `Contained` and `Matrix` stories are left unedited and still render; the CSS diff touches only appended pill rules | Recorded diff scope |
| Existing consumers | `pnpm typecheck` stays clean because the only signature change is an additive union member | `pnpm typecheck` | Command output |
| Common rules | No raw hex in `Tabs.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className`, and only text inside each tab button | `pnpm ai:check Tabs` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: add `"pill"` as a variant of the existing `Tabs` part and update it in place with its own plan file; approve the two C09 exceptions for `--color-neutral-02` and `--color-neutral-01`; use `--shadow-elevation-03` for the selected pill's shadow; make the pills equal width in a fluid track; reuse existing props with no new ones; keep selection as real component state with the existing arrow-key behavior; add a Focus story because Figma defines focus; no cleanup and no extra measurement; checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-05, a transparent 2px border is reserved on every pill so focus adds no layout shift while keeping Figma's exact insets; Q-06, panels keep rendering for pill so the ARIA contract stays valid; Q-07, the two unread combinations (selected under hover, unselected under focus) get no invented styling.
- Reported, not corrected: the track and focus background are primitives referenced under an approved C09 exception because no semantic role fits; the selected pill's shadow is an approved approximation; the white pill binds to `--color-surface-raised`, a role-name choice among four same-value candidates; SF Pro is not installed, so the rendered control is a few px taller than Figma's 41.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

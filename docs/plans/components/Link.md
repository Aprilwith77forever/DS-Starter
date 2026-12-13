---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=238-2309&m=dev
facts_complete: true
open_questions: 0
---

# Link implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: one part, `component: Link`, in its own plan file `docs/plans/components/Link.md`. The hook resolved the Figma set `Links` (node `238:2309`) to the existing component `Link` — "the Figma name is the plural of the existing component Link" — so the existing part is updated rather than duplicated (C03, R05), and the student confirmed this routing.

Scope: no `scope_nodes` line, so all 8 variants the hook read are in scope.

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task C of three — map the Figma `Links` set onto the existing `Link` part, in its own plan file. Standing constraints: verify the set name first, reuse existing props, no cleanup, no extra measurement scripts, checks once at the end.
- Name verification before any work: the hook reported `## Target: Links · code name Link`. The label and the part match, so the task proceeded.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, component-set node `238:2309`, pre-read by the prompt hook on 2026-12-10, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-238-2309.json`. Facts read from `facts-…-238-2309.md` plus four named per-variant files: `238-2329` (Legal Small), `238-2314` (Medium Icon=On), `238-2312` (Focus Small Subtle), `238-2327` (Focus Medium Subtle). The AI called no Figma design tool.
- Import and tokens: `238:2309` was imported earlier in this session and reported Added none, Changed none. The palette is unchanged at 20 colors, so `docs/plans/tokens.md` is untouched. The node was already in the imported node list before typography revision 4 was prepared, so **no typography re-approval is needed** and none was performed.
- Commands: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | The existing `Link` renders a native `a` with `data-testid="ds-link"`, removes `href` when `disabled`, and adds `aria-disabled`. The Figma set is a text link in two types, two sizes, with an optional trailing arrow and a focus state. The board's own caption in the Buttons section describes links as navigation. | A navigation link. The element, the disabled contract and the external contract stay exactly as they are; only the visual language and one new prop change. | Confirmed by the student's Task C instruction and the hook's mapping |
| 누를 수 있는 영역 | The whole label, plus the trailing arrow when present, is one anchor. | The single native `a` element is the only pressable region. | Confirmed |
| 클릭/선택/열림 동작 | Not defined by Figma beyond being a link. The existing `href`, `target`, `rel`, `external` and `disabled` behavior is unchanged. | Navigation through the native anchor. No action-running behavior is added; the part's own doc comment already says actions belong to Button. | Confirmed |
| 키보드·포커스 범위 | Focus variants 238:2312, 238:2319, 238:2327, 238:2331 wrap the label in a border of the link's own color with 2px padding and 4px radius; the inner content sits at offset 2,2. Medium uses a 2px border, Small a 1.5px border. | The ring surrounds the whole anchor including the arrow when present. Implemented as a real border plus padding on `:focus-visible`, with the shared outline removed, per the student's choice. | Confirmed by the student: Figma's border treatment |
| disabled 동작 | The Links set has no Disabled variant at all. | The existing `disabled` prop and its styling are left byte-identical. Nothing is invented. | Confirmed by absence in the source |
| hover 동작 | The Links set has no Hover variant. The current `Link.css` changes color and adds an underline on hover. | Kept exactly as today, per the student's choice, even though Figma defines no hover. Recorded in §9 as Q-03 with the consequence that a subtle link shifts to the primary hover color. | Confirmed by the student: keep today's hover and active |

## 3. 기존 부품과 변경 범위

- Existing component: `src/components/Link/`. `Link.tsx` exports `LinkVariant = "default" | "inline"`, `LinkSize = "sm" | "md"`, and props `variant`, `size`, `disabled`, `external`, `children`, plus native anchor attributes and a forwarded ref. `Link.css` gives it the primary color, hover and active colors, an outline focus ring, a disabled color, an external icon and a screen-reader span.
- Public import: `src/components/Link/index.ts`. Consumers found by searching `src/` for the Link import path and the JSX tag: `Link.stories.tsx` and the generated Foundation docs stories. Their code is not edited; their rendered colors change, which is the requested redesign.
- Files to change: `Link.tsx` (add the `icon` prop and render the arrow), `Link.css` (recolor the two variants, per-size typography and underline, focus border), `Link.stories.tsx` (add stories for the Figma combinations and a Focus story with a play).
- `index.ts` is unchanged: `LinkProps` gains one optional member and no exported name changes.
- What is deliberately left byte-identical: the `disabled` and `external` behavior and their CSS, the external icon SVG and its screen-reader span, the `useText` i18n wiring, `data-testid="ds-link"`, the hover and active rules, and the `ds-link--external` and `ds-link__sr` classes.
- No refactor and no cleanup: the hover and active rules keep referencing `--color-primary-hover` and `--color-primary-active` even though the resting colors change, because the student chose to keep today's hover. Recorded in §9 as Q-03.
- Not a git repository, so the px-literal rule applies to `Link.css`. New px values above 2 are tokens or `calc(var(--spacing) * n)` multiples; the 1.5px and 2px focus borders are at or under the allowed literal limit and are written as literals, and 2px padding becomes `calc(var(--spacing) * 0.5)`.
- `components.baseline.json` is not edited: it is the Carbon-derived scaffold catalog.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file for `238:2309` has no nested-instance section and the hook's pre-analysis carries no "Nested instance facts" table. Every layer is a text layer or the `Keyboard arrow right` vector frame. The arrow is drawn inside this part from its Figma SVG, which is the template's "none, drawn inside this part from the Figma SVG" case, and gets no row because it is not a Figma instance.
- Kit `Icon` was considered for the arrow and rejected on evidence: the quality check requires the original Figma path data to be present in `Link.tsx`, and matching a kit part by appearance is forbidden by R05.
- Kit `Text` was considered for the label and rejected on the evidence recorded for Button: it cannot produce weight 590 at 12px or 14px with a normal leading, and passing `className` or `style` to a nested shared part is forbidden. The label stays the existing `children` pass-through.

## 5. Figma 상태·크기 전체 목록

All 8 variants were read in full by the hook.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2310 Default · Small · Subtle · Icon=Off · 33×14 | Read in full; base variant code in the facts file | None, resting | Whole link | It is the base for Small: 12px weight 590 #222222, **underlined**, `leading-normal` | No | `variant="default"` with `size="sm"`; `.ds-link--default`, `.ds-link--sm` | Confirmed |
| 238:2325 Default · Medium · Subtle · Icon=Off · 83×17 | Read in full; variant file 238-2325 | None, resting | Whole link | 14px weight 590 #222222, **not underlined** | No | `variant="default"` with `size="md"` | Confirmed |
| 238:2329 Default · Small · Legal · Icon=Off · 100×14 | Read in full; variant file 238-2329 | None, resting | Whole link | 12px weight 590 **#004CC4**, underlined | No | `variant="inline"` with `size="sm"`; `.ds-link--inline` | Confirmed |
| 238:2314 Default · Medium · Subtle · Icon=On · 97×17 | Read in full; variant file 238-2314 | None, resting | Whole link | Flex row with a 4px gap and a 16×16 `Keyboard arrow right` after the label | Yes, `imgKeyboardArrowRight` | `icon` prop; `.ds-link__icon` | Confirmed |
| 238:2312 Focus · Small · Subtle · Icon=Off · 37×18 | Read in full; variant file 238-2312 | Transient keyboard focus | A border around the whole label | Adds a **1.5px** solid #222222 border, 2px padding and 4px radius; the label keeps its underline | No | `.ds-link--sm:focus-visible` | Confirmed |
| 238:2327 Focus · Medium · Subtle · Icon=Off · 90×21 | Read in full; variant file 238-2327 | Transient keyboard focus | A border around the whole label | Adds a **2px** solid #222222 border, 2px padding and 4px radius; the label stays ununderlined | No | `.ds-link:focus-visible` | Confirmed |
| 238:2319 Focus · Medium · Subtle · Icon=On · 101×21 | Read in full | Transient keyboard focus | A border around label and arrow | As above, wrapping the arrow too | Yes, `imgKeyboardArrowRight` | Same rule; the border is on the anchor so it covers the icon | Confirmed |
| 238:2331 Focus · Small · Legal · Icon=Off · 104×18 | Read in full | Transient keyboard focus | A border around the whole label | Adds a **1.5px** solid **#004CC4** border, 2px padding and 4px radius | No | `.ds-link--inline:focus-visible` border color | Confirmed |

- Exact range the focus ring surrounds, and its basis: the whole anchor, label plus arrow when present. Measured from the variants themselves — Small grows from 33×14 to 37×18 and Medium from 83×17 to about 87×21 of content box, both exactly 2px of padding per side, with the border drawn outside it. Not split left and right and not wrapped around a sub-element (C06).
- Focus shifts the label by 2px when it appears, because Figma's focus box genuinely grows. That layout shift is in the source and is reproduced rather than smoothed away; recorded in §9 as Q-04.
- States and combinations that genuinely do not exist in Figma: no Hover, no Disabled, no Medium Legal, no Small Icon=On, and no Pressed or Loading. The `icon` prop at `size="sm"` is therefore undefined by the source; it renders the same 16×16 arrow, and that is recorded as an AI interpretation in §9 rather than hidden.
- Combination not read and how it is handled: `variant="inline"` at `size="md"` has no Figma counterpart, because the only Legal variant is Small. The existing `inline` behavior of inheriting the surrounding font size is kept, so an inline link matches Figma's Legal typography only where the surrounding text is 12px weight 590. Recorded in §9 as Q-05.
- Reads that failed, were truncated or are missing: none for this node. `Gradient 01`, `02` and `03` still have no values but this set has no gradient fills. The parent canvas was not read; every variant is transparent behind the text, so the story canvas shows through and stays a story parameter only.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Subtle label and arrow, all states | #222222, alpha 1 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Legal label, all states | #004CC4, alpha 1 / `Link` | `--color-link` | `--color-info` | #004CC4 | Value matches exactly; the role name says info while this is a link color | Resolved under the student's standing instruction to bind exact-value tokens as before. Color plan revision 3 placed #004CC4 in `info` because the fixed 16 roles contain no link role. No other semantic token holds this value |
| Focus border, Subtle | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role acceptable: the ring takes the label's own color | None, confirmed |
| Focus border, Legal | #004CC4 / `Link` | `--color-link` | `--color-info` | #004CC4 | As above | None, confirmed |
| Arrow stroke | #222222 in the source SVG | `--color-shade-02` | inherited through `currentColor` from the label color | #222222 | Value matches; the arrow is drawn with `stroke="currentColor"` so it follows the label | None, confirmed |
| Hover and active colors | not defined by Figma | n/a | `--color-primary-hover`, `--color-primary-active` | #D03660 | Not a Figma value; existing behavior kept on the student's instruction | Recorded in §9 as Q-03 |

- Component fill versus Figma parent background, separated: every variant is transparent behind the text, so the story canvas shows through. No preview background moves into `Link.css` (R06).
- Basis for choosing among candidates sharing one value: #222222 had four candidates in earlier reads of other nodes; here the label role is unambiguous and `--color-text` is both the exact value and the correct role. #004CC4 has exactly one semantic holder, `--color-info`, so there was no value-only choice to make.
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed (R08).
- px conversions for the new rules: focus padding 2px becomes `calc(var(--spacing) * 0.5)`; focus radius 4px becomes `var(--radius-sm)`; the icon box 16px becomes `calc(var(--spacing) * 4)`; the 4px gap is already `calc(var(--spacing) * 1)` on the base rule; font sizes 12px and 14px become `var(--text-type-body-copy-12pt-semibold)` and `var(--text-type-body-copy-14pt-semibold)` with their matching family, weight and tracking tokens. Focus border widths 2px and 1.5px are written as literals, both at or under the checker's limit of 2.
- Line height: both text styles declare `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in every variant file. `line-height: normal` is written.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so rendered label boxes run a px or two over Figma's 14 and 17.
- Contrast: #222222 on white is 15.91:1 and #004CC4 on white is 7.42:1; both pass. The hover color #D03660 on white is 4.80:1 and passes.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgKeyboardArrowRight`, nodes 238:2314 and 238:2319, layer `Keyboard arrow right` | Facts-file SVG, asset id `7566d05c87ab60431edf2e7c8c4b74d7d08b2635`; one path, data `M6 12L10 8L6 4` | 16×16, viewBox 0 0 16 16; no fill; stroke #222222 at width 1.33333 with round cap and join, taken from `currentColor` in code so the arrow follows the label color; no rotation. The source's 16×16 clip path and its empty `Vector` group carry no paint and are not reproduced | The two `Icon=On` variants, both Medium, placed after the label with a 4px gap | Every `Icon=Off` variant, and every Small variant because no Small Icon=On combination exists in Figma | Confirmed from the facts file. The path string is copied verbatim into JSX, which the icon-path check requires |
| External icon | Not from Figma. The existing `Link` draws its own 12×12 external-link glyph for the `external` prop | 12×12, stroke `currentColor` | Whenever `external` is true, unchanged | All other cases | Confirmed as pre-existing behavior, left byte-identical |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | Existing public API, re-mapped to Figma's `Type` property | `"default" \| "inline"`, default `"default"` | `default` now renders Figma's Subtle Link: #222222, underlined at `sm` only. `inline` now renders Figma's Legal Link: #004CC4, always underlined, inheriting the surrounding font size for in-sentence use | Unchanged | Confirmed by the student: redefine default and inline |
| `size` | Existing public API mapped to Figma's `Size` | `"sm" \| "md"`, default `"md"` | `md` renders 14px weight 590 without an underline at rest; `sm` renders 12px weight 590 underlined | Unchanged | Confirmed |
| `icon` | Figma's `Icon` property, node 238:2314 | `boolean`, default `false` | When true, renders the 16×16 right arrow after the label with the base rule's existing 4px gap | Decorative: `aria-hidden` and `focusable="false"`; the anchor's label carries the meaning | Confirmed by the student: add an icon prop |
| `disabled` | Existing public API | `boolean`, default `false` | Unchanged: removes `href`, adds `aria-disabled` and `role="link"`, greys the label | Not focusable as a link once `href` is gone | Confirmed, existing behavior preserved |
| `external` | Existing public API | `boolean`, default `false` | Unchanged: new-window target, `noopener noreferrer`, external glyph and screen-reader text | Unchanged | Confirmed, existing behavior preserved |
| `href`, `target`, `rel`, `onClick` and the other native anchor attributes | Existing pass-through | Native `AnchorHTMLAttributes` | Navigation through the real anchor element | Native keyboard activation through the real `a` element | Confirmed |
| `children`, `className`, `ref` | Existing public API | As before | Unchanged | Unchanged | Confirmed |
| Any other new prop | Not needed | Not applicable | Figma's State maps to `:focus-visible`, Size to `size`, Type to `variant` and Icon to `icon` | Not applicable | Confirmed by the student's instruction to reuse existing props |

- No `state` prop is created. R02 and the `ai:check` rule against it forbid moving Focus into a prop.
- `data-testid="ds-link"` stays on the anchor, unchanged.
- The only new class name is `ds-link__icon` for the arrow SVG. No Tailwind utility from the Figma export is copied.
- The arrow is decorative and hidden from assistive technology; a link whose only extra content is the arrow still announces its label.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma's two link types do not match the existing variant values: `default` is #FF385C and `inline` inherits its color, while Figma's Subtle is #222222 and Legal is #004CC4. | A redefine `default` as Subtle and `inline` as Legal, keeping `inline`'s in-sentence size inheritance and always-underlined behavior; B add new `subtle` and `legal` values and leave the pink defaults; C restyle sizes and focus but keep today's colors | A, chosen by the student. Existing consumers keep their variant names and gain the new colors; the Foundation docs stories that render links will show the new palette | answered in chat |
| Q-02 | Figma's Icon=On is a trailing 16×16 right arrow; the existing `external` prop renders a different glyph with new-window semantics. | A add an `icon` prop that renders the arrow after the label; B reuse `external` with the arrow glyph, mislabelling the behavior to screen readers; C exclude the two Icon=On variants | A, chosen by the student | answered in chat |
| Q-03 | The Links set defines no Hover or Pressed state, but the current `Link.css` changes color to `--color-primary-hover` and underlines on hover, and shifts to `--color-primary-active` on press. | A keep those rules byte-identical, so a subtle #222222 link shifts toward the brand color on hover; B remove them, leaving links with no pointer feedback | A, chosen by the student: keep today's hover and active. The consequence is recorded here: the hover color no longer relates to the resting color, and the student may want a dedicated hover step later. No rule is invented in this revision | answered in chat |
| Q-04 | Figma's focus adds a real border and 2px padding, so the label moves 2px when focus appears. An outline would avoid the shift but is not what the source draws. | A reproduce the border, padding and 4px radius exactly, accepting the shift; B keep an outline with no shift | A, chosen by the student: Figma's border treatment. The shared `.ds-link:focus-visible` outline rule is removed and the border color follows the variant | answered in chat |
| Q-05 | `variant="inline"` at `size="md"` has no Figma counterpart, and Figma's Legal typography is 12px weight 590 while `inline` inherits the surrounding size and weight. | A keep `inline` inheriting font size and weight, so it matches Figma's Legal only inside 12px semibold text; B force 12px weight 590 on `inline`, breaking its in-sentence purpose | A, as an AI interpretation from the existing documented purpose of `inline` and the student's choice to keep its in-sentence behavior, surfaced here for rejection at approval | AI interpretation, surfaced for the student at approval |
| Q-06 | No Small Icon=On variant exists in Figma, so `icon` at `size="sm"` is undefined by the source. | A render the same 16×16 arrow at any size when the prop is set; B hide the arrow at `sm` | A, as an AI interpretation: the prop is an explicit consumer request rather than a Figma state, so honoring it at every size is less surprising than silently dropping it. Surfaced here for rejection at approval | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-05 and Q-06 are AI interpretations and are restated in the chat summary so the student can reject them at approval. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | Every variant is transparent behind the text, so the story canvas shows through. Subtle label #222222, Legal label #004CC4 | Open the Link stories in a real Storybook iframe and read computed style | Recorded computed values |
| Every state and size in scope | The 8 combinations in §5. Small underlined at 12px weight 590, Medium ununderlined at 14px weight 590, Legal underlined in #004CC4, arrow 16×16 after the label with a 4px gap, focus adds a 2px or 1.5px border in the label color with 2px padding and 4px radius | Story plays for Focus and the icon case; `pnpm ai:verify Link` runs them in Chromium | `play` results and check output |
| Typography | 12px and 14px at weight 590, letter-spacing 0, `line-height: normal`, family from the matching `--font-type-*` token | Computed style on the label in each size | Recorded computed values |
| Icons and where they appear | `imgKeyboardArrowRight` appears only when `icon` is true: 16×16, one path `M6 12L10 8L6 4`, stroked in the label color, after the label. The external glyph appears only when `external` is true and is unchanged | `pnpm ai:check Link` verifies the path string is present verbatim in `Link.tsx`; stories assert the arrow is present with `icon` and absent without | Check output plus story assertions |
| Click, input and selection | A real click on an enabled link follows `href`; a disabled link has no `href` and cannot navigate | A story play clicks a disabled link and asserts `href` is absent; navigation itself is left to the native anchor | `play` results |
| Tab and Focus | The anchor is reachable by keyboard and the focus border appears only on keyboard focus | A Focus story tabs with a real keyboard and reads the computed border width, color, padding and radius | `play` results |
| Nested parts identity | No nested kit part is used, as §4 records, so no child test id is expected inside the anchor | `pnpm ai:check Link` reads the approved Nested parts table | Check output |
| Nested part to composite callback | Not applicable: no nested shared Button or IconButton | Not run | Recorded as not applicable |
| Existing behavior preserved | `disabled`, `external`, the external glyph, the screen-reader span and the i18n wiring behave exactly as before | Read the diff to confirm those blocks are untouched, and confirm the existing stories still pass | Recorded diff scope plus `pnpm ai:verify Link` |
| Existing consumers | `pnpm typecheck` stays clean because the only signature change is one new optional prop | `pnpm typecheck` | Command output |
| Common rules | No raw hex in `Link.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className` | `pnpm ai:check Link` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: Task C maps the Links set onto the existing `Link` part in its own plan file; redefine `default` as Subtle and `inline` as Legal; add an `icon` prop for the trailing arrow; keep today's hover and active rules; use Figma's border focus treatment; reuse existing props; no cleanup; checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-05, `inline` keeps inheriting font size and weight so it matches Figma's Legal typography only inside 12px semibold text; Q-06, the `icon` prop renders the arrow at any size even though Figma defines it only at Medium.
- Reported, not corrected: hovering a subtle link shifts it toward `--color-primary-hover` because today's hover rules are kept verbatim while the resting color changes (Q-03); focus shifts the label by 2px because Figma's focus box genuinely grows (Q-04); rendered label boxes run a px or two over Figma because SF Pro is not installed; the Links set defines no Hover, Disabled, Medium Legal or Small Icon=On variant, so none is invented.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

---
kind: component
component: Callout
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=235-2641&m=dev
facts_complete: true
open_questions: 0
---

# Callout implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: a **new** part, `component: Callout`, in its own plan file `docs/plans/components/Callout.md`. The hook reported `## Target: Callouts · name not decided` and "The Figma name does not match exactly one existing component", and a search of `src/components/` confirms none of the 44 existing parts is named Callout or Callouts. The student's instruction said "update the existing part in place", but there is no existing part with this role, so the conflict was reported and the student chose a new part named `Callout`. Mapping onto `Notification` was offered and rejected, because that part's role is dismissible status messaging with its own kinds, baseline and consumers.

Scope: no `scope_nodes` line, so both variants the hook read are in scope: `235:2640` Property 1=Property Highlight (349×86) and `235:2639` Property 1=Cancelation (361×165).

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task F — build the Figma `Callouts` set. Standing constraints: verify the set name first, reuse existing props where they exist, no cleanup, no extra measurement scripts, checks once at the end.
- Name verification before any work: the hook printed `Callouts · name not decided` and stated the name matches no existing component. A glob of `src/components/*/index.ts` lists 44 parts, none of them Callout or Callouts. Reported to the student, who chose a new part named `Callout`.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, component-set node `235:2641`, pre-read by the prompt hook on 2026-12-11, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-235-2641.json`. Facts read from `facts-…-235-2641.md`, which inlines the base variant code and the icon SVG in full. No variant file was needed beyond the base, because the second variant's code is inlined in the same facts file. The AI called no Figma design tool and ran no `curl`.
- Import and tokens: **no import was run.** The hook did not request one, and every color this node uses is already in the palette: #DDDDDD as `--color-border`, #222222 as `--color-text`, #C13515 as `--color-danger`, #F6D7DF as `--color-accent-01`, #D03660 as `--color-accent-02` and #FFFFFF as `--color-shade-01`. So the palette stays at 20 colors, `docs/plans/tokens.md` revision 3 is untouched, and **no typography re-approval is needed**, contrary to the standing expectation the student set. There is no gradient in this node.
- Commands: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Node 235:2641 holds two content variants. `Property Highlight` is a white bordered box with a short paragraph whose lead sentence is semibold and a 32×32 two-tone brand mark. `Cancelation` is a white bordered box with an 18px semibold heading, then a photo placeholder beside a status word, a name and a reservation code. | An informational callout: a bordered surface that draws attention to a note or to the state of a reservation. It presents content; it does not collect it. | Confirmed by the student: a new part named Callout |
| 누를 수 있는 영역 | Neither variant contains a button, a link or a prototype interaction. The Cancelation variant's extra frames are content frames, and the hook lists every one of them with `surrounds the part=false`. | Nothing is pressable. No button, link or callback is added. | Confirmed by the student: presentational only |
| 클릭/선택/열림 동작 | Not defined by Figma. | None. R04 and C07 forbid declaring a part functional on appearance alone. | Confirmed by the student: presentational only |
| 키보드·포커스 범위 | No Focus variant exists in this set; the only property is `Property 1` with two content values. The hook's extra-layer list asks what those frames mean for focus, and the answer is that they are content, each marked `surrounds the part=false`, so none of them is a focus ring. | The root is a non-focusable `div` and no focus ring is drawn or invented (R02, C05). No Focus story is added, because the required Focus story is gated on Figma declaring a focus state and it does not. | Confirmed by absence in the source |
| disabled 동작 | No Disabled variant exists in this set. | No disabled state and no Disabled story are invented. | Confirmed by absence in the source |
| 배경 | Both variants draw an opaque white root with a 1px #DDDDDD border and a 12px radius. | The root is a raised white surface, bound to `--color-surface-raised` for consistency with the kit's generic Card surface. The story canvas stays a parameter only and never enters the CSS. | AI interpretation, surfaced for the student at approval |

## 3. 기존 부품과 변경 범위

- No existing component has this role, so nothing is modified. `src/components/Notification/` was considered as a mapping target and rejected by the student: its role is dismissible status messaging with Carbon kinds and titles, it has its own baseline entry, stories and consumers, and restyling it would move all of them.
- Files to create: `src/components/Callout/Callout.tsx`, `Callout.css`, `Callout.stories.tsx`, `index.ts`.
- Files not created, with reasons: no `Callout.figma.tsx`, because Code Connect files carry the generator marker and C11 forbids writing that marker by hand; `pnpm ds:gen` owns that file. `components.baseline.json` is not edited, because it is the Carbon-derived scaffold catalog that `scripts/lib/baseline.mjs` feeds to the generator, and Callout is a student Figma part, not a Carbon baseline entry.
- No existing file is touched. No consumer changes, because the part is new.
- Not a git repository, so `ai:check` treats every CSS file as new and its px-literal rule applies to `Callout.css`. Every px value above 2 is written as a token or a `calc(var(--spacing) * n)` multiple; §6 lists each conversion. The icon's sub-32px inner size is carried on the SVG's own width and height attributes, which the rule does not scan.
- `data-testid="ds-callout"` goes on the root, following the kit's `ds-<kebab>` convention that `ai:check` accepts for the name Callout.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file for `235:2641` has no nested-instance section and the hook's pre-analysis carries no "Nested instance facts" table. The hook's "Inner layers" list names `Callout Icons (235:2614)` explicitly as drawn inside this part's own code, needing no Nested parts row. Every other layer is a frame, a text node or the photo placeholder rect.
- Kit `Icon` was considered for the brand mark and rejected on evidence: the quality check requires the original Figma path data to be present in `Callout.tsx` itself, and matching a kit part by appearance is forbidden by R05. The mark is therefore inline SVG here.
- Kit `Text` was considered for the paragraphs and rejected on the evidence recorded for Button, Card and Accordion: it cannot mix a 590-weight lead with a 400-weight remainder inside one paragraph, cannot produce 12px or 18px at 590 through its public props, and passing `className` or `style` to a nested shared part is forbidden. The text stays native `p` and `span` elements styled by this part's own element classes.
- Kit `Card` was considered as a container and rejected: the callout's padding, radius, border and surface values happen to resemble Card's, but Card is a generic content surface with `children`, while this part has two fixed internal layouts. Wrapping one in the other would add a part boundary Figma does not draw.

## 5. Figma 상태·크기 전체 목록

Both variants were read in full.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 235:2640 · `Property 1=Property Highlight` · 349×86 | Read in full; base variant code in the facts file | None. It is a content variant, not an interaction state | Whole callout | It is the base: white root, 1px #DDDDDD border, 12px radius, 24px padding, 8px gap, 349 wide. A paragraph whose lead is 16px weight 590 #222222 and whose remainder is 16px weight 400 #222222, then a 32×32 two-tone mark | Yes, `imgGroup1` | `type="highlight"` with `lead` and `body`; classes `ds-callout--highlight`, `ds-callout__icon` | Confirmed |
| 235:2639 · `Property 1=Cancelation` · 361×165 | Read in full; its code is inlined in the same facts file | None. It is a content variant, not an interaction state | Whole callout | Same white bordered root at 361 wide with 24px padding, then a column with a 24px gap: an 18px weight 590 heading, then a row with a 16px gap holding a 108×72 #DDDDDD placeholder at 12px radius beside a column with a 2px gap, whose first line is "CANCELED" at 12px weight 590 #C13515, then an 8px-gap column with a 16px weight 590 name and a 12px weight 400 code | No | `type="cancelation"` with `heading`, `status`, `name`, `code`, `imageSrc`, `imageAlt`; classes `ds-callout--cancelation` and its element classes | Confirmed |

- Exact range a focus ring would surround, and its basis: there is none. The set declares no Focus state, and every extra frame the hook listed for the Cancelation variant is content marked `surrounds the part=false`, so none of them wraps the part. Recorded here to answer the hook's explicit question.
- States and combinations that genuinely do not exist in Figma: Hover, Pressed, Focus, Disabled, Selected and any size axis. The only property is `Property 1`, with the two content values above.
- Combinations not read and how they are handled: none. Both variants of the only property were read in full.
- Reads that failed, were truncated or are missing: none. The icon SVG body was inlined in the facts file, so no fetch was needed. `Gradient 01`, `02` and `03` still have no values but this node has no gradient. The parent canvas was not read; the callout root is opaque white, so the canvas does not show through and no preview background is needed beyond a story parameter.
- Sub-pixel detail, recorded not corrected: the icon sits inside a 32×32 frame but its artwork is 30.8792×30.3859, centred by Figma's own inset hack at roughly 0.6 and 1.1 from the frame edges. The implementation centres the artwork at its natural size inside a 32×32 flex box, which differs from Figma's offsets by under half a pixel.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Root background, both variants | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | Value matches; four candidates share it and the role is chosen as a raised bordered surface, matching the kit's generic Card | AI interpretation, surfaced for the student at approval |
| Root border, both variants | #DDDDDD / `Neutral 03` | `--color-neutral-03` | `--color-border` | #DDDDDD | Value and role both match | None, confirmed |
| Paragraph, heading, name and code text | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Cancelation photo placeholder | #DDDDDD / `Neutral 03` | `--color-neutral-03` | `--color-border` | #DDDDDD | Value matches exactly; the role name describes a border, not a photo placeholder | Carried from the Card decision the student approved for this same #DDDDDD placeholder. The 16 roles are fixed and C10 forbids re-pointing a shared role for one part |
| "CANCELED" status word | #C13515 / `Error 02` | `--color-error-02` | `--color-danger` | #C13515 | Value and role both match: a cancellation status is a danger message | None, confirmed |
| Brand mark fill | #F6D7DF / `Accent 01` | `--color-accent-01` | none exists | #F6D7DF | No semantic token holds this value | Resolved by the student: bind the exact-value primitive through a CSS class, under the same C09 exception already approved for `neutral-04` in Button and Accordion |
| Brand mark strokes | #D03660 / `Accent 02` | `--color-accent-02` | none exists | #D03660 | No semantic token holds this value | Resolved by the student under the same exception. The mark is two-tone, so a single `currentColor` cannot carry it |

- Component fill versus Figma parent background, separated: the callout root is opaque white in both variants, so unlike Card the canvas never shows through. No preview background is moved into `Callout.css` (R06).
- Basis for choosing among candidates sharing one value: #FFFFFF had four candidates and is bound on role function, a raised bordered surface, with the reasoning recorded rather than picked by value alone (R01). #DDDDDD had one candidate and is used twice, once as a true border and once as a placeholder, the second being the recorded role-name compromise.
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed, so the two accent colors are referenced as primitives under the approved exception instead of inventing roles (R08).
- Token generation path and verification: colors come only through the existing palette; `src/tokens/tokens.css` is never edited directly. Every variable referenced by `Callout.css` is checked against the generated file by `pnpm ai:check Callout` and `pnpm ds:guard`, and rendered values are read back from computed style in the story plays.
- px conversions for the new rules: root padding 24 becomes `calc(var(--spacing) * 6)`; radius 12 becomes `var(--radius-lg)`; border 1px becomes `var(--border-width-thin)`; the highlight gap 8 becomes `calc(var(--spacing) * 2)`; the cancelation column gap 24 becomes `calc(var(--spacing) * 6)`; the row gap 16 becomes `calc(var(--spacing) * 4)`; the inner column gap 2 becomes `calc(var(--spacing) * 0.5)` and its 8 becomes `calc(var(--spacing) * 2)`; the icon box 32 becomes `calc(var(--spacing) * 8)`; the placeholder 108 by 72 becomes `calc(var(--spacing) * 27)` by `calc(var(--spacing) * 18)`; widths 349 and 361 become `calc(var(--spacing) * 87.25)` and `calc(var(--spacing) * 90.25)`. Font sizes 12, 16 and 18 become the matching `--text-type-body-copy-*` tokens with their family, weight and tracking tokens. No height is written as a literal; both variants' heights follow from padding plus content.
- Line height: every text style in this node declares `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in the variant code, so `line-height: normal` is written throughout.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so rendered heights run a few px over Figma's 86 and 165.
- Contrast: #222222 on white is 15.91:1 and #C13515 on white is 5.54:1, both passing. The accent colors are decorative artwork carrying no text.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgGroup1`, node 235:2614, layer `Callout Icons` | Facts-file SVG inlined in full, asset id `4877cbc44fd2b0863f065dbc3eabb419b61a0dac`; four paths. Vector 3: `M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z`. Polygon 1: `M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z`. Vector 1: `M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13`. Vector 2: `M8.77777 0.782981L15.4484 29.542L22.1054 0.782981` | Artwork 30.8792×30.3859 inside a 32×32 frame, centred; Vector 3 filled #F6D7DF; Polygon 1 stroked #D03660 at 2.38321 with the source's own mask; Vector 1 and Vector 2 stroked #D03660 at 1.1916; no rotation | Only `Property 1=Property Highlight`, after the paragraph | `Property 1=Cancelation`, which draws no icon at all | Confirmed from the facts file. All four path strings are copied verbatim into JSX, which the icon-path check requires. The mask and its id are reproduced with the Polygon path because the stroke is masked to the inside of the shape |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `type` | Figma's only property, `Property 1` | `"highlight" \| "cancelation"`, default `"highlight"` | Chooses which of the two Figma layouts renders | Not applicable | Confirmed by the student's choice of a new part |
| `lead` and `body` | Figma 145:1889, one paragraph whose first span is 16px weight 590 and whose remainder is 16px weight 400 | `string`, optional | Rendered as one paragraph with the lead in the semibold style and the body in the regular style, for `type="highlight"` | Not focusable | Confirmed |
| `heading` | Figma 232:2131, "Your reservation", 18px weight 590 | `string`, optional | Rendered as the cancelation heading | Not focusable | Confirmed |
| `status` | Figma 232:2135, "CANCELED", 12px weight 590 in #C13515 | `string`, optional | Rendered in the danger color | Not focusable | Confirmed |
| `name` and `code` | Figma 232:2137 and 232:2138, 16px weight 590 and 12px weight 400 | `string`, optional | Rendered as the two lines under the status | Not focusable | Confirmed |
| `imageSrc` and `imageAlt` | Not a Figma value. The student's instruction, matching the Card contract: the 108×72 #DDDDDD rect is a photo placeholder and real photos come from `my-assets/images` at page-build time | `string`, optional; alt defaults to empty, meaning decorative | When set, an `img` fills the 108×72 block with `object-fit: cover` and a 12px radius. When absent, the flat #DDDDDD placeholder shows | Not focusable; the image is not interactive | Confirmed by the student |
| `className`, `ref` and the remaining native div attributes | Convention of every other part in this repo, for placement only | `string`, ref, native div attributes | Combined as the base class plus the type class plus the passed class, filtered and joined, then spread on the root | Native attributes keep working | Confirmed: placement-only pass-through; page CSS may not restyle the part's internals (P06) |
| `children` | Not offered | Not applicable | Both variants have fixed internal layouts with no free content slot, so accepting children would let a consumer pass content that is silently dropped | Not applicable | AI interpretation, surfaced for the student at approval |
| Any callback, dismiss or press behavior | Not in the Figma read | Not offered | Nothing is wired. No close button, because Figma draws none in either variant | Not applicable | Confirmed by the student: presentational only |

- No `state` prop is created. R02 and the `ai:check` rule against it forbid moving any pseudo-state into a prop, and this set declares none.
- Class names are limited to `ds-callout`, `ds-callout--highlight`, `ds-callout--cancelation` and `ds-callout__*` element classes. No Tailwind utility from the Figma export is copied, because the stack is plain CSS.
- The brand mark SVG is decorative and carries `aria-hidden="true"` with `focusable="false"`; the callout's meaning is carried by its text.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Part identity. The hook reported the name undecided and matching no existing component, while the student's instruction said to update an existing part in place. A search confirms no Callout part exists. | A create a new part named `Callout`; B map onto the existing `Notification`, moving its baseline, stories and consumers; C stop | A, chosen by the student: a new part named Callout | answered in chat |
| Q-02 | The Cancelation variant's 108×72 #DDDDDD rect is a photo placeholder with no raster asset in the read. | A add an `imageSrc` prop with the flat placeholder as its empty state, matching the Card contract; B placeholder only | A, chosen by the student | answered in chat |
| Q-03 | The brand mark is two-tone, #F6D7DF fill and #D03660 strokes, and neither color has a semantic role. | A bind both to `--color-accent-01` and `--color-accent-02` through CSS classes, under the C09 exception already approved for this palette; B flatten the mark to one color so `currentColor` works, losing the design | A, chosen by the student | answered in chat |
| Q-04 | Neither variant shows any interaction, yet a callout could plausibly be dismissible. | A presentational only, no button, callback, keyboard interaction or dismiss; B add a close button and state Figma does not draw | A, chosen by the student | answered in chat |
| Q-05 | The root background #FFFFFF has four candidate roles. The callout is a bordered white box on a page that is itself white. | A bind to `--color-surface-raised`, the role the kit's generic Card surface uses; B bind to `--color-surface` or `--color-bg` | A, as an AI interpretation for consistency with the existing Card surface, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-06 | The part has no free content slot in either variant, so `children` would be silently dropped if accepted. | A omit `children` from the prop type; B accept it and ignore it | A, as an AI interpretation, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-05 and Q-06 are AI interpretations and are restated in the chat summary so the student can reject them at approval. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | Both variants are opaque white with a 1px #DDDDDD border and a 12px radius, so the canvas does not show through. Highlight is 349 wide, Cancelation 361 wide | Open the two stories in a real Storybook iframe and read computed style for the root | Recorded computed values, compared with a device-pixel tolerance so browser zoom and OS scaling cannot produce a false failure |
| Every state and size in scope | The two combinations in §5. Highlight shows the mixed-weight paragraph and the 32×32 mark; Cancelation shows the heading, the placeholder, the danger status, the name and the code | One story per variant, each with a play asserting the rendered text and structure | `play` results from `pnpm ai:verify Callout` |
| Typography | Highlight paragraph 16px, lead at weight 590 and remainder at 400; heading 18px at 590; status 12px at 590 in the danger color; name 16px at 590; code 12px at 400; all with a normal leading and 0 letter-spacing | Computed style on each text element | Recorded computed values |
| Icons and where they appear | The four-path brand mark appears only in the highlight variant, centred in a 32×32 box, filled and stroked from the two accent tokens. The cancelation variant draws no icon | `pnpm ai:check Callout` verifies all four path strings verbatim in `Callout.tsx`; the cancelation story asserts no icon element exists | Check output plus story assertions |
| Click, input and selection | None. The part is presentational, so there is no event to test and none is invented | Confirm no button, link or handler exists in the TSX | Recorded absence of any interactive contract |
| disabled, Tab and Focus | No disabled or focus state exists in the source, and the root is not focusable | Confirm by keyboard that Tab does not stop on the callout | Recorded absence |
| Nested parts identity | No nested kit part is used, as §4 records, so no child test id is expected inside the root | `pnpm ai:check Callout` reads the approved Nested parts table | Check output |
| Nested part to composite callback | Not applicable: no nested shared Button or IconButton | Not run | Recorded as not applicable |
| Color map | Every `var(--color-…)` in `Callout.css` is one of the tokens bound in §6, including the two approved primitive exceptions | The automatic color-map check fires because the facts name matches this part, and `pnpm ds:guard` confirms each reference resolves | Check output |
| Common rules | No raw hex in `Callout.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className`, and no block element inside any button, of which there are none | `pnpm ai:check Callout` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: create a new part named `Callout` rather than mapping onto `Notification`; add an `imageSrc` prop with the flat placeholder as its empty state; bind the two-tone mark to `--color-accent-01` and `--color-accent-02` under the approved C09 exception; keep the part presentational with no dismiss behavior; no cleanup, no extra measurement, checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-05, the white root binds to `--color-surface-raised` for consistency with the kit's Card surface; Q-06, `children` is omitted from the prop type because neither variant has a free content slot.
- Reported, not corrected: the placeholder's #DDDDDD binds to `--color-border`, a role-name compromise carried from the approved Card decision; the icon artwork is centred at its natural size inside the 32×32 frame, differing from Figma's sub-pixel inset hack by under half a pixel; SF Pro is not installed, so rendered heights run a few px over Figma's 86 and 165; the mask id is reproduced verbatim from the source, so two Callouts on one page would duplicate that id, which renders identically but is technically invalid HTML and is flagged for a later fix.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

## 12. Revision 2 — font migration from typography plan revision 7

On 2026-12-13 the student approved typography plan revision 7, which switched the representative font from SF Pro to Inter. This section supersedes every earlier expectation in this plan that names a semibold weight or the missing-font deviation. Nothing else changes and no CSS is edited: this part binds tokens, and the tokens moved.

**What moved**
- `--font-sans` is now `"Inter", system-ui, -apple-system, 'Segoe UI', sans-serif` (declared 1.00) instead of the synthesized system stack, and all 16 generated `--font-type-*` tokens now read `"Inter", var(--font-sans)` instead of `"SF Pro", var(--font-sans)`.
- The generated `--font-weight-type-*-semibold` tokens are regenerated from the Figma import and are not editable by any plan. Inter's Semi Bold declares **600** where SF Pro's declared **590**, so every semibold weight recorded in §5 and §8 of this plan now renders at 600: the highlight paragraph's 16px lead, the cancelation heading at 18px, the "CANCELED" status at 12px, and the 16px name. The 400 weights — the highlight paragraph's remainder and the 12px code — are unchanged.

**Superseded expectations**
- §10's Typography row: the expected computed weight for those four elements is now **600**, not 590.
- §11's "SF Pro is not installed, so rendered heights run a few px over Figma's 86 and 165" no longer describes reality: a real face loads now. Inter's metrics differ from both SF Pro and the system fallback, so both heights are re-measured against Figma at this revision's review rather than carried over.

**Evidence, and the only file this revision edits**
Unlike Navigation, this part's plays have **not** been re-run yet: `pnpm ai:verify` accepts exactly one component name (`scripts/verify-story-play.mjs:13`), and only Navigation was run, which is where the `expected '600' to be '590'` failure was observed. The same token move applies here, so the two `590` assertions in `Callout.stories.tsx` (the highlight lead and the cancelation heading) are expected to fail the same way; that is a prediction from the shared token, not an observed result, and it is confirmed by re-running `ai:verify Callout` at this revision. The only file edited is `Callout.stories.tsx`, whose two `590` assertions become `600`.

**Student decision**
Offered "Fix all four parts", "Navigation only" or "Stop, change nothing" — the four parts being Navigation, Callout, Review and Card, whose plays hardcode the old SF Pro weights — the student chose **"Fix all four parts"**: raise each affected plan one revision recording the Inter weights, update its story assertions, and re-run `ai:verify` for each. `open_questions` stays 0 and no new question is opened; the two weights were already the student's explicit choice in typography revision 7.

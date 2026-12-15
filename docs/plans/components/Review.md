---
kind: component
component: Review
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2429-381&m=dev
facts_complete: true
open_questions: 0
---

# Review implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: a **new** part, `component: Review`, in its own plan file `docs/plans/components/Review.md`. The hook reported `## Target: Reviews · name not decided` and "The Figma name does not match exactly one existing component", and a search of the 44 existing parts confirms none renders a rating scale or a review row. The student was asked before creating the part, per their instruction, and chose a new part named `Review`.

Scope: no `scope_nodes` line, so both variants the hook read are in scope: `2429:387` Review type=Review Scale (309×196) and `2429:535` Review type=Review (535×114).

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task G — build the Figma `Reviews` set. Standing constraints: verify and report the set name first, ask before creating a new part, reuse existing props where possible, no cleanup, no refactor outside this part, no work outside this set, checks once at the end.
- Name verification before any work: the hook printed `Reviews · name not decided` and stated the name matches no existing component. Reported to the student, who chose a new part named `Review`.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, component-set node `2429:381`, pre-read by the prompt hook on 2026-12-12, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-2429-381.json`. Facts read from `facts-…-2429-381.md` plus the named variant file `2429-535` for the Review variant. The AI called no Figma design tool.
- Asset retrieval: the Review variant's star, `imgStar1`, had no SVG body in the facts file. The facts file sanctions downloading it with `curl -s` from `localhost:3845` while Figma is open, and the same route was approved for Card revision 3. It was fetched successfully on the first attempt, with no retry loop, and is reproduced verbatim in §7. Its fill is #F6475F, which differs from the #222222 star used by the Card and Button parts.
- Import and tokens: **no import was run.** The hook did not request one, and every color this node uses is already in the palette: #222222 as `--color-text`, #717171 as `--color-border-strong`, #DDDDDD as `--color-border`, #D3D3D3 as `--color-neutral-04`, #F6475F as `--color-primary-01` and #FFFFFF as `--color-shade-01`. So the palette stays at 20 colors, `docs/plans/tokens.md` revision 3 is untouched, and **no typography re-approval is needed**, contrary to the standing expectation the student set. There is no gradient in this node.
- Commands: `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Node 2429:381 holds two content variants. `Review Scale` is six rows, each a 174-wide label, a 104×4 track with a #222222 fill whose width is the score, and a 12px weight 510 value. `Review` is a white rounded card with a 40×40 avatar circle, a 16px semibold name, a 14px date, a right-aligned star with a 14px rating, and a 14px body paragraph. | An informational review display: either a rating breakdown or one written review. It presents data; it collects and navigates nothing. | Confirmed by the student: a new part named Review |
| 누를 수 있는 영역 | Neither variant contains a button, a link or a prototype interaction. The hook's extra-layer list for the Review variant is entirely content frames, an avatar ellipse, a star and text nodes, each marked `surrounds the part=false`. | Nothing is pressable. No button, link or callback is added. | Confirmed by the student: presentational only |
| 클릭/선택/열림 동작 | Not defined by Figma. | None. R04 and C07 forbid declaring a part functional on appearance alone. | Confirmed by the student |
| 키보드·포커스 범위 | No Focus variant exists in this set; the only property is `Review type` with two content values. The hook asks what the listed frames mean for focus, and the answer is that they are content, each marked `surrounds the part=false`, so none of them is a focus ring. | The root is a non-focusable `div` and no focus ring is drawn or invented (R02, C05). No Focus story is added, because the required Focus story is gated on Figma declaring a focus state and it does not. | Confirmed by absence in the source |
| disabled 동작 | No Disabled variant exists in this set. | No disabled state and no Disabled story are invented. | Confirmed by absence in the source |
| 배경 | The Review variant draws an opaque white root with a 16 radius. The Review Scale variant draws no background at all and is transparent. | The Review root binds to `--color-surface-raised`, consistent with the Card and Callout surfaces. The scale stays transparent and the story canvas shows through, as a parameter only. | AI interpretation, surfaced for the student at approval |
| 스케일 막대의 최대값 | The fill is 100 of a 104 track while the printed value is 4.8. 100 divided by 104 is 0.9615 and 4.8 divided by 5 is 0.96, so the track reads as a 0-to-5 scale. | The fill width is computed as the value over 5, expressed as a percentage of the track. | AI interpretation, surfaced for the student at approval |

## 3. 기존 부품과 변경 범위

- No existing component has this role, so nothing is modified. `ProgressBar` was considered for the scale bars and rejected: it is a single Carbon-derived progress indicator with its own semantics and consumers, while this part draws six labeled score bars plus an entirely separate review card, and mapping one onto the other would drag Carbon semantics into an Airbnb layout.
- Files to create: `src/components/Review/Review.tsx`, `Review.css`, `Review.stories.tsx`, `index.ts`.
- Files not created, with reasons: no `Review.figma.tsx`, because Code Connect files carry the generator marker and C11 forbids writing that marker by hand; `pnpm ds:gen` owns that file. `components.baseline.json` is not edited, because it is the Carbon-derived scaffold catalog and Review is a student Figma part.
- No existing file is touched. No consumer changes, because the part is new.
- Not a git repository, so `ai:check` treats every CSS file as new and its px-literal rule applies to `Review.css`. Every px value above 2 is written as a token or a `calc(var(--spacing) * n)` multiple; §6 lists each conversion. The star's inner size is carried by its own SVG attributes and the 16×16 slot insets, which the rule does not scan.
- `data-testid="ds-review"` goes on the root, following the kit's `ds-<kebab>` convention that `ai:check` accepts for the name Review.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file for `2429:381` has no nested-instance section and the hook's pre-analysis carries no "Nested instance facts" table. Every layer in both variants is a frame, a text node, an ellipse or a star vector. The two assets are drawn inside this part from their Figma sources, which is the template's "none, drawn inside this part from the Figma SVG" case, and neither gets a row because neither is a Figma instance.
- Kit `Icon` was considered for the star and rejected on evidence: the quality check requires the original Figma path data to be present in `Review.tsx` itself, and matching a kit part by appearance is forbidden by R05.
- Kit `ProgressBar` was considered for the scale bars and rejected in §3. Kit `Text` was considered for the labels and rejected on the evidence recorded for Button, Card, Accordion and Callout: it cannot produce 12px at weight 510 with a 26px leading, nor mix 590 and 400 weights across a review card, and passing `className` or `style` to a nested shared part is forbidden.
- Kit `Card` was considered as a container for the Review variant and rejected: the white rounded box is part of this variant's own design, and wrapping it in Card would add a part boundary Figma does not draw and would couple two unrelated parts.

## 5. Figma 상태·크기 전체 목록

Both variants were read in full.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 2429:387 · `Review type=Review Scale` · 309×196 | Read in full; base variant code in the facts file | None. It is a content variant, not an interaction state | Whole part | It is the base: a transparent column with an 8 gap holding six rows. Each row is a 174-wide 14px weight 400 #222222 label, then a 12 gap, then a 104×4 #D3D3D3 track with 4 radius carrying a #222222 fill of the same height and radius, then a 12 gap, then a 12px weight 510 #222222 value at a 26 leading. The six labels are Cleanliness, Accuracy, Communication, Location, Check-in and Value, each with the value 4.8 and a 100-wide fill | No | `type="scale"` with a `scales` array; classes `ds-review--scale`, `ds-review__row`, `ds-review__label`, `ds-review__track`, `ds-review__fill`, `ds-review__value` | Confirmed |
| 2429:535 · `Review type=Review` · 535×114 | Read in full; variant file 2429-535 | None. It is a content variant, not an interaction state | Whole part | An opaque white root with 16 padding and a 16 radius, holding a column with an 8 gap: a row with `justify-between` whose left side is a 40×40 #DDDDDD avatar circle beside a 91-wide column with a 2 gap holding "Hanna" at 16px weight 590 #222222 and "January 2023" at 14px weight 400 #717171, and whose right side is a 48×17 row with a 4 gap holding the star and "4.5" at 14px weight 400 #222222; then the body paragraph at 14px weight 400 #222222 | Yes: `imgEllipse1` (the avatar) and `imgStar1` (the rating star, filled #F6475F) | `type="review"` with `name`, `date`, `rating`, `body`, `avatarSrc`, `avatarAlt`; classes `ds-review--review` and its element classes | Confirmed |

- Exact range a focus ring would surround, and its basis: there is none. The set declares no Focus state, and every extra frame the hook listed for the Review variant is content marked `surrounds the part=false`, so none of them wraps the part. Recorded here to answer the hook's explicit question.
- States and combinations that genuinely do not exist in Figma: Hover, Pressed, Focus, Disabled, Selected and any size axis. The only property is `Review type`, with the two content values above.
- Combinations not read and how they are handled: none. Both variants of the only property were read in full. A `scales` entry count other than six is consumer data, not a Figma combination, and the layout repeats per entry.
- Reads that failed, were truncated or are missing: the star's SVG body was missing from the facts file and was fetched with `curl -s` on the first attempt; the fetch succeeded and the source is reproduced verbatim in §7. `Gradient 01`, `02` and `03` still have no values but this node has no gradient. The parent canvas was not read; the scale variant is transparent so the canvas shows through, and the Review variant is opaque white so it does not.
- Scale fill width, recorded as an interpretation: the fill is 100 of a 104 track for a printed value of 4.8, which is the value over a maximum of 5. The fill width is therefore computed as the value over 5 and expressed as a percentage of the track, so any score renders proportionally rather than only 4.8.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Scale labels and values | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Scale bar fill | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value matches; the role name describes text, not a bar | Resolved under the student's standing instruction to bind exact-value tokens as before. It is the only semantic token holding #222222 |
| Scale bar track | #D3D3D3 / `Neutral 04` | `--color-neutral-04` | none exists | #D3D3D3 | No semantic token holds this value | Resolved by the student in Q-02 as a C09 exception, the same one already approved for this exact color in Button and Accordion. A literal would fail guard error G10 |
| Review root background | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | Value matches; four candidates share it and the role is chosen as a raised white card, consistent with Card and Callout | AI interpretation, surfaced for the student at approval |
| Avatar circle | #DDDDDD / `Neutral 03` | `--color-neutral-03` | `--color-border` | #DDDDDD | Value matches exactly; the role name describes a border, not a photo placeholder | Carried from the Card and Callout decisions the student approved for this same #DDDDDD placeholder |
| Review name | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Review date | #717171 / `Neutral 07` | `--color-neutral-07` | `--color-border-strong` | #717171 | Value matches exactly; the role name describes a border, not secondary text | Carried from the Accordion decision the student approved for this same #717171 body text |
| Review body and rating value | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| Rating star fill | #F6475F / `Primary 01` | `--color-primary-01` | none exists | #F6475F | No semantic token holds this value | Resolved by the student in Q-02 as a C09 exception. This star is pink while the Card and Button stars are #222222, so it cannot share their `currentColor` binding and needs its own class |

- Component fill versus Figma parent background, separated: the Review variant is opaque white and the scale variant is transparent, so only the scale shows the canvas through. The canvas value stays a story parameter and never enters `Review.css` (R06).
- Basis for choosing among candidates sharing one value: #FFFFFF had four candidates and is bound on role function, a raised white card, with the reasoning recorded rather than picked by value alone (R01). #222222 and #DDDDDD each have one exact-value holder.
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed, so the two unmapped colors are referenced as primitives under the approved exception instead of inventing roles (R08).
- Token generation path and verification: colors come only through the existing palette; `src/tokens/tokens.css` is never edited directly. Every variable referenced by `Review.css` is checked against the generated file by `pnpm ai:check Review` and `pnpm ds:guard`, and rendered values are read back from computed style in the story plays.
- px conversions for the new rules: row gap 8 becomes `calc(var(--spacing) * 2)`; label width 174 becomes `calc(var(--spacing) * 43.5)`; bar gap 12 becomes `calc(var(--spacing) * 3)`; track 104 by 4 becomes `calc(var(--spacing) * 26)` by `var(--spacing)`; track and fill radius 4 becomes `var(--radius-sm)`; value leading 26 becomes `calc(var(--spacing) * 6.5)`; root padding 16 becomes `calc(var(--spacing) * 4)`; root width 535 becomes `calc(var(--spacing) * 133.75)`; root radius 16 becomes `calc(var(--spacing) * 4)`, because the palette has no 16 radius token and a spacing multiple is the only sanctioned length form; avatar 40 becomes `calc(var(--spacing) * 10)`; name column 91 becomes `calc(var(--spacing) * 22.75)`; its gap 2 becomes `calc(var(--spacing) * 0.5)`; rating row 48 by 17 becomes `calc(var(--spacing) * 12)` by `calc(var(--spacing) * 4.25)`; star slot 16 becomes `calc(var(--spacing) * 4)` with the source's own percentage insets. Font sizes 12, 14 and 16 become the matching `--text-type-body-copy-*` tokens with their family, weight and tracking tokens; the 510 value weight comes from `--font-weight-medium`.
- Line height: the label, name, date, body and rating styles all declare `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in the variant code, so `line-height: normal` is written for them. The scale value alone declares an explicit `leading-[26px]`, which is written as `calc(var(--spacing) * 6.5)`.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so rendered heights run a few px over Figma's 196 and 114.
- Contrast: #222222 on white is 15.91:1 and #717171 on white is 4.88:1, both passing. The #D3D3D3 track and #F6475F star are graphics carrying no text.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgStar1`, node 2429:511, layer `Star 1` | Fetched with `curl -s` from `http://localhost:3845/assets/3c511148e4d86773d638775665678ebf302fa28a.svg` on the first attempt; one path, data `M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z` | Path box 13.9913×13.3556 inside a 16×16 slot with insets 4.19% top, 6.28% right, 12.34% bottom, 6.28% left; **fill #F6475F**, taken from `--color-primary-01` in code; no stroke; no rotation | Only `Review type=Review`, right-aligned beside the rating value | `Review type=Review Scale`, which draws no star | Confirmed from the fetched source. The path data is copied verbatim into JSX, which the icon-path check requires. Note this star is a different asset id and a different fill from the #222222 star the Card and Button parts use |
| `imgEllipse1`, node 2429:526, layer `Ellipse 1` | Facts-file SVG inlined in full, asset id `e7154950b4856d644dde71708b3ba5b13d340747`; one circle, no path | 40×40, viewBox 0 0 40 40; circle at cx 20 cy 20 r 20, fill #DDDDDD | Only `Review type=Review`, as the avatar placeholder | `Review type=Review Scale` | Confirmed from the facts file. It carries no `path`, so the icon-path check does not apply. It is drawn as a `border-radius` circle in CSS rather than as an SVG, because a single filled circle is exactly what a rounded div produces and the photo slot needs an `img` on top of it |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `type` | Figma's only property, `Review type` | `"scale" \| "review"`, default `"scale"` | Chooses which of the two Figma layouts renders | Not applicable | Confirmed by the student's choice of a new part |
| `scales` | Figma 2429:389 to 2429:429, six label-bar-value rows | `{ label: string; value: number }[]`, default empty | Renders one row per entry: the label, a track whose fill width is the value over 5, and the value printed at 12px weight 510 | Not focusable | Confirmed |
| `name` | Figma 2429:528, "Hanna", 16px weight 590 | `string`, optional | Rendered as the review's author | Not focusable | Confirmed |
| `date` | Figma 2429:529, "January 2023", 14px weight 400 #717171 | `string`, optional | Rendered under the name | Not focusable | Confirmed |
| `rating` | Figma 2429:512, "4.5", 14px weight 400 | `string`, optional | Rendered beside the star; the star renders only when a rating is given | Not focusable | Confirmed |
| `body` | Figma 2429:530, the review paragraph, 14px weight 400 | `string`, optional | Rendered as the review text | Not focusable | Confirmed |
| `avatarSrc` and `avatarAlt` | Not a Figma value. The student's instruction in Q-03, matching the Card and Callout contract: the 40×40 #DDDDDD circle is a placeholder and a real photo can be passed later from `my-assets/images` | `string`, optional; alt defaults to empty, meaning decorative | When set, an `img` fills the 40×40 circle with `object-fit: cover`. When absent, the flat placeholder shows | Not focusable; the image is not interactive | Confirmed by the student |
| `className`, `ref` and the remaining native div attributes | Convention of every other part in this repo, for placement only | `string`, ref, native div attributes | Combined as the base class plus the type class plus the passed class, filtered and joined, then spread on the root | Native attributes keep working | Confirmed: placement-only pass-through; page CSS may not restyle the part's internals (P06) |
| `children` | Not offered | Not applicable | Both variants have fixed internal layouts with no free content slot, so accepting children would let a consumer pass content that is silently dropped | Not applicable | AI interpretation, surfaced for the student at approval |
| Any callback or press behavior | Not in the Figma read | Not offered | Nothing is wired | Not applicable | Confirmed by the student: presentational only |

- No `state` prop is created. R02 and the `ai:check` rule against it forbid moving any pseudo-state into a prop, and this set declares none.
- The scale fill width is set from an inline `style` carrying a percentage computed from `value / 5`. It is a layout value derived from consumer data, not a color, so it does not touch the token rules; the track and fill colors stay in CSS.
- Class names are limited to `ds-review`, `ds-review--scale`, `ds-review--review` and `ds-review__*` element classes. No Tailwind utility from the Figma export is copied, because the stack is plain CSS.
- The star SVG is decorative and carries `aria-hidden="true"` with `focusable="false"`; the rating's meaning is carried by the printed value beside it.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Part identity. The hook reported the name undecided and matching no existing component, and the student's instruction was to ask before creating a new part. | A new part named `Review`; B new part named `Reviews`; C stop | A, chosen by the student: a new part named Review | answered in chat |
| Q-02 | Two colors have no semantic role: the #D3D3D3 scale track (`neutral-04`) and the #F6475F star fill (`primary-01`). The 16 roles are fixed and neither fits one; a literal would fail guard error G10. | A bind both to their primitives under the C09 exception already approved for `neutral-04` in Button and Accordion; B drop both details | A, chosen by the student: approve both C09 exceptions | answered in chat |
| Q-03 | The Review variant's 40×40 avatar is a flat #DDDDDD circle with no raster asset in the read. | A add an `avatarSrc` prop with the flat placeholder as its empty state, matching the Card and Callout contract; B placeholder only | A, chosen by the student | answered in chat |
| Q-04 | Neither variant shows any interaction, yet a review could plausibly expand or link onward. | A presentational only, no button, link, callback or keyboard interaction; B add expand or link behavior Figma does not draw | A, chosen by the student | answered in chat |
| Q-05 | The scale fill is 100 of a 104 track for a printed 4.8, which implies a maximum of 5. Nothing in the read states the maximum. | A compute the fill width as the value over 5, so any score renders proportionally; B hard-code 100 of 104, so every row shows the same width regardless of its value | A, as an AI interpretation from the arithmetic, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-06 | The Review root is opaque white and four candidate roles hold #FFFFFF. | A bind to `--color-surface-raised`, consistent with the Card and Callout surfaces; B bind to `--color-surface` or `--color-bg` | A, as an AI interpretation for consistency across the student's white card surfaces, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-07 | The Review root radius is 16 and the palette has no 16 radius token; the nearest are 12 and `full`. | A express it as `calc(var(--spacing) * 4)`, the only sanctioned length form above 2; B use `--radius-lg` at 12, an approximation; C add a radius token, which the fixed generation path forbids | A, as an AI interpretation, surfaced here for the student to reject at approval. A spacing token used as a radius is a naming compromise, recorded here, and keeps the exact 16 value | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-05, Q-06 and Q-07 are AI interpretations and are restated in the chat summary so the student can reject them at approval. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | The scale variant is transparent and the Review variant is opaque white with a 16 radius and 16 padding | Open both stories in a real Storybook iframe and read computed style for the root | Recorded computed values, compared with a device-pixel tolerance so browser zoom and OS scaling cannot produce a false failure |
| Every state and size in scope | The two combinations in §5. The scale shows six rows of label, track, fill and value; the Review shows avatar, name, date, star, rating and body | One story per variant, each with a play asserting the rendered text and structure | `play` results from `pnpm ai:verify Review` |
| Scale geometry | Track 104 by 4 with a 4 radius in #D3D3D3, fill the same height and radius in #222222 at the value's proportion of the track, value at 12px weight 510 with a 26 leading | Computed style on the track, the fill and the value, plus the fill's inline width for a known value | Recorded computed values |
| Typography | Labels, date, body and rating at 14px weight 400; name at 16px weight 590; scale values at 12px weight 510; all with 0 letter-spacing and a normal leading except the scale value's 26 | Computed style on each text element | Recorded computed values |
| Icons and where they appear | The star appears only in the Review variant, 16×16 slot with the source's percentage insets, filled #F6475F, beside the rating. The avatar circle appears only in the Review variant as a 40×40 #DDDDDD disc. The scale variant draws neither | `pnpm ai:check Review` verifies the star path verbatim in `Review.tsx`; the scale story asserts no star and no avatar exist | Check output plus story assertions |
| Click, input and selection | None. The part is presentational, so there is no event to test and none is invented | Confirm no button, link or handler exists in the TSX | Recorded absence of any interactive contract |
| disabled, Tab and Focus | No disabled or focus state exists in the source, and the root is not focusable | Confirm by keyboard that Tab does not stop on the part | Recorded absence |
| Nested parts identity | No nested kit part is used, as §4 records, so no child test id is expected inside the root | `pnpm ai:check Review` reads the approved Nested parts table | Check output |
| Nested part to composite callback | Not applicable: no nested shared Button or IconButton | Not run | Recorded as not applicable |
| Color map | Every `var(--color-…)` in `Review.css` is one of the tokens bound in §6, including the two approved primitive exceptions | The automatic color-map check fires because the facts name matches this part, and `pnpm ds:guard` confirms each reference resolves | Check output |
| Common rules | No raw hex in `Review.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className` | `pnpm ai:check Review` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Review`, `pnpm ai:verify Review`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: create a new part named `Review`; approve both C09 exceptions for `--color-neutral-04` and `--color-primary-01`; add an `avatarSrc` prop with the flat placeholder as its empty state; keep the part presentational; reuse existing props where possible; no cleanup, no refactor outside this part, no work outside this set; checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-05, the scale fill is the value over a maximum of 5; Q-06, the white Review root binds to `--color-surface-raised`; Q-07, the 16 root radius is expressed as a spacing multiple because the palette has no 16 radius token.
- Reported, not corrected: the scale track and the star fill are primitives referenced under an approved C09 exception because no semantic role fits; the avatar placeholder binds to `--color-border`, a role-name compromise carried from Card and Callout; the star here is pink #F6475F while the Card and Button stars are #222222, so it cannot share their `currentColor` binding; SF Pro is not installed, so rendered heights run a few px over Figma's 196 and 114.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

## 12. Revision 2 — font migration from typography plan revision 7

On 2026-12-13 the student approved typography plan revision 7, which switched the representative font from SF Pro to Inter. This section supersedes every earlier expectation in this plan that names the 590 or 510 weights or the missing-font deviation. Nothing else changes and no CSS is edited: this part binds tokens, and the tokens moved.

**What moved — both of this part's non-400 weights**
- `--font-sans` is now `"Inter", system-ui, -apple-system, 'Segoe UI', sans-serif` (declared 1.00) instead of the synthesized system stack, and all 16 generated `--font-type-*` tokens now read `"Inter", var(--font-sans)` instead of `"SF Pro", var(--font-sans)`.
- The review **name** at 16px binds a generated `--font-weight-type-*-semibold` token, which is regenerated from the Figma import and is not editable by any plan. Inter's Semi Bold declares **600** where SF Pro's declared 590, so the name now renders at 600.
- The scale **value** at 12px binds `--font-weight-medium`, per §6 and Q-05's records. That is a starter role token the typography plan does edit, and revision 7 moved it from **510 to 500** as a recorded font-migration deviation: 510 was SF Pro's Medium axis value and the re-declared `Body Copy/18pt Medium` style now declares 500, which is Inter's Medium. The student was offered the alternative of setting the Figma styles back to 510 and declined it. The interpretation this part relies on is unchanged — the value weight still comes from `--font-weight-medium` — only the number that token carries moved.
- The 400 weights (labels, date, body, rating) and the scale value's fixed 26 leading, which is `calc(var(--spacing) * 6.5)` rather than font-derived, are unchanged.

**Superseded expectations**
- §10's Scale geometry row: "value at 12px weight 510 with a 26 leading" now expects **500** at the same 26 leading.
- §10's Typography row: "name at 16px weight 590; scale values at 12px weight 510" now expects **600** and **500**.
- §11's "SF Pro is not installed, so rendered heights run a few px over Figma's 196 and 114" no longer describes reality: a real face loads now. Inter's metrics differ from both SF Pro and the system fallback, so both heights are re-measured against Figma at this revision's review rather than carried over.

**Evidence, and the only file this revision edits**
This part's plays have **not** been re-run yet: `pnpm ai:verify` accepts exactly one component name (`scripts/verify-story-play.mjs:13`), and only Navigation was run, where the failure `expected '600' to be '590'` was observed. Both token moves here come from the same regeneration, so the two assertions in `Review.stories.tsx` are expected to fail the same way; that is a prediction from the shared tokens, not an observed result, and re-running `ai:verify Review` at this revision confirms or contradicts it. The only file edited is `Review.stories.tsx`: the scale value's `510` becomes `500` and the name's `590` becomes `600`.

**Student decision**
Offered "Fix all four parts", "Navigation only" or "Stop, change nothing" — the four parts being Navigation, Callout, Review and Card, whose plays hardcode the old SF Pro weights — the student chose **"Fix all four parts"**: raise each affected plan one revision recording the Inter weights, update its story assertions, and re-run `ai:verify` for each. `open_questions` stays 0 and no new question is opened; both weights were already the student's explicit choice in typography revision 7.

## 13. Revision 3 — light drop shadow on the review card

Student instruction on 2026-12-15: the white rounded Review card on the live site lost its visible separation from the page, so add a light drop shadow to it (the student first asked on 2026-12-14, then withdrew it to save budget, and now restores it).

**The change is one appended rule in `Review.css`, nothing else:**

```css
.ds-review--review {
  box-shadow: var(--shadow-md);
}
```

- `--shadow-md` is the existing palette token (`0 4px 12px rgba(0,0,0,.08)`, tokens.css:144) — a light shadow, and it is already used by the Notification part, so this adds no new color literal (G10-safe) and no new token.
- Written as a second `.ds-review--review` block appended at the end of the file, the same additive pattern the Card plan uses; no reviewed rule above line 67 is edited. The card keeps its radius, white surface, width and padding exactly as reviewed.
- The `scale` variant is untouched — the rule targets `--review` only.
- No `Review.tsx` change: codeHash stays `07ecfd03…`; cssHash will move when applied.
- No story change: the existing plays assert text, structure, colors and fonts, none of which a box-shadow affects. `pnpm ai:verify Review` re-confirms they still pass.
- Consequences, stated up front: (1) the student's `pnpm ds:review Review` must be re-run after applying, because the cssHash move makes the catalog record stale and blocks page use; (2) the page plan then needs one hash-refresh revision (Review cssHash) and both page digest lines move again.
- Figma deviation: the source draws no shadow on 2429:535. Recorded as the student's explicit instruction, same treatment as the Card star color deviation.

Decision: approve revision 3 as above, or change something.

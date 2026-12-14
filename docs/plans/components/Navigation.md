---
kind: component
component: Navigation
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/kzK9A4WHeQOLS4GrcVWNeG/Redesign-Airbnb-UI-Kit?node-id=2405-2512&m=dev
facts_complete: true
open_questions: 0
---

# Navigation implementation plan

> Confirmed facts, AI interpretation and the student's decisions are kept apart. No implementation file is changed before the student approves. Only the student sets `approved`.

Part name: a **new** part, `component: Navigation`, in its own plan file `docs/plans/components/Navigation.md`. The hook reported `## Target: Navigation · name not decided` and "The Figma name does not match exactly one existing component"; a search of the 44 existing parts confirms none is a navigation or header. The student was asked before creating anything, per their instruction, and chose a new part named `Navigation`.

Scope: no `scope_nodes` line, so all three variants the hook read are in scope: `2405:2513` Main Navigation (1440×81), `2405:2517` Stays Navigation (352×48) and `2405:2528` Expanded Stays Navigation (743×63).

Source: `source_kind: figma`. Not a `starter-spec` part and not a `starter-fix`.

## 1. 요청과 적용 규칙

- Requested work: Task I — build the Figma `Navigation` set. Standing constraints: verify and report the set name first, ask about the name before creating anything, reuse existing props where possible and add new ones only where Figma facts require them, real component state and keyboard accessibility with CSS pseudo-classes for hover and focus and a Focus story only if Figma defines focus, fetch a missing or PNG asset once via the sanctioned `localhost:3845` curl and otherwise report and exclude without retrying, no cleanup, no extra measurement, checks once at the end.
- Name verification before any work: the hook printed `Navigation · name not decided`. Reported to the student, who chose a new part named `Navigation`.
- Common rules read: `docs/ai-component-workflow.md` version 1.0, R01 to R09. Spec read: `docs/ai-design-system-spec.md` version 1.1, G01–G07, C01–C12, V01–V05.
- `docs/ai-api-conventions.md` and `docs/figma-api-contract.md` are named by `docs/ai/work-card.md` §1 but do not exist in this kit. Recorded as missing input, not guessed.
- Figma file, node, read time, cache: `kzK9A4WHeQOLS4GrcVWNeG`, component-set node `2405:2512`, pre-read by the prompt hook on 2026-12-12, cached at `node_modules/.cache/ds-figma/ctx-kzK9A4WHeQOLS4GrcVWNeG-2405-2512.json`. Facts read from `facts-…-2405-2512.md` plus the two named variant files `2405-2517` and `2405-2528`. The AI called no Figma design tool.
- Asset retrieval: none of the thirteen SVG bodies were inlined in the facts file. All thirteen were fetched with a single `curl -s` pass over `localhost:3845`, as the facts file sanctions and the student instructed. Twelve succeeded; **`imgGroup3` returned "Error getting image" and is excluded without retry**, per the student's instruction. The logo, `imgLogo`, is a **PNG** and is therefore not inlined; it becomes a `logoSrc` prop, per the student's decision.
- Import and tokens: **no import was run.** The hook did not request one, and every solid color this node uses is already in the palette. So the palette stays at 20 colors, `docs/plans/tokens.md` revision 3 is untouched, and **no typography re-approval is needed**, contrary to the standing expectation the student set. There is no gradient in this node.
- Commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`, run once at the end.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Three variants of a site-level bar. Main is a full-width 81-tall bar holding a logo, a centred search pill and a login cluster. Stays is the search pill alone at 352×48. Expanded is a 743×63 segmented search bar with four labelled fields and a larger search button. | A presentational navigation surface: it displays identity, search entry points and account entry points. It owns no routing. | Confirmed by the student: a new part named Navigation |
| 누를 수 있는 영역 | Figma draws every cluster as frames and pictures, with no button, link or prototype interaction in any variant. | Rendered as presentational `div` and `span` structure with decorative SVG. No button or anchor is invented, because none is read and C07 forbids declaring an action that the source does not define. | Confirmed by the student's standing rule that interaction follows the kit and the facts; the facts define none here |
| 클릭/선택/열림 동작 | Not defined by Figma in any variant. | None. Consumers wire real behavior by composing this part with Button or Link at page level. | Confirmed by absence in the source |
| 키보드·포커스 범위 | No Focus variant exists in this set; the only property is `Type` with three content values. The hook's extra-layer list is entirely content frames and text, each marked `surrounds the part=false`. | The root and its clusters are non-focusable, and no focus ring is drawn or invented (R02, C05). **No Focus story is added**, because the required Focus story is gated on Figma declaring a focus state and it does not. | Confirmed by absence in the source |
| hover 동작 | No Hover variant exists in this set. | No hover rule is written. Nothing is invented. | Confirmed by absence in the source |
| disabled 동작 | No Disabled variant exists in this set. | No disabled state is invented. | Confirmed by absence in the source |
| 배경 | Main and Expanded roots are #FFFFFF80, a 50 percent translucent white; the Stays root and the search pill are opaque white. | The translucent roots bind to `--color-surface-raised` as a student-approved approximation, because no token can hold an alpha and a literal fails guard error G10. | Confirmed by the student: solid white via --color-surface-raised |

## 3. 기존 부품과 변경 범위

- No existing component has this role, so nothing is modified. `Header`-like roles do not exist among the 44 parts; the closest surfaces are `Card` and `Callout`, neither of which is a site bar.
- Files to create: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`, `index.ts`.
- Files not created, with reasons: no `Navigation.figma.tsx`, because Code Connect files carry the generator marker and C11 forbids writing it by hand; `components.baseline.json` is not edited, because it is the Carbon-derived scaffold catalog.
- No existing file is touched. No consumer changes, because the part is new.
- Not a git repository, so the px-literal rule applies to `Navigation.css`. Every px value above 2 becomes a token or a `calc(var(--spacing) * n)` multiple; §6 lists each conversion. Hairline strokes of 1.5 and 2 stay as SVG attributes, which the rule does not scan.
- `data-testid="ds-navigation"` goes on the root, following the kit's `ds-<kebab>` convention.
- Layout interpretation, recorded: Figma positions Main's three clusters absolutely at left 79, 543 and 1110 inside a fixed 1440 width. Absolute artboard coordinates are not a component contract, so the implementation uses a flex row with `justify-content: space-between` and a fluid `width: 100%`, which reproduces the same left, centre and right grouping at any viewport. Surfaced for the student at approval.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file has no nested-instance section and the hook's pre-analysis carries no "Nested instance facts" table. The hook's "Inner layers" list names `Drop down`, `Login` and `Logo` explicitly as drawn inside this part's own code, needing no Nested parts rows.
- Kit `Button` was considered for the pink search buttons and the login pill and rejected: Figma draws them as frames with no interaction, and wrapping them in real buttons would invent click behavior the source does not define (C07). Consumers compose real buttons at page level.
- Kit `Link` was considered for "Become a Host" and rejected for the same reason: it is a text layer with no href in the source.
- Kit `Text` was considered for every label and rejected on the evidence recorded for the earlier parts: it cannot produce 12px or 13px at weight 590 through its public props, and passing `className` or `style` to a nested shared part is forbidden.

## 5. Figma 상태·크기 전체 목록

All three variants were read in full.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 2405:2513 · Main Navigation · 1440×81 | Read in full; base variant code in the facts file | None. Content variant | Whole bar | Translucent white root with a 1px #DDDDDD border; a 102×32 logo at the left; a centred white search pill with a 1px #EBEBEB border, 28/8/8 padding, fully rounded, holding three 13px labels separated by two vertical #EBEBEB rules and a 32×32 pink search button; a right cluster with "Become a Host" at 14px weight 590, a 16×16 globe outline and an 81×38 white pill holding a 14×9.5 hamburger and a 30px avatar with a pink notification dot | Yes: search button, hamburger, globe, avatar silhouette, notification dot, two vertical rules | `type="main"`; `logoSrc`; `anywhereLabel`, `anyWeekLabel`, `addGuestsLabel`; `hostLabel`; `avatarSrc` | Confirmed |
| 2405:2517 · Stays Navigation · 352×48 | Read in full; variant file 2405-2517 | None. Content variant | Whole bar | The root **is** the search pill: opaque white, 1px #EBEBEB border, fully rounded, 28/8/8 padding, gap 24, holding the same three labels, two vertical rules and the 32×32 pink search button. No logo and no login cluster | Same search button and rules | `type="stays"` with the same label props | Confirmed |
| 2405:2528 · Expanded Stays Navigation · 743×63 | Read in full; variant file 2405-2528 | None. Content variant | Whole bar | Translucent white root with a 1px #D3D3D3 border, fully rounded, 6px horizontal padding and a 1px gap; four field cells with translucent white backgrounds, 24/14 padding and a 4px gap, each a 12px weight 590 label over a 14px weight 400 #717171 value, the first cell rounded on its left; three vertical #D3D3D3 rules between cells; a 48×48 pink search button at the right | Yes: 48×48 search button, three vertical rules | `type="expanded"` with a `fields` array | Confirmed |

- Exact range a focus ring would surround, and its basis: none. The set declares no Focus state and every extra frame the hook listed is content marked `surrounds the part=false`, so none wraps the part. Recorded to answer the hook's explicit question.
- States and combinations that genuinely do not exist in Figma: Hover, Pressed, Focus, Disabled and any size axis. The only property is `Type`, with three values.
- Combinations not read and how they are handled: none within the set. Cross-variant reuse is limited to what the facts show: the search pill and its 32px button appear in Main and Stays, and the vertical rules differ in color between them (#EBEBEB) and Expanded (#D3D3D3), so no rule color is shared across variants.
- Reads that failed, were truncated or are missing: **`imgGroup3` failed with "Error getting image"** on the single sanctioned curl and is excluded without retry. It is the 30×30 base layer of the login avatar, so the avatar's true disc art is unknown; per the student's decision the avatar is reconstructed as a circular disc in `--color-border` carrying the fetched white silhouette and pink dot, and this reconstruction is recorded in §7 and §11 rather than presented as source fact. `imgLogo` is a PNG and is not inlined; it becomes a `logoSrc` prop.
- The parent canvas was not read. Main and Expanded are translucent in Figma; under the approved approximation they are opaque white, so the canvas never shows through and no preview background is needed.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Main and Expanded root background | #FFFFFF80, 50 percent white | none | `--color-surface-raised` | #FFFFFF | **Value does not match**: the source is translucent and the token is opaque | Resolved by the student: solid white via `--color-surface-raised`. No token can hold an alpha because the generator drops it, and a literal fails guard error G10 |
| Main root border | #DDDDDD / `Neutral 03` | `--color-neutral-03` | `--color-border` | #DDDDDD | Value and role both match | None, confirmed |
| Search pill background, Main and Stays | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | Value matches; role chosen as a raised white pill, consistent with Card, Callout, Review and Tabs | AI interpretation, surfaced for the student at approval |
| Search pill border, Main and Stays | #EBEBEB / `Neutral 02` | `--color-neutral-02` | none exists | #EBEBEB | No semantic token holds this value | Resolved by the student under the C09 exception already approved for other neutrals in Button, Accordion, Review and Tabs |
| Main and Stays vertical rules | #EBEBEB / `Neutral 02` | `--color-neutral-02` | none exists | #EBEBEB | As above | Same exception |
| Expanded root border and its vertical rules | #D3D3D3 / `Neutral 04` | `--color-neutral-04` | none exists | #D3D3D3 | No semantic token holds this value | Resolved by the student under the same C09 exception, already approved for this exact color in Button and Accordion |
| Expanded field cell backgrounds | #FFFFFF80 | none | `--color-surface-raised` | #FFFFFF | Approximation, as the root | Same student decision |
| Labels "Anywhere", "Any week", field labels, "Become a Host" | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` | #222222 | Value and role both match | None, confirmed |
| "Add guests" in Main and Stays | #5E5E5E / `Neutral 08` | `--color-neutral-08` | `--color-text-secondary` | #5E5E5E | Value and role both match | None, confirmed |
| Expanded field values | #717171 / `Neutral 07` | `--color-neutral-07` | `--color-border-strong` | #717171 | Value matches; role name describes a border | Carried from the Accordion decision the student approved for this same #717171 body text |
| Search button disc, both sizes | #FF385C / `Primary 02` | `--color-primary-02` | `--color-primary` | #FF385C | Value and role both match | None, confirmed |
| Search button magnifier, notification dot ring | #FFFFFF / `Shade 01` | `--color-shade-01` | `--color-on-primary` | #FFFFFF | Value and role both match: white glyphs on the brand disc | None, confirmed |
| Notification dot disc | #FF385C / `Primary 02` | `--color-primary-02` | `--color-primary` | #FF385C | Value and role both match | None, confirmed |
| Hamburger and globe strokes | #222222 / `Shade 02` | `--color-shade-02` | `--color-text` through `currentColor` | #222222 | Value matches; role is icon strokes in the text color | None, confirmed |
| Avatar silhouette | #FFFFFF in the fetched source | `--color-shade-01` | `--color-on-primary` | #FFFFFF | Value matches; role name is a compromise, chosen for consistency with every other white glyph in this project | AI interpretation, surfaced for the student at approval |
| Avatar disc | not in the source; `imgGroup3` failed | none | `--color-border` | #DDDDDD | Reconstruction, not a Figma value | Resolved by the student: reconstruct the disc with a token so the white silhouette is visible. Recorded as a reconstruction in §7 and §11 |
| Search pill drop shadow | `drop-shadow(0px 4px 2px #0000000a)` | none | none | omitted | Not representable: 4 percent alpha and 2px blur, no token, literal fails G10 | Resolved by the student: omit. The nearest token is three times the alpha and eight times the blur, so approximating would misrepresent the design more than omitting it |

- Component fill versus Figma parent background, separated: after the approved approximation every surface in this part is opaque, so no canvas shows through and no preview background is needed beyond a story parameter.
- Basis for choosing among candidates sharing one value: #FFFFFF recurs as pill background, glyph color and silhouette color. Surface roles take the pills and `--color-on-primary` takes the glyphs, on role function and on consistency with the earlier parts, with each choice recorded (R01).
- New tokens: none. `ds.config.json` sets `synthesize.componentTokens` to false and the 16 roles are fixed, so unmapped neutrals are referenced as primitives under the approved exception (R08).
- px conversions for the new rules: Main bar height 81 becomes `calc(var(--spacing) * 20.25)` and its horizontal padding 80 becomes `calc(var(--spacing) * 20)`; pill padding 28, 8 and 8 become `calc(var(--spacing) * 7)` and `calc(var(--spacing) * 2)`; pill and bar radii 500 and 50 become `var(--radius-full)`; pill gaps 24 and 16 become `calc(var(--spacing) * 6)` and `calc(var(--spacing) * 4)`; search buttons 32 and 48 become `calc(var(--spacing) * 8)` and `calc(var(--spacing) * 12)`; vertical rules 24 and 25 tall and 1 wide use `calc(var(--spacing) * 6)` and `var(--border-width-thin)`; login pill 81 by 38 with radius 29 becomes `calc(var(--spacing) * 20.25)`, `calc(var(--spacing) * 9.5)` and `var(--radius-full)`; hamburger 14 by 9.5 and globe 16 are carried by SVG attributes; avatar 30 and dot 10 become `calc(var(--spacing) * 7.5)` and `calc(var(--spacing) * 2.5)`; Expanded padding 6, cell padding 24 and 14, cell gap 4 and root gap 1 become `calc(var(--spacing) * 1.5)`, `calc(var(--spacing) * 6)`, `calc(var(--spacing) * 3.5)`, `var(--spacing)` and a 1px gap; cell widths 209 and 129 become `calc(var(--spacing) * 52.25)` and `calc(var(--spacing) * 32.25)`. Font sizes 12, 13 and 14 become the matching `--text-type-body-copy-*` tokens with their family, weight and tracking tokens.
- Line height: every text style in this node declares `lineHeight: 100`, proven in the typography audit to mean Auto and confirmed by `leading-[normal]` in all three variant files, so `line-height: normal` is written throughout.
- Font-fallback deviation, unchanged from earlier parts and recorded not corrected (V02): SF Pro is not installed, so rendered heights run a few px over Figma's 81, 48 and 63.
- Contrast: #222222 on white is 15.91:1, #5E5E5E is 6.48:1 and #717171 is 4.88:1, all passing. White on #FF385C is 3.52:1, the known brand-warning carried by every part that uses the primary disc.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgLogo`, node 2405:2516 | **PNG**, asset id `37640204d9db35f46d0e258b7b07ac83a5018eeb` | 102×32 at left 79, top 20 in Main only | Main Navigation | Stays and Expanded | **Not inlined.** A PNG cannot be copied as SVG paths and the kit's icon rules cover SVG only. Resolved by the student as a `logoSrc` prop: the component draws an `img` when supplied and nothing when not |
| `imgGroup2`, search button | Fetched successfully, asset id `ae77ff1a…`; circle r16 fill #FF385C, circle r4 stroke white 2, line stroke white 2 | 32×32 | Main and Stays | Expanded | Confirmed. No `path` element, so no path obligation. Drawn as inline SVG with `--color-primary` and `--color-on-primary` |
| `imgGroup4`, large search button | Fetched successfully, asset id `05887bed…`; circle r24 fill #FF385C, circle r5.98611 stroke white 2.97222, line stroke white 2.97222 | 48×48 | Expanded only | Main and Stays | Confirmed. No `path`. Same token bindings as `imgGroup2` |
| `imgFrame17`, hamburger | Fetched successfully, asset id `e461e6a9…`; three horizontal lines, stroke #222222 at 1.5 | 14×9.5 | Main only | Stays and Expanded | Confirmed. No `path`. Stroke from `currentColor` |
| Globe cluster `imgEllipse11`, `imgEllipse12`, `imgLine8` | Fetched successfully, ids `a3904f2c…`, `8d49ec30…`, `83791420…`; a circle r8 stroke 1.5, an ellipse rx3 ry8 stroke 1.5 and a 16-wide line stroke 1.5, all #222222 | 16×16 combined | Main only | Stays and Expanded | Confirmed. No `path`. Drawn as one inline SVG with three shapes, stroke from `currentColor` |
| `imgLine1`, `imgLine2`, vertical rules | Fetched successfully, ids `5b09306c…`, `904f422b…`; 24×1 lines stroked #EBEBEB, rotated 90 degrees in Figma | 1×24 as drawn | Main and Stays | Expanded | Confirmed. No `path`. Drawn as CSS 1px rules in `--color-neutral-02`, the identical rendered result, as with the Card divider |
| `imgLine11`, Expanded vertical rules | Fetched successfully, id `1716cc13…`; 25×1 line stroked #D3D3D3, rotated 90 degrees | 1×25 as drawn | Expanded only | Main and Stays | Confirmed. No `path`. Drawn as CSS 1px rules in `--color-neutral-04` |
| `imgEllipse8`, notification dot | Fetched successfully, id `b7532e05…`; circle r5.5 fill #FF385C stroke white | 12×12 drawn at 10×10 | Main only | Stays and Expanded | Confirmed. No `path`. Fill `--color-primary`, stroke `--color-on-primary` |
| `imgGroup6`, avatar silhouette | Fetched successfully, id `deaef816…`; two white circles forming a person | 22.5×33.75, clipped to a circle | Main only | Stays and Expanded | Confirmed. No `path`. Fill `--color-on-primary`, clipped by a CSS circular overflow on the avatar disc |
| `imgGroup5`, avatar mask | Fetched successfully, id `d652e8e7…`; a single #737373 circle used only as a mask | 24.375×24.375 | Main only | Stays and Expanded | Confirmed as mask-only: its color never renders. Reproduced as a CSS circular clip instead of an embedded mask image, so no asset and no duplicate id is needed |
| `imgGroup3`, avatar base | **Fetch failed: "Error getting image"** on the single sanctioned attempt | 30×30 | Main only | Stays and Expanded | **Excluded without retry, per the student's instruction.** Its true art is unknown, so the avatar disc is reconstructed in `--color-border` and the gap is reported in §11 |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `type` | Figma's only property, `Type` | `"main" \| "stays" \| "expanded"`, default `"main"` | Chooses which of the three Figma layouts renders | Not applicable | Confirmed by the student's choice of a new part |
| `logoSrc`, `logoAlt` | Figma 2405:2516, a PNG the kit cannot inline | `string`, optional; alt defaults to the part name | Main only: renders an `img` at 102×32 when supplied, nothing when absent | Not focusable; the image is decorative unless alt is set | Confirmed by the student: logoSrc prop, no built-in logo |
| `anywhereLabel`, `anyWeekLabel`, `addGuestsLabel` | Figma I2405:2514;27:9202, 9204 and 9206 | `string`, optional | The three search pill labels in Main and Stays | Not focusable | Confirmed |
| `hostLabel` | Figma I2405:2515;8:187, "Become a Host" | `string`, optional | The right-hand text of the Main login cluster | Not focusable | Confirmed |
| `avatarSrc`, `avatarAlt` | Not a Figma value; the reconstructed disc stands in for the failed `imgGroup3` | `string`, optional; alt defaults to empty, meaning decorative | Main only: when supplied, an `img` fills the 30px disc; otherwise the reconstructed disc with the silhouette shows | Not focusable | Confirmed by the student's reconstruction decision |
| `fields` | Figma 2429-style repeating cells at 2405:2529, 2533, 2537 and 2541 | `{ label: string; value: string }[]`, default empty | Expanded only: one cell per entry, label over value | Not focusable | Confirmed, reusing the lineItems pattern from Card |
| `className`, `ref` and the remaining native div attributes | Convention of every other part in this repo, for placement only | `string`, ref, native div attributes | Combined as the base class plus the type class plus the passed class, filtered and joined, then spread on the root | Native attributes keep working | Confirmed: placement-only pass-through (P06) |
| `children` | Not offered | Not applicable | All three variants have fixed internal layouts with no free content slot | Not applicable | AI interpretation, surfaced for the student at approval |
| Any callback, href or press behavior | Not in the Figma read | Not offered | Nothing is wired; consumers compose Button or Link at page level | Not applicable | Confirmed by absence in the source |

- No `state` prop is created: this set declares no interaction state at all, and R02 forbids moving pseudo-states into props.
- Class names are limited to `ds-navigation`, `ds-navigation--main`, `ds-navigation--stays`, `ds-navigation--expanded` and `ds-navigation__*` element classes. No Tailwind utility from the Figma export is copied.
- Every SVG is decorative and carries `aria-hidden="true"` with `focusable="false"`; the bar's meaning is carried by its visible text.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Part identity. The hook left the name undecided and no existing part matches a site navigation bar. | A new part named `Navigation`; B new part named `Header`; C stop | A, chosen by the student | answered in chat |
| Q-02 | The Main and Expanded roots are #FFFFFF80, a 50 percent white. No token can hold an alpha and a literal fails guard error G10. | A solid white via `--color-surface-raised`; B omit the background; C stop on those variants | A, chosen by the student | answered in chat |
| Q-03 | The logo is a PNG, which cannot be inlined as SVG. | A a `logoSrc` prop with no built-in logo; B exclude the logo entirely | A, chosen by the student | answered in chat |
| Q-04 | The search pill carries `drop-shadow(0px 4px 2px #0000000a)`, a 4 percent alpha hairline no token can express. | A omit it; B approximate with `--shadow-elevation-03`, three times the alpha and eight times the blur | A, chosen by the student: omit | answered in chat |
| Q-05 | `imgGroup3`, the avatar's base layer, failed to fetch, so the avatar's disc art is unknown while its silhouette and dot fetched fine. | A reconstruct the disc in `--color-border` and draw the fetched silhouette and dot on it; B omit the whole avatar cluster | A, chosen by the student. Recorded as a reconstruction, not as source fact | answered in chat |
| Q-06 | Figma positions Main's clusters absolutely inside a fixed 1440 width. | A a fluid flex row with space-between, reproducing left, centre and right grouping at any width; B absolute artboard coordinates, unusable outside 1440 | A, as an AI interpretation, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-07 | The avatar mask asset is a color circle used only for its alpha. | A reproduce it as a CSS circular clip, needing no embedded mask and no duplicate id; B embed the fetched mask as a data URI | A, as an AI interpretation, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-08 | The white avatar silhouette has four same-value candidate roles. | A `--color-on-primary`, consistent with every other white glyph in this project; B `--color-surface` or `--color-bg` | A, as an AI interpretation for consistency, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |

| Q-09 | Revision 3 search API. The student's instruction says the search cells take typed input held in page state, but this part has no callback today: it has three label props and a `fields` array. | A one `onSearchChange(field, value)` callback, the existing props keeping the text and `NavigationField` gaining an optional field id; B one callback per field (`onDestinationChange`, `onDatesChange`, `onGuestsChange`, plus `onFieldChange(index, value)` for expanded); C one index-based `onFieldChange(index, value)` for both variants, which gives the page no field names | A, chosen by the student | answered in chat |
| Q-10 | Revision 3 menu ownership. The instruction names both the hamburger's items (Help / More / Information Centre) and the kit Drop Down in the /listing header, so either this part or the page could render them. The kit `Dropdown` owns its trigger and its own internal state (`Dropdown.tsx:52-57`) and takes no controlled `open` prop, so a copy nested in this part could not be driven by `onMenuToggle` in any case. | A this part only fires `onMenuToggle` and renders no menu; the /listing page composes the kit Drop Down in its header and Home's header keeps none; B this part renders the Drop Down as a nested part with `menuItems` and `menuOpen` props, which would reach every consumer of `type="main"`, Home included | A, chosen by the student | answered in chat |
| Q-11 | Revision 3 focus indicator. Figma declares no Focus state for this set (§2, §5) and the kit forbids inventing accessibility visuals, yet real fields and buttons must show where focus is. | A keep the browser's own focus outline and write no ring in CSS; B draw the kit ring `outline: var(--border-width-thick) solid var(--color-primary)` on `:focus-visible`, the rule `.ds-card:focus-visible` already uses; C remove the outline so nothing changes visually, leaving a keyboard user with no indicator | A, chosen by the student | answered in chat |
| Q-12 | Revision 3 accessible names. The hamburger and the avatar become real buttons and a button needs a name; `avatarAlt` defaults to empty, meaning decorative, so it cannot name the avatar button. | A new optional label props that are never rendered: `menuLabel` default "Menu" and `avatarLabel` default "Account"; B reuse `hostLabel` for the avatar and hard-code "Menu" for the hamburger, adding no prop | A, chosen by the student. The same answer names the Card heart button in that part's revision 5 | answered in chat |
| Q-13 | Revision 3 field width. A static `<span>` label shrink-wraps its text; an `<input>` does not. The pill and the expanded cells are content-driven, so a naive field would widen both bars and change the reviewed layout. | A give each field `size={Math.max(text.length, 1)}` and no width in CSS, so the first paint matches the static label as closely as an average-character-width field allows and the bar grows only while the guest types longer text; B fix each field to a hard-coded `ch` width, which clips long Figma labels; C absolute-position an invisible mirror span per field to measure it, adding DOM the source does not have | A, as an AI interpretation, surfaced here for the student to reject at approval. The interactive stories' measured pill and bar widths are reported against the static ones at review rather than claimed identical | AI interpretation, surfaced for the student at approval |
| Q-14 | Revision 3 conditional rendering. The instruction is additive and forbids any restyle, while the three existing stories assert that this part contains no `button`, `a[href]`, `input` or `[tabindex]` at all. | A render a field only when `onSearchChange` is given and each button only when its own callback is given, so a consumer that passes nothing gets today's exact DOM and the three existing stories stay byte-identical; B always render fields and buttons, which changes the DOM of every current consumer and breaks the reviewed absence assertions | A, as an AI interpretation of the student's "additive API only, no restyle", surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-15 | Revision 3 `aria-expanded`. A toggle button that controls a menu should say whether that menu is showing, but the menu lives in the page (Q-10), so this part cannot know by itself. | A add an optional `menuOpen?: boolean`, default false, used only for `aria-expanded` on the hamburger button and never for rendering; B leave `aria-expanded` out, so a screen reader user gets no announcement | A, as an AI interpretation, surfaced here for the student to reject at approval | AI interpretation, surfaced for the student at approval |
| Q-16 | Revision 3 pointer affordance. The hamburger and the avatar keep exactly the art they had as spans, so nothing else tells a pointer user they are now buttons. | A add `cursor: pointer` in the new button reset class only — no color, size, spacing, border or radius change; B keep the default cursor, so a clickable control does not read as clickable | A, as an AI interpretation, surfaced here for the student to reject at approval. It is the only property this revision adds that Figma does not declare | AI interpretation, surfaced for the student at approval |

All questions are resolved, so `open_questions: 0`. Q-06, Q-07 and Q-08 are AI interpretations and are restated in the chat summary so the student can reject them at approval; revision 3 adds Q-13 to Q-16 as AI interpretations, restated in §13 and in the chat summary. A new student change that alters this content raises the revision and returns the plan to review.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Base state and canvas background | After the approved approximation every surface is opaque white, so no canvas shows through. Main has a 1px #DDDDDD border and an 81 height; Stays is a fully rounded pill; Expanded has a 1px #D3D3D3 border | Open the three stories in a real Storybook iframe and read computed style for each root | Recorded computed values, compared with a device-pixel tolerance so browser zoom and OS scaling cannot produce a false failure |
| Every variant in scope | The three combinations in §5, with their clusters, labels, rules and search buttons in the right places | One story per variant, each with a play asserting structure and colors | `play` results from `pnpm ai:verify Navigation` |
| Typography | 13px labels at 590 and 400, 14px at 590 and 400, 12px at 590, all #222222, #5E5E5E or #717171 per §6, with 0 letter-spacing and a normal leading | Computed style on representative labels in each variant | Recorded computed values |
| Icons and where they appear | The 32px pink search button in Main and Stays, the 48px one in Expanded, the hamburger and globe in Main only, the avatar silhouette and pink dot in Main only, vertical rules in #EBEBEB for Main and Stays and #D3D3D3 for Expanded | Story plays assert presence per variant and absence where Figma draws none. No asset carries a `path`, so the icon-path check has no verbatim obligation | `play` results |
| Click, input and selection | None. The part is presentational, so there is no event to test and none is invented | Confirm no button, link or handler exists in the TSX | Recorded absence of any interactive contract |
| Tab and Focus | No focus state exists in the source and nothing in the part is focusable | Confirm by keyboard that Tab does not stop on the bar | Recorded absence. No Focus story, because the required Focus story is gated on Figma declaring a focus state |
| Nested parts identity | No nested kit part is used, as §4 records | `pnpm ai:check Navigation` reads the approved Nested parts table | Check output |
| Nested part to composite callback | Not applicable: no nested shared Button or IconButton | Not run | Recorded as not applicable |
| Color map | Every `var(--color-…)` in `Navigation.css` is one of the tokens bound in §6, including the approved primitive exceptions | The automatic color-map check fires because the facts name matches this part, and `pnpm ds:guard` confirms each reference resolves | Check output |
| Common rules | No raw hex in `Navigation.css`, no px literal above 2, every referenced variable defined in the generated tokens, no Tailwind class in `className` | `pnpm ai:check Navigation` and `pnpm ds:guard` | Command output, with pass, fail and not-run kept apart |

Required commands, run once at the end per the student's instruction: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`. Command checks and visual source comparison are reported separately. Nothing that has not been run is written up as passed. The result is `READY_FOR_REVIEW` at best, because only the student or instructor can perform the human visual review.

## 11. 사용자 검토

- Student decisions in revision 1: create a new part named `Navigation`; bind the translucent roots to solid `--color-surface-raised`; expose the PNG logo as a `logoSrc` prop with no built-in logo; omit the search pill's hairline shadow; reconstruct the failed avatar base as a `--color-border` disc; approve the C09 exceptions for `--color-neutral-02` and `--color-neutral-04`; no cleanup, no extra measurement, checks once at the end.
- AI interpretations surfaced for rejection at approval: Q-06, Main's absolute artboard positions become a fluid flex row; Q-07, the avatar mask becomes a CSS circular clip; Q-08, the white silhouette binds to `--color-on-primary`.
- Reported, not corrected: `imgGroup3` failed to fetch and is excluded, so the avatar disc is a reconstruction in `--color-border` rather than source art; the logo is consumer-supplied because it is a PNG; the translucent white roots and field cells render opaque; the search pill's hairline shadow is omitted; the #EBEBEB and #D3D3D3 borders and rules are primitives under an approved exception; the white silhouette's role name is a compromise; SF Pro is not installed, so rendered heights run a few px over Figma's 81, 48 and 63.
- Approved revision: none yet.
- Conditions remaining before implementation: the student's explicit approval choice for revision 1 in chat.

The AI summarizes this plan in chat and asks for approval with the choices "Approve revision 1" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line. Auto mode changes nothing here: tools run automatically, every choice stays the student's. The AI never chooses or approves for the student and never asks the student to open or edit this file.

## 12. Revision 2 — font migration from typography plan revision 7

On 2026-12-13 the student approved typography plan revision 7, which switched the representative font from SF Pro to Inter. This section supersedes every earlier expectation in this plan that names a semibold weight or the missing-font deviation. Nothing else changes and no CSS is edited: this part binds tokens, and the tokens moved. Revision 1 was approved, implemented and verified on 2026-12-12, which §11's "Approved revision: none yet" no longer reflects.

**What moved**
- `--font-sans` is now `"Inter", system-ui, -apple-system, 'Segoe UI', sans-serif` (declared 1.00) instead of the synthesized system stack, and all 16 generated `--font-type-*` tokens now read `"Inter", var(--font-sans)` instead of `"SF Pro", var(--font-sans)`.
- The generated `--font-weight-type-*-semibold` tokens are regenerated from the Figma import and are not editable by any plan. Inter's Semi Bold declares **600** where SF Pro's declared **590**, so every semibold weight recorded in §5 and §8 of this plan now renders at 600: the three 13px search-pill labels, "Become a Host" at 14px, and the 12px Expanded cell labels. The 400 weights — the muted "Add guests" label and the Expanded cell values — are unchanged.

**Superseded expectations**
- §10's Typography row: the expected computed weight for those elements is now **600**, not 590.
- §11's "SF Pro is not installed, so rendered heights run a few px over Figma's 81, 48 and 63" no longer describes reality: a real face loads now. Inter's advance widths and natural leading differ from both SF Pro and the system fallback, so the three heights are re-measured against Figma at this revision's review rather than carried over. The part's CSS is unchanged and its heights stay content-driven, so no code follows from this automatically.

**Evidence, and the only file this revision edits**
`pnpm ai:verify Navigation` failed with `expected '600' to be '590'` after the tokens were regenerated. That failure is the evidence for this revision; the assertion was not edited to make a failing check pass, and the revision was raised first. The only file edited is `Navigation.stories.tsx`, whose three `590` weight assertions (the pill label in Main, the host label in Main, and the cell label in Expanded) become `600`, so the plays check what the approved source now declares.

**Student decision**
Offered "Fix all four parts", "Navigation only" or "Stop, change nothing" — the four parts being Navigation, Callout, Review and Card, whose plays hardcode the old SF Pro weights — the student chose **"Fix all four parts"**: raise each affected plan one revision recording the Inter weights, update its story assertions, and re-run `ai:verify` for each. `open_questions` stays 0 and no new question is opened; the two weights were already the student's explicit choice in typography revision 7.

## 13. Revision 3 — real interactivity, added by the student's instruction

On 2026-12-14 the student asked for real interaction in the Main and Expanded variants: search cells that take typed input for destination, dates and guests and store it in page state; an avatar button firing `onAvatarClick`, which the page uses for login and logout; and a hamburger button firing `onMenuToggle` for a Help / More / Information Centre menu. The student's standing rules for this revision: keep every reviewed prop and visual unchanged, add to the API only, no restyle; apply after approval; run `pnpm ai:check Navigation` once; the student then runs `pnpm ds:review Navigation --list` and signs off in their own terminal.

**Where the behavior comes from**

Figma declares no interaction anywhere in this set — §2's "눌 수 있는 영역" and "클릭/선택/열림 동작" rows, §5's three "None. Content variant" cells and §8's last row all record that, and revision 1 was approved on it. Revision 3 adds behavior as an explicit student instruction, which the kit accepts as a source of adopted behavior; nothing is inferred from how the art looks (R04, C07). No Figma tool was called and no design was re-read: the cached facts `facts-kzK9A4WHeQOLS4GrcVWNeG-2405-2512.md` with the variant files `2405-2517` and `2405-2528` remain the visual source and are unchanged. The palette stays at 20 colors, `docs/plans/tokens.md` revision 3 is untouched and typography revision 7 (§12) is untouched, so no import, no token plan and no typography plan follows from this revision.

**Superseded expectations** — replaced by the API below, kept in the record rather than deleted

- §2: "Rendered as presentational `div` and `span` structure … No button or anchor is invented" and "None. Consumers wire real behavior by composing this part with Button or Link at page level" now hold only for a consumer that passes no callback (Q-14).
- §5: the "발생 이벤트 또는 지속 상태" cell of 2405:2513 and 2405:2528 read "None. Content variant"; they now carry the typed-input, click and toggle events below. 2405:2517 (Stays) shares the pill and so shares the typed-input event, which §5 did not list for it.
- §8: the rows for `anywhereLabel` / `anyWeekLabel` / `addGuestsLabel`, for `fields`, for `avatarSrc` / `avatarAlt` and "Any callback, href or press behavior — Not offered" no longer describe the whole API.
- §10: the rows "Click, input and selection — None" and "Tab and Focus — nothing focusable" are replaced by the verification table below.
- `Navigation.stories.tsx`: the `INTERACTIVE` absence assertion keeps its meaning for the three existing stories, which pass no callback and so still render no `button`, `a[href]`, `input` or `[tabindex]`.

**New API — every member optional; nothing existing is renamed, retyped, re-defaulted or removed**

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `onSearchChange` | Student instruction 2026-12-14, Q-09 | `(field: NavigationSearchField, value: string) => void`, optional | When it is given, the pill's three labels (Main and Stays) and the Expanded cells' values render as native `<input type="text">` fields whose value is the existing prop text and whose `placeholder` is that same text, so an emptied field still reads its Figma label. Every keystroke calls it once with the field id and that field's new text. The part stores nothing: the page owns the text, which is what "stored in page state" means | Native text-field keyboard — Tab reaches each field in DOM order, and typing, caret movement and selection are the browser's own. No `disabled` prop is added, because neither the source nor the instruction defines one | Q-09, chosen by the student |
| `NavigationSearchField` | Q-09 | `"destination" \| "dates" \| "checkin" \| "checkout" \| "guests"` | Main and Stays report destination (`anywhereLabel`), dates (`anyWeekLabel`) and guests (`addGuestsLabel`). Expanded reports each cell from `NavigationField.field` when it is given, otherwise from position: first destination, second checkin, third checkout, fourth guests | Not applicable | Q-09, chosen by the student |
| `NavigationField.field` | Q-09 | optional member added to the existing `{ label, value }` shape | Lets the page name a cell's field id instead of relying on position. An existing `fields` array without it keeps working and keeps the positional ids | Not applicable | Q-09; additive to a reviewed type, so no call site breaks |
| `onAvatarClick` | Student instruction, Main only | `() => void`, optional | When it is given, the avatar slot renders as a real `<button type="button">` holding the same disc, the same photo-or-silhouette art and the same notification dot, and fires once per click. The page decides what a click means: the student's page use is login and logout, where the name becomes "ABC" and `avatarSrc` switches to a `users-icon*` picture from `my-assets/images`. The part navigates nowhere and stores nothing | Native button keyboard — Enter and Space fire it, Tab reaches it last in the bar. Focus shows the browser's own outline (Q-11) | Student instruction for the behavior, Q-12 for the name |
| `avatarLabel` | Q-12 | `string`, default `"Account"` | The avatar button's accessible name. It is never rendered, so no visual changes | Announced in place of the decorative `avatarAlt`, whose default stays empty | Q-12, chosen by the student |
| `onMenuToggle` | Student instruction, Main only | `() => void`, optional | When it is given, the hamburger renders as a real `<button type="button">` holding the same three-line SVG and fires once per click. This part renders no menu (Q-10): the /listing page composes the kit Drop Down with Help, More and Information Centre in its header, and Home's header keeps none | Native button keyboard as above | Q-10, chosen by the student |
| `menuLabel` | Q-12 | `string`, default `"Menu"` | The hamburger button's accessible name, never rendered | Not applicable | Q-12, chosen by the student |
| `menuOpen` | Q-15 | `boolean`, default `false` | Drives only `aria-expanded` on the hamburger button, and only when `onMenuToggle` is given. It renders nothing and changes no visual | Announces whether the page's menu is showing | Q-15, AI interpretation |
| The pink search disc | No instruction, and no Figma interaction | unchanged, not a button | Stays presentational in all three variants: it fires no callback because none was requested and the source defines none (C07). Recorded so a later revision can add a search action as an explicit instruction | Not focusable | Confirmed by absence in the instruction and in the source |
| Every row of §8's existing table | Reviewed API | unchanged names, types, defaults and rendering | With no new prop passed, `Navigation` renders today's exact DOM, so all four current call sites — Home's main bar, Home's expanded bar, /listing's main bar and the three stories — are untouched | Unchanged | The student's additive-only rule for this revision |

**Rendering and CSS — additions only**

- `Navigation.tsx`: the three pill labels and the Expanded cell values render as `<input>` elements only when `onSearchChange` is given; the hamburger and the avatar slot render as `<button type="button">` only when their own callback is given. Every SVG keeps its exact geometry, `viewBox`, stroke widths and `aria-hidden="true" focusable="false"`, and no path data changes, so §7's icon obligations are unaffected. Only `span`, `svg`, `img` and `path` sit inside the two new buttons, so no block element is nested in a button.
- `Navigation.css`: two appended rules and nothing else. `.ds-navigation__input` removes the UA field chrome from an input that reuses an existing label class (`border: 0`, `background: transparent`, `padding: 0`, `margin: 0`, `font: inherit`, `color: inherit`), and `.ds-navigation__button` does the same for a button that reuses an existing box class, plus `cursor: pointer` (Q-16). No existing rule is edited, so `.ds-navigation__label`, `.ds-navigation__label--muted`, `__cell-value`, `__menu` and `__avatar-slot` keep their reviewed sizes, tokens and colors; each field keeps its own text tokens because it carries the label class it replaces.
- Field width: `size={Math.max(text.length, 1)}` on each input and no width in CSS (Q-13). An `<input>` measures in average character widths, so the interactive pill and bar can sit a few px from the static ones. The reviewed static rendering is what stays exact; the difference is measured and reported at review, not claimed away.
- DOM order, which is also the Tab order in Main: logo, the pill's three fields, the "Become a Host" text, the globe, the hamburger button, the avatar button — the visual left-to-right order, so no `tabindex` is written anywhere.
- Nested parts: still none, and §4's table stays empty. The Drop Down belongs to the page (Q-10), and the kit `Dropdown` owns its trigger and its internal state, so no child part is rendered inside this part and no child-click play is owed.
- Class names added: `ds-navigation__input` and `ds-navigation__button`, both inside the existing `ds-<name>__*` convention. No Tailwind utility, no inline `style`, no literal color, spacing or radius, no new token.

**Verification for revision 3**

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| The three existing stories | `MainNavigation`, `StaysNavigation` and `ExpandedStaysNavigation` render no `button`, `a[href]`, `input` or `[tabindex]`, and every color, weight, structure and presence assertion still holds | Their play functions are not edited; `pnpm ai:verify Navigation` runs them | `play` results |
| Typed input, Main | Typing into the first field calls `onSearchChange` with `"destination"` and the typed text; the second and third report `"dates"` and `"guests"`; the text shown always comes from the props the page passes | A new `MainNavigationInteractive` story with `fn()` callbacks, `userEvent.type` and `toHaveBeenCalledWith` | `play` results |
| Typed input, Expanded | The four cells report `destination`, `checkin`, `checkout` and `guests`, and a `field` id on a cell wins over its position | A new `ExpandedNavigationInteractive` story, same method | `play` results |
| Avatar click | One click calls `onAvatarClick` exactly once; the button carries `aria-label="Account"` by default and the art inside it is unchanged | `userEvent.click` plus `toHaveBeenCalledTimes(1)` in the same story | `play` results |
| Hamburger click | One click calls `onMenuToggle` exactly once; `aria-expanded` follows `menuOpen`; this part renders no menu, listbox or list of items | Same story, plus an assertion that no menu element exists inside the root | `play` results |
| Tab order | Tab stops on the three fields, then the hamburger, then the avatar, and nowhere else in the bar | `userEvent.tab` with `toHaveFocus` in the interactive story | `play` results |
| Visual sameness | Every reviewed color, size, weight, border and radius is unchanged in both the static and the interactive stories; the only property this revision adds to computed style is `cursor` on the two buttons | Computed style read inside the plays, as §10 already does | Recorded computed values |
| Kit checks | `pnpm ai:check Navigation` reports no problem — including the button rule, which now needs `userEvent.click` and a `toHaveBeenCalled*` assertion in the stories because `Navigation.tsx` holds a `<button>` — and `pnpm typecheck` compiles the widened API | Run once after applying, per the student's instruction | Command output, with pass, fail and not-run kept apart |
| Human sign-off | The student's own review of the part | `pnpm ds:review Navigation --list`, run by the student in their terminal | The student's sign-off record |

Commands for this revision: `pnpm ai:check Navigation` once after applying, and `pnpm typecheck` with it, because a widened API must compile. `pnpm ai:verify Navigation` and `pnpm ds:guard` are the standing pair from §10; this plan runs them once after the Card revision is applied as well, so both parts' new plays are proved in one pass. That timing is surfaced here for the student to reject if they want the pair run per part instead.

**Reported, not corrected**

- The kit `Dropdown` has no controlled `open` prop, so at page level a hamburger click can only show or hide the Drop Down inside the /listing header; the Drop Down's own trigger still opens its list. Recorded now so the page revision plans around it instead of discovering it.
- The student's page use of `onAvatarClick` — the name becomes "ABC" and `avatarSrc` becomes a `users-icon*` picture — differs from `my-docs/inbox/Page2-Listing Detail.md`, which says the logged-in guest is "April" with the initial "A". The instruction of 2026-12-14 is the later word and is what the page revision will follow; the difference is reported here, not silently merged.
- An `<input>` cannot reproduce a shrink-wrapped `<span>` exactly, so the interactive bars are measured and reported rather than claimed identical (Q-13).
- The browser's focus outline is a UA visual, not a Figma one. The student chose it (Q-11), and it is deliberately not written into CSS.
- §11's "Approved revision: none yet" line is stale, as §12 already recorded; revision 3 does not rewrite it.

**Student decision**

The four questions this revision needed were answered in chat on 2026-12-14: Q-09 one `onSearchChange(field, value)`; Q-10 the page composes the Drop Down; Q-11 the browser's own outline; Q-12 new optional label props. Q-13 to Q-16 are AI interpretations and are restated in the chat summary for the student to reject at approval. `open_questions` stays 0 and `facts_complete` stays true, because no new design fact is needed: the visuals do not change.

The AI summarizes this revision in chat and asks for approval with the choices "Approve revision 3" and "Change something". Only after the student picks that approval choice for the plan as it now stands does the AI write the single `status: approved` line, then apply the revision, run `pnpm ai:check Navigation` once, and leave the sign-off to the student's own `pnpm ds:review Navigation --list`.

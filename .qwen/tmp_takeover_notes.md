# 接管笔记 v2（2026-12-15，Navigation rev 5 应用后）

## 状态快照
- Navigation 计划 rev 5 approved 并已应用：`Navigation.tsx` 新增 `showSearch?: boolean`(默认 true) / `surface?: "solid"|"translucent"`(默认 solid)，classes 追加 `ds-navigation--hide-search`、`ds-navigation--surface-translucent`（均仅 Main）；`Navigation.css` 追加 3 条规则（hide-search `> .ds-navigation__pill{display:none}`；translucent root `position:relative;isolation:isolate`；`::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--color-surface-raised);opacity:0.5}`）；stories 新增 `MainNavigationTranslucentNoSearch`（args overlay:true,showSearch:false,surface:"translucent"，play 断言 root 背景 rgba(0,0,0,0)、borderColor 透明、::before opacity "0.5"+rgb(255,255,255)、pill rect.width 0、height 81、paddingLeft 80、borderTopWidth 1px、INTERACTIVE 0）。
- 计划文件已转 LF（曾 397 处 CRLF），解析 OK。
- ai:check Navigation PASS(exit 0)、typecheck PASS、ds:guard PASS(0 err/17 warn)。
- ai:verify Navigation：第一次 proc_105 超时 exit 1 无输出；第二次 proc_107 后台运行中（等终态/复核）。
- dev server http://127.0.0.1:5176/ 仍在跑。pnpm：`"D:\VS Code\npm-global\pnpm.cmd"`。

## ⚠️ 签字范围问题（当前阻塞点）
`ds:catalog Navigation` 显示新签字只记录了**一个** scope 条目：
`[{"props":{"type":"main","menuOpen":false,"overlay":true,"showSearch":false,"surface":"translucent"},"states":["default","focus"]}]`
evidenceId 只有 `Storybook: MainNavigationTranslucentNoSearch`。rev 4 时代的其他条目已被覆盖。

page-flow.mjs:30-41 匹配逻辑：对每个有限属性（options 含 menuOpen/overlay/showSearch/surface + scope.props 键），use.props 值（缺省用组件默认）必须 === scope 值（缺省用默认）；任一 scoped prop 出现在 use.bindings 则整条 scope 不匹配。

后果：
- Home main-nav（{type:main, overlay:true}，showSearch/surface 走默认 true/solid）与唯一条目（showSearch:false, surface:translucent）不匹配 → BLOCKED。
- /listing header（全默认）不匹配 → BLOCKED。
- Home hero-search（type:expanded）需要 expanded 条目 → BLOCKED。

**原因查明（读 human-review.mjs:102-109）**：上次用户在"확인 범위 1/2"里选了 **2（部分确认）**并只输了编号 5，所以只录了例5。**重跑指示：`pnpm ds:review Navigation` → 编号输 `1,2,3,4,5` → 확인 범위/Review scope 选 `1`（全部）**。
推演覆盖：例1=/listing header（全默认+onMenuToggle 绑定不违例，menuOpen 未绑）；例3=hero-search（type expanded）；例4=旧 Home header 用法兼容；例5=新 Home header（overlay+showSearch:false+translucent）。
**rev 17 已写入计划**（`revision: 17, status: review-required`）：Navigation hashes→c57911bb/ed585285；Home main-nav props 加 `"showSearch": false, "surface": "translucent"`；responsive 文本、Q-44、收尾句、## Revision 17 叙述均已加。校验通过（JSON OK、meta OK、两页 pageCss 与现文件字节一致→CSS 无需重生成，HomePage.tsx 加两 props+digest、ListingDetailPage.tsx 仅 digest）。临时 digest 参考：a34b6121…（批准前文本，批准后 status 行改动会重算）。
待批准 rev 17 → status approved → 应用两 tsx（digest 用计划最终 sha256）→ ai:check-page×2、ds:guard、web:build → 用户 commit+push。

## 页面计划 rev 17（待 rev 5 目录全绿后写）
`docs/plans/pages/AirbnbBoutiqueStays.md`（现 rev 16 approved，974 行）：
- 行 4 `revision: 16`→17（先与 status 同次编辑改 review-required，批准后改 approved）。
- 行 38-39 Navigation hashes：`b373b991064153aa48004e3bf32573ca100a053623f2287494e93b2d3aeeca7f`→`c57911bb90e2f2bed47303f7e429fa36b689311e3650346bed5269cff0d183a3`；`1baa26523241ad80f71ea4d2d22791e1a08092a76422c25381502fa33d5c11f2`→`ed585285ecc6b8f0ed7f2d4c18e3130122342a296918535b6187892d6633564b`。
- 行 136 Home main-nav props 追加静态 `"showSearch": false, "surface": "translucent"`（bindings 不含这两名；bindings 只有 logoSrc/hostLabel/avatarSrc/onAvatarClick）。
- 文末加 Revision 17 叙述 + Q 行（Q-44 学生指令两条：去 pill、半透明白；引用组件计划 §15/Q-21/Q-22）。页面 Q 表到 Q-43。
- 应用：HomePage.tsx line 75 JSX 追加 `showSearch={false} surface={"translucent"}`（itemMarkup 对字符串输出 `surface={"translucent"}`、布尔 `showSearch={false}`）；ListingDetail markup/CSS 字节不变；两页首行 digest 重打为计划新 sha256；CSS 不变（无需重生成，但计划文本里 CSS 描述保持）。每文件一次完整保存。
- 收尾：ai:check-page Home、ai:check-page ListingDetail、ds:guard、web:build 各一次；Chromium 实测 1440/1920（半透明白叠照片、pill 消失、hit-test 正常）；清理 .qwen/tmp。
- 最后用户 commit+push（rev 15+16+5+17 一起未提交）。

## ✅ 全部完成（2026-12-15）
- rev 17 已应用并全绿：重签后 scope 5 条齐全（approved_scope）；HomePage.tsx 加 showSearch={false}+surface={"translucent"}、digest f8d27161…；ListingDetailPage.tsx 仅 digest 更新；CSS 无摘要行、无变化。
- ai:check-page Home PASS / ai:check-page ListingDetail PASS（READY_FOR_REVIEW）、ds:guard 0 err/17 warn、web:build PASS（出沙箱跑）。
- 剩最后一步：用户 commit+push（rev 15+16+17、Navigation rev 4+5、Card rev 11+12、vercel.json 等全部未提交），Vercel 自动重建即同步 https://airbnb-smoky-rho.vercel.app 与 https://ds-starter-storybook-two.vercel.app。

## 环境教训（沿用）
- 项目目录 Bash 需 with_additional_permissions（一次性审批会过期）；esbuild/Chromium spawn 需 require_escalated。
- 所有写文件断言 LF；CRLF 漂移毁 digest。
- 页面文件禁分步编辑（page-check 三连击锁）；组件文件每次保存后 auto-check 会跑，保持保存后语法完整。
- 组件 CSS 注释禁写 hex/rgb/hsl 字面量（G10 逐行扫描不跳注释；含 transparent/currentColor 的行豁免）。
- readComponentPlan 调用：`m.readComponentPlan(root,'docs/plans/components/Navigation.md', sourceUrl)`。

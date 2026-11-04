# 13 Page Pattern: Confirm Page

## 1. Purpose & Usage

### 1.1 Positioning

This is a **page composition layer** spec, sitting above the component layer (00–09). It defines **how a standalone high-risk-operation confirmation page is assembled** — the pattern used when a destructive action (remove / detach / decommission) is too consequential for a Modal: the user navigates to a dedicated page that **describes exactly what will be affected** (descriptions + related entity lists) before committing.

**Reference-not-duplicate principle**: component details (Alert variants, table specs, pagination, Switch, breadcrumb) are cited by § number; this document only defines composition rules. When a component spec changes, the component layer wins.

### 1.2 Scope

Any destructive/irreversible operation entered from a list row action that requires a **full-page review of the affected resources** before commit — remove cluster, decommission appliance, detach storage. The page's core is a **Descriptions block** (the「描述列表」), backed by read-only entity tables and a single decision control.

Baseline instance:

- **Figma 414-16114**「01-04OB集群-移除集群」→ implemented in `design-md/woqu/remove-cluster.html`; entered from `cluster-list.html` row「更多」menu →「移除集群」(was a toast placeholder before this page existed).

### 1.3 Usage

1. Confirm the page skeleton per §2;
2. Assemble region by region per §3, following the cited component specs;
3. Accept per §6 Checklist.

---

## 2. Anatomy

```
app-content (T-shape shell: header 48 + sidebar 192, per 02 §; padding 16 24 88 — bottom 88 = footer-bar 64 + 24 clearance)
├─ breadcrumb        12px compact (04 §4.3): parent levels clickable → back to the list, current page N8/500
├─ page-header       ← back icon + title 24px/600 + refresh icon (spin+tooltip, 03 §2.4)
│                    title = the OPERATION name (「移除集群」), overriding the menu-name sync rule
├─ warning alert     full-width Alert (07 §4.1 Warning finalized spec): multi-line tier (.multi-line),
│                    4px left strip, numbered lines, NO close button; margin-bottom 12px
├─ info cards ×N     TWO card types (§3.4), stacked at 16px rhythm:
│   ├─ field-display  basic-info card: title padding-top 20, NO divider, body top 0;
│   │                Descriptions grid 4 cols (label N6 / value N10, column-gap 32 / row-gap 16) — 06 §3.5
│   └─ standard      `.card-ruled`: title padding-top 16 + full-width 1px N3 divider, body top 20;
│                ├─ entity table  read-only .data-table (thead #fff 46px), NO sticky columns, zebra + pagination-bar
│                ├─ nested desc   ob-block: N1 head strip 46px + 3-col desc rows (column-gap 32) in N3 border
│                └─ decision row  label + Switch (the single configurable decision, e.g.「同步移除一体机」)
└─ footer-actions     docked footer-bar 64px (03 §2.9): 取消 + 提交 40px, right-aligned flush with Card edge
```

DOM notes:

- The page is a **standalone HTML** (like the wizard page), not a view inside the list page; the entry row action navigates to it (`window.location.href`).
- All content is **read-only** except the decision Switch and the footer buttons — this page reviews, it does not edit.
- No tab-nav, no filter-bar: a confirm page has no data-exploration affordances.

---

## 3. Assembly Rules

### 3.1 Breadcrumb

| Rule | Value / Reference |
|---|---|
| Specs | 04 §4 (14px standard / 12px compact); confirm pages use **compact 12px / line-height 18px** (04 §4.3), **margin-bottom 8px** (2026-11-03, within the 04 §4.6 range) |
| Parents | clickable, N6, hover primary → navigate back to the list page |
| Current page | the operation name, N8 / 500, not clickable |
| Separator | `/`, N5, margin 0 8px |
| Levels | module → list → operation, ≤3 levels (04 §4.5) |

### 3.2 Page header

| Rule | Value / Reference |
|---|---|
| Back icon | IconPark **1524739**, 16px, N8, hover primary; click → back to list (same as wizard page); **gap to title 16px** (wrap gap 8 + `margin-right: 8px`, keeping title↔refresh at 8) |
| Title | 24px/32px **600** N10 — fixed to the operation name; **overrides the sidebar menu-name sync** (02 §2.4 applies to host pages, not operation pages) |
| Refresh icon | 1282640, 14px, spin-until-done + body-level tooltip「刷新」(03 §2.4 interaction standard) |

### 3.3 Warning alert

| Rule | Value / Reference |
|---|---|
| Variant | **Warning** (07 §4.1): bg `--color-warning-bg`, 1px `--color-warning` border, radius 6 |
| Layout | Full-width Warning Alert per **07 §4.1 (2026-11-03 finalized spec)** — flex icon + content, 4px left semantic strip, padding tiers (single-line / multi-line via the `.multi-line` modifier; this page's numbered warning is multi-line), icon-content gap, text color: all per the component spec |
| Copy | numbered multi-line statement (1、2、3、), continuous lines (no inter-line gap) |
| Close button | **none** — mandatory risk warning (07 §4.1: 强制性风险提示不应提供关闭按钮) |
| Placement | full content width, first block under the page header; **alert → first card gap 12px** (alert carries `margin-bottom: 12px`), card-to-card rhythm stays 16px |

### 3.4 Info cards — two card types (2026-11-03 定稿)

Every card = `.card` (radius 8, shadow-1, per 06 §3.3) + one `.section-title` + one `.section-body`; cards stack at 16px. The **content type decides the card type**:

| Card type | When | Section title | Section body | Implement |
|---|---|---|---|---|
| **Field-display 型** (basic info) | content is a Descriptions grid | padding **20px** 24px 16px, **NO divider** | **padding-top 0** (title's 16px bottom padding spaces it), sides/bottom 24 | `.basic-info-card`; grid per **06 §3.5 Basic Info Card** (global) |
| **标准型** (everything else: entity table / nested desc blocks / decision Switch) | content is tables, sub-blocks, controls | padding **16px** 24px 16px + **full-width 1px N3 divider** (06 §3.3 section-title standard) | **padding-top 20px** (below the divider), sides/bottom 24 | `.card-ruled` |

Shared: title 16px/24px **600** N10, sides 24px, title bottom padding 16px (both types).

Blocks inside standard cards:

| Block | Rule |
|---|---|
| Entity table | `.data-table` standard visual (thead **#ffffff** 46px→occupies 47, N8/400, 1×14px dividers **after each field column** — expand/checkbox control columns are exempt, 06 §4.4; rows 46px, zebra even-N1, hover L1, bottom borders only) — but **NO sticky columns / NO action column**: a read-only review table, not a list page (06 §4.7 machinery does not apply). Column widths as % `<colgroup>` (`table-layout: fixed`); all-white parent background is acceptable for tree variants (06 §4.4 tree-parent row rule) |
| IP value chip | `.ip-tag`: inline-flex, **height 22 = td line-height**, `vertical-align: top` (keeps the 46px row standard — 06 §4.4 inline-flex rule), padding 0 8, white bg + 1px N3 border, radius 4, 12px tabular text — marks network address values (business / intra-net IPs) while plain values (hostname, backup IP) stay as text, per the design file |
| Nested desc block | `.ob-block`: 1px N3 border, radius 6, overflow hidden; header strip bg N1, **46px**, 14px/500 N10, padding 0 16; body padding 20px 16px, row-gap 12; rows are `repeat(3, 1fr)` desc items, **column-gap 32** (same as the Descriptions grid); blocks stack at 16px |
| Decision row | label 14px N10 + 8px + Switch 40×20 (off N4 / on P5, dot 16px, `.2s` transition — generalized from the pwd-modal strong-password Switch); row height 32px |

### 3.5 Footer actions — docked footer-bar (2026-11-03, per **03 §2.9 FooterBar** / OCP `ant-pro-footer-bar`)

| Rule | Value / Reference |
|---|---|
| Bar | `position: fixed; bottom: 0; left: 216px (content left edge; JS-synced `216 − scrollX` on body h-scroll); right: 0; height: 64px; padding: 0 24px; align-items: center` |
| Surface | white + `backdrop-filter: blur(8px)`; **`box-shadow: var(--shadow-1-up)`** (Woqu standard up-shadow, replacing the OCP two-tier); **no top border**; **top corners follow the Card radius (8px 8px 0 0)** |
| Layer | `z-index: 99` (09 §3.3 docked-action-bar tier, below page header 100) |
| Buttons | 取消 (secondary) + 提交 (primary), **height 40px** (03 §2.3 large — primary page action, same as the wizard step-actions), gap 8px, right-aligned **flush with the Card right edge** (bar right = viewport edge; `padding-right` dynamically compensated by the content scrollbar width, per 03 §2.9), **2-char letter-spacing applies** (03 §2.7) |
| Content clearance | page content bottom reserves **64 + 24** (app-content `padding-bottom: 88px`) so the last card is never covered |
| Semantics | 取消 / back / breadcrumb parents all discard and return to the list; 提交 commits: success Message (07 §4.3) → return to the list page |

---

## 4. Page-level Rules

### 4.1 Entry & exit

- **Entry**: list row action (e.g.「更多」→「移除集群」) navigates to the confirm page — it replaces the old toast placeholder.
- **Exit paths** (all return to the source list): back icon, breadcrumb parent levels, 取消. 提交 returns after a success toast (commit + navigate back).

### 4.2 Data display

- Review tables keep the `.data-table` look but drop list-page machinery (sticky columns, action column, th-filter): a confirm page reviews one resource's children, it does not explore a dataset.
- Demo data is **deterministic and copied verbatim from the design file** — design-file placeholder rows (repeated hostnames/IPs) are reproduced as-is, not "improved" (design-file typo/placeholder rule, see HANDOFF trap 6).

### 4.3 Shell consistency

- The shell (header / sidebar / tokens / scrollbar standard / toast / IconPark loader) is copied from the host list page's current standard — when the shell evolves (e.g. font-rendering, scrollbar), pages of this pattern sync **both ways** with the host (same rule as the wizard page).

---

## 5. Anti-patterns

| ❌ Anti-pattern | ✅ Correct |
|---|---|
| Confirming a high-risk remove with a bare toast or a small Modal | Standalone confirm page when the affected resources need review (§1.1); Modal stays for lightweight confirms |
| Editable controls scattered on the page | Everything read-only except the one decision Switch + footer buttons (§2) |
| Sticky columns / action column / th-filter in the review tables | Plain read-only `.data-table` visual, no list-page machinery (§3.4) |
| Title follows the sidebar menu name | Title fixed to the operation name, overriding menu sync (§3.2) |
| Close button on the mandatory warning alert | No close for mandatory risk statements (07 §4.1) |
| In-flow (scrolling) footer actions | Docked footer-bar — fixed 64px, always reachable (§3.5 / 03 §2.9); a flow action bar scrolls out of view on long pages |
| One uniform card style regardless of content | Two card types by content: field-display (no divider, body top 0) vs standard ruled (16px title + divider, body top 20) (§3.4) |
| Fixed px table row heights or 24px IP chips breaking the 46px row | Row heights strictly 46/38 (06 §4.4), inline-flex children `vertical-align: top`, ip-tag 22px (§3.4) |
| "Improving" placeholder data from the design file | Copy design-file placeholders verbatim (§4.2) |

---

## 6. Acceptance Checklist

**Shell & header**
- [ ] Compact breadcrumb (12px / line-height 18px / margin-bottom 8px): parents clickable back to list, current N8/500
- [ ] Back icon + fixed operation title 24px/600 (back↔title gap 16px) + refresh spin/tooltip positioned relative to the icon (show-before-measure, HANDOFF trap 16)
- [ ] Shell identical to the host list page standard (tokens, scrollbar wildcard, toast, IconPark, **no antialiased**)

**Alert**
- [ ] Warning alert full-width per 07 §4.1 finalized spec: multi-line tier (12px 16px padding + left 20px for the 4px strip), icon↔content 12px, numbered lines N9, icon top-aligned, no close button, margin-bottom 12px

**Info cards**
- [ ] Card rhythm 16px; **two card types applied by content** (§3.4): field-display 20px title top / no divider / body top 0; standard ruled 16px title top + full-width 1px divider / body top 20
- [ ] Descriptions grid per 06 §3.5: `repeat(N, 1fr)`, column-gap 32 / row-gap 16, label N6 / value N10, children `min-width: 0`
- [ ] Review tables: thead **#ffffff** 46px(→47) N8/400, dividers after field columns (control columns exempt), rows 46px zebra + hover, bottom borders, % colgroup, **no sticky columns**
- [ ] IP chips **22px** + vertical-align top; nested desc blocks: N1 head strip **46px**, rows column-gap **32**
- [ ] Switch toggles with `aria-checked` sync; visual matches off-N4 / on-P5

**Footer (docked footer-bar, 03 §2.9)**
- [ ] fixed bottom / left 216 / right 0 / height 64 / padding 0 24; white + blur(8px) + `shadow-1-up`; no top border; top corners 8px
- [ ] 取消/提交 **40px**, right-aligned flush with Card right edge (scrollbar-compensated padding-right), 2-char spacing applied
- [ ] Body h-scroll keeps bar aligned (`left = 216 − scrollX`); content clearance 64 + 24 present
- [ ] All exit paths (back / breadcrumb / 取消) return to the list; 提交 → success toast → list

**Entry**
- [ ] Source list row action navigates to the page (no toast placeholder left behind)

---

## 7. References

- **Reference implementation**: `design-md/woqu/remove-cluster.html` (Figma 414-16114); verification `scroll-test/capture-remove-cluster.js` (44 assertions: entry navigation, structure, interactions, exit paths, full-page screenshot); pixel comparison vs design file `scroll-test/render-remove-expanded.js` + `remove-cluster-expanded.png`; footer-bar `scroll-test/footer-align-check.png`.
- **Component specs**: **03 §2.9 FooterBar**(docked action bar)/ 03 §2.2 button disabled / §2.3 sizes / §2.7 char-2 / §2.4 icon interaction; 04 §4 Breadcrumb / §5 Pagination / §7.8.4 (navigation-scenario note); 06 §3.3 section-title standard / §3.5 Basic Info Card / §4.4 table row heights + inline-flex rule + tree-parent row / §4 Table; 07 §4.1 Alert (finalized spec) / §4.3 Message.
- Related page patterns: `10-Page Pattern - List Page.md` (the host that launches it), `11-Page Pattern - Wizard Page.md` (multi-step creation — the confirm page is its destructive counterpart; same docked footer-bar), `12-Page Pattern - Drawer Page.md` (in-context lightweight confirm alternative).

## 附录 A:描述页生成描述模板(无设计稿生成)

按以下模板以文字描述即可生成本标准定义的描述页(无需设计稿);`〔 〕`内为填写位,**缺省项自动走本规范默认值**,只需描述与标准的差异点。

```markdown
【描述页生成描述】

1. 页面
- 页面标题(= 面包屑末级):〔如:移除集群〕
- 面包屑:〔模块名 / 列表名 / 页面名〕〔缺省:OB集群 / OB集群 / 页面标题〕
- 入口:〔来源列表页 + 行操作名〕〔缺省:cluster-list.html 行「更多」菜单〕

2. 警告条
- 类型:〔Warning | Info | Success | Error〕〔缺省:Warning〕
- 行数:〔单行〕或〔多行:编号 1、2、3、… 共 N 条〕〔缺省:多行 3 条〕
- 文案:〔每条文字〕

3. 卡片(按出现顺序逐张描述)
- 字段展示卡(基本信息型,无分割线):
  · 字段:〔label: value〕× N〔如:一体机名称: 10.10.90.154〕
  · 列数:〔2 | 3 | 4〕〔缺省:4〕
- 实体表卡(标准型,标题带分割线):
  · 标题:〔如:主机列表〕
  · 列(从左到右):〔列名:类型〕…  类型可选:文本 | ip-tag(IP 描边值) | 状态点
  · 行:〔条数 + 首行样例〕〔缺省:3 行确定性生成〕
  · 分页:〔有 | 无〕〔缺省:有(共 N 条 ‹ 1 › + 10条/页,prev/next 禁用)〕
- 嵌套描述块卡(标准型):
  · 块:〔块名:内容(每行几项)〕…〔如:Proxy与VIP: VIP 1 项 + OBProxy 3 项;OB实例: OBServer 3 项〕
- 决策开关卡(标准型):
  · 开关:〔label: 默认 on | off〕〔缺省:on〕

4. 底部操作(吸底 footer-bar,自动生成)
- 按钮:〔左按钮 + 右主按钮〕〔缺省:取消 + 提交〕
- 提交反馈:〔toast 文案〕〔缺省:成功提示后返回来源列表〕

5. 差异声明
- 与 13 号标准不一致的点:〔无 | 逐条列出〕〔缺省:无(全按 13 号默认:面包屑 12/18/8、
  卡片两型 20/16、desc 列距 32、行高 46/38、thead 白底、footer-bar 64/左 216)〕
```

> 填写示例见 `design-md/woqu/remove-cluster.html`(移除集群页,与 Figma 414-16114 对照);缺省值即本规范各章节默认标准,组件细节引用 §7 所列组件层章节。

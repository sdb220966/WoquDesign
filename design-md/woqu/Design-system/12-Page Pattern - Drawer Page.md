# 12 Page Pattern: Drawer Page

## 1. Purpose & Usage

### 1.1 Positioning

This is a **page composition layer** spec, sitting above the component layer (00–09). The component spec (07 §4.2) answers "what a Drawer looks like"; this document answers "**how a Drawer-carried page is assembled** — panel anatomy, form/table composition, motion, and responsive behavior".

**Reference-not-duplicate principle**: component details (width tiers, mask color, close paths, select/input specs) are cited by § number; this document only defines composition rules. When a component spec changes, the component layer wins.

### 1.2 Scope

Any task that opens as a sliding panel over the current page instead of navigating away — create/edit forms with embedded editable tables, config editors, import panels. Typical host pages are List Pages (10) or Wizard Pages (11).

Baseline instances:

- **Figma 226-18821**「OB集群-集群参数模板-新建模板」→ implemented in `design-md/woqu/cluster-list.html` (params tab「新建」).
- **Figma 250-27880**「复制模板」→ 同抽屉的复制模式变体(标题「复制模板」+ 参数表预填源模板参数,表单留空),implemented in the same drawer (行操作「复制」打开,copy mode). 引擎版本在 copy 模式下**禁用并默认 4.3**(副本继承源引擎版本,不可改;新建模式可编辑),禁用视觉 = 灰底/N3 边框/N5 文字、无 hover 反馈。预填行与「添加参数」行内「说明 / 是否重启生效 / 取值类型」三列为**只读显示状态**;取值范围 / 默认值同为只读,五列内容随「参数名称」选择按参数字典(PARAM_CATALOG)联动;「参数名称 / 当前值 / 删除」保持操作状态。
- **Figma 234-15350**「应用模板」→ **窄抽屉变体(560 = 07 §4.2 Small 档)**,implemented in the same file (`#param-apply-drawer`,行操作「应用模板」打开)。内容 = 源模板只读元信息(名称 / 引擎版本 / 参数个数 / 需重启,禁用 input 灰底)+ 应用至集群(可选 Select)。**单列布局:1 行 1 个控件满宽**(label 22 + 8 + 控件 32,字段间距 24);确定 = 应用成功 toast(集群可选)。
- **Production interaction baseline**: OCP「新建租户参数模板」drawer (`/tenant?tab=parameterTemplate`) — slide direction/duration, independent-panel scrolling, in-flow actions, and responsive behavior were frame-captured from it.

### 1.3 Usage

1. Confirm the panel skeleton per §2;
2. Assemble region by region per §3, following the cited component specs;
3. Accept per §6 Checklist.

---

## 2. Anatomy

```
host page (any page pattern; dimmed + non-interactive behind mask; document does NOT scroll because of the drawer)
├─ mask        rgba(19,29,48,.45), fixed inset-0, z-index 900
└─ drawer panel  fixed, right-anchored, height = viewport (constant, content-independent), z-index 901
   ├─ header   56px: ✕ close icon (LEFT of title) + title 16px/600
   └─ body     the ONLY vertical scroll surface (overflow-y auto); padding 24px sides / 8px top
      ├─ form section  two-column grid (1fr/1fr, gap 32h / 24v)
      │   └─ field = label 22px (+ help icon / optional tag) + 8px + control 32px
      ├─ section title 14px  →  embedded edit table (optional)
      │   ├─ thead 38px, N8 500, 1×14px vertical dividers
      │   ├─ rows 38px, inline controls (width = column − 16px)
      │   └─ add-row bar 32px, full-width dashed
      └─ actions row   primary(确定) + secondary(取消), in content flow
```

DOM notes:

- The drawer is a **body-level** `position: fixed` pair (mask + panel), independent of any tab pane's DOM scope; JS behavior must therefore be self-contained (see §4.4).
- **Independent scrolling panel**: panel height is locked to the viewport; when content is taller, it scrolls **inside the body** (§4.1) — the panel never grows with content and never joins the document flow.
- No docked footer bar: actions render **in content flow** after the last block (baseline instances both do this; see §5 anti-patterns).

---

## 3. Assembly Rules

### 3.1 Panel & mask (component layer: 07 §4.2)

| Rule | Value / Reference |
|---|---|
| Width tier | Per 07 §4.2 tiers; full-page form drawers use **Full 1280px** right-anchored |
| Panel height | **= viewport height, constant** (fixed positioning; content never stretches the panel — overflow scrolls inside the body, §4.1) |
| Body vertical scroll | The body is the **only** vertical scroll surface (`overflow-y: auto`); its scrollbar hugs the drawer's right edge with the global scrollbar standard (06 §4.7.4) |
| Page scroll lock | **Open locks the page scroll** (`html { overflow: hidden }`, AntD scrollLocker style), **close restores**. Without it the background page's horizontal overflow (wide tables) shows an html horizontal bar which chains a vertical bar — two scrollbars sit next to the drawer body's. Drawer overflow must never route into the page scrollbar |
| Slide-in | **From right**, `translateX(100%) → 0`, **0.3s ease**; mask fades in sync |
| Mask color | `rgb(19, 32, 57) / 45%` |
| Close paths | ✕ icon / mask click / Esc — all three (07 §4.4 path standard) |
| z-order | mask 900 < panel 901 < toast 2000 |

### 3.2 Header

| Rule | Value |
|---|---|
| Close icon | **16×16 svg centered in a 24×24 hit area**, `--color-neutral-6`, hover N8 — easier to hit than a bare icon (adopted from the production OCP drawer) |
| Header geometry | padding 0 24px; icon hit area 24px; gap 8px → **title starts at x=56**; all vertically centered in the 56px header |
| Placement | Icon **left of the title** — intentionally differs from the Modal top-right standard (07 §4.4) |
| Title | 16px / 24px line-height / **600** / N10 (adopted from the production OCP drawer, overriding the earlier 500) |

### 3.3 Form section

| Rule | Value / Reference |
|---|---|
| Grid | `grid-template-columns: minmax(0,1fr) minmax(0,1fr)`; column gap 32px, row gap 24px; every child `min-width: 0` |
| Field block | label 22px + 8px + control 32px (05 §9 Form); textarea variant height 76px, padding 5px 12px |
| Label row | 14px/22px N10; help icon 1282944 (14px, N5) 4px after text; optional tag「(可选)」N6 4px after icon |
| Column placement | Fields flow row-auto by default; left-only forms pin later fields to column 1 explicitly (`grid-column: 1`) |
| Controls | Input / custom-select `width: 100%` of the column; single-select custom-select per 05 §5.1 |

### 3.4 Embedded edit table

| Rule | Value |
|---|---|
| Density | thead **38px content + 1px divider outside** / rows **38px content + 1px divider below = 39px row pitch** (matches the design-file row rhythm 435/474/513) — row-height/divider semantics per the component rule **06 §4.4「行高与分割线的关系」**; compact — *not* the 46px `.data-table` standard; same spec as create-cluster param config table |
| Header | bg N1, text N8 / 500, bottom border 1px N3, **1×14px vertical divider** after each non-last th |
| Cells | white bg, bottom border 1px N3, padding 0 8px, nowrap |
| Inline controls | height 32px, width = column − 16px (cell side padding 8px each) |
| Plain-value cells | 取值范围 / 默认值 etc. render as text, N10, no control |
| Row action | text button `.btn-text` (primary color), e.g. 删除 — removes the row immediately |
| Inline dropdown popup | While open, the select dropdown is **moved out of the table into the drawer-body layer** (`drawer-body` is `position: relative`) and positioned `absolute` in **body-layout coordinates**. Rationale: `.drawer-table-scroll` (`overflow-x: auto`) clips the vertical axis implicitly — an in-table popup stretches a parasitic vertical scrollbar and gets clipped; `fixed` breaks under drawer-transform containing-block offsets and body-scroll timing races. Sub-rules:<br>• **Anchor**: `top = trigger.bottom + 4`, left-aligned, **width = trigger width** (an absolute box without width shrinks to content — always set it alongside top/left, in the same positioning function)<br>• **Scroll & resize**: body-layout coordinates include `body.scrollTop` → stays anchored while the body scrolls; both `table-scroll.scrollLeft` (horizontal) and **window resize** (column layout changes move/resize the trigger) are followed via listeners re-running the same positioning function (single source for top/left/width/max-height)<br>• **Height**: `max-height` fits the remaining viewport space (min 96px), options scroll internally<br>• **Style**: out of its `.custom-select` parent all descendant-selector styles are lost — add the `select-dropdown-floating` class while floating (container chrome + option layout/selected states), remove on close<br>• **Lifecycle**: close/Esc/blank click/tab switch all restore the dropdown to its original DOM position; on open, resolve the dropdown as `querySelector || cs._dd` to tolerate a floating leftover |
| No zebra striping | edit tables are plain white rows with bottom borders |

### 3.5 Add-row bar

| Rule | Value |
|---|---|
| Geometry | full table width × 32px, margin-top 8px, content centered, gap 8px |
| Style | **6px radius**, 4px dashed border N4 (repeating-gradient + mask technique — give the `::before` the same radius, hover bg primary-1); add icon 1290296 12px N8 + label 14px N10 |
| Behavior | appends one default row; the new row's controls must be re-rendered and re-bound immediately (§4.4) |

### 3.6 Actions row

| Rule | Value |
|---|---|
| Buttons | primary 确定 + secondary 取消, min-width 64px × 32px, gap 8px |
| Placement | margin-top 24px after the last block, **in content flow** (not docked to panel bottom) |
| Semantics | 确定 commits; 取消 / ✕ / mask / Esc all discard without commit |

### 3.7 Responsive (windowed viewport)

- Form grid and table are **fully fluid — no scrollbar** while shrinking: form columns are `fr`-based; table column widths are written as **percentages of the spec ratios** (`table-layout: fixed`), so at the Full 1280px panel they equal the design-file pixels and scale down proportionally when windowed.
- **Form breakpoint**: drawer wider than **960px → two columns**; at or below → **single column, inputs capped at 640px** (`grid-template-columns: minmax(0, 640px)` + `justify-content: start`; drawer width = `min(1280px, 100vw)` so the breakpoint equals viewport 960 — implemented as a `@media (max-width: 960px)` query).
- The table carries a content-floor `min-width` (8-column edit table: **960px**). Below that floor the horizontal scrollbar appears **on the table's own scroll wrapper** (a dedicated `overflow-x: auto` container around the table) — the scrollbar hugs the table bottom, **never the drawer body** (production OCP reference behavior; keeps body vertical scrolling and the table's horizontal scrolling independent). The drawer body keeps `overflow-x: auto` only as a passive fallback.
- Scrollbar: **global standard** (06 §4.7.4) — **12px** thick, thumb `--color-neutral-3` default → `--color-neutral-5` on **hover and active**, transparent track, thumb radius 6px. Implemented as **wildcard selectors** (`*::-webkit-scrollbar*`) in the page stylesheet: every scroll surface — the drawer body (vertical, §3.1), the table scroll wrapper (horizontal, above), dropdowns, dialogs, the document — is covered with zero per-container CSS.

---

## 4. Page-level Rules

### 4.1 Motion

- Slide in **from the right edge** only. In Chinese review language,「抽屉从左侧出现」means the panel *travels leftward* into place (i.e. the standard right slide) — never implement a from-left-edge slide; a left-anchored `translateX(-100%)` panel leaves part of itself inside the viewport when closed and blocks the page.
- Duration/easing `0.3s ease`; close reverses; mask and panel animate together.
- **Independent scrolling panel** (finalized 2026-10, frame-verified against the production OCP drawer): the drawer is a `fixed` full-viewport-height panel; content overflow scrolls **inside the drawer body** (`overflow-y: auto`, scrollbar hugging the drawer's right edge, global standard colors). While open the page scroll is **locked** (`html { overflow: hidden }`, restoring on close) so the drawer body's scrollbar is the only one — the background page's own overflow bars must not appear beside it. Never put the drawer into the document flow (a page-level-scroll variant was tried and reverted). Do not re-litigate without new product evidence.

### 4.2 Close & state

- Three close paths; **Esc first collapses any open dropdown**, then closes the drawer.
- Form state is reset on every open (close-destroys-state, 07 §4.2): inputs cleared, selects restored to placeholder, edit rows rebuilt to the default set.

### 4.3 Commit

- Light required-check on 确定: empty required field → warning Message, drawer stays open, focus the field.
- Success: write data (or call the API), refresh the parent list, success Message (07 §4.3), close.

### 4.4 Body-layer implementation

- The drawer lives outside any pane's JS scope: **generic in-pane select handlers do not apply**. Bind selects with a self-owned function and make it **idempotent** (guard with a bound-flag) — re-opening re-runs the reset path and would otherwise double-bind and toggle twice.
- After inserting dynamic rows: re-run icon rendering and re-bind selects on the new subtree only.
- IconPark icon sizing is **font-size driven** (svg width = 1em): `data-ip-size` only sets the svg attribute and is overridden by CSS — to resize an icon set the container's `font-size` (e.g. the 16px close icon inside its 24×24 hit area); hit area comes from explicit width/height.
- Demo data must be deterministic (no random) so screenshots are reproducible (same spirit as 10 §4.2).

---

## 5. Anti-patterns

| ❌ Anti-pattern | ✅ Correct |
|---|---|
| Slide in from the left viewport edge | Right slide only (§4.1) |
| Page-level scrolling: drawer joins the document flow / routes its overflow into the page scrollbar | Independent panel — scroll inside the body; lock page scroll while open (§4.1; a flow-based variant was implemented and reverted, do not revisit without new product evidence) |
| ✕ at panel top-right | ✕ left of the title — top-right is the Modal standard (§3.2) |
| Docked bottom action bar by default | Actions in content flow; dock only if the product explicitly decides for long scrollable forms (§3.6) |
| Fixed px table columns | Percentages of spec ratios (§3.7) |
| Zebra striping in the edit table | White rows + bottom borders (§3.4) |
| Stale form data on reopen | Reset on open (§4.2) |
| N10 header text in the edit table | N8 — headers are labels (§3.4) |
| Missing mask / background still interactive | Mask present; mask click closes; z-order per §3.1 |
| Double-binding selects after reopen | Idempotent bind with bound-flag (§4.4) |

---

## 6. Acceptance Checklist

**Panel & motion**
- [ ] Width per 07 §4.2 tier (Full = 1280px right-anchored); closed panel fully outside the viewport
- [ ] Slide-in 0.3s ease from the right; mask `rgb(19,32,57/.45)` fades in sync
- [ ] z-order: mask < panel < toast; background not clickable through the mask
- [ ] **Independent panel scroll**: drawer height = viewport; content overflow scrolls inside the drawer body (scrollbar on the drawer's right edge, global standard colors); **open locks html scroll (both axes), close restores** — exactly one scrollbar visible at any viewport size

**Header**
- [ ] ✕ 16×16 svg in a 24×24 hit area, N6, hover N8; padding 24 + hit area + gap 8 → title at x=56, weight 600
- [ ] All three close paths work; Esc collapses open dropdowns first

**Form**
- [ ] Two fluid columns, gap 32/24, children `min-width: 0`; field block = 22+8+32
- [ ] No horizontal scrollbar at any common viewport (fluid shrink)

**Edit table**
- [ ] 38px thead/rows; N8 header + 1×14 dividers; white rows, bottom borders only
- [ ] Inline controls 32px, width = column − 16
- [ ] Column widths = spec percentages; proportional shrink confirmed while windowing; horizontal scroll only below the 960px floor, **scrollbar on the table's own wrapper** (not the drawer body)
- [ ] Add-row appends a working (rendered + bound) row; row 删除 removes instantly

**Commit & state**
- [ ] Empty required field → warning Message, drawer stays open
- [ ] Confirm → data lands in the parent list + success Message + drawer closes
- [ ] Reopen → form fully reset to defaults

---

## 7. References

- **Reference implementation**: `design-md/woqu/cluster-list.html` params tab drawer (Figma 226-18821); verification `scroll-test/capture-param-drawer.js` (slide state, structure, windowing floors).
- **Production interaction baseline**: OCP `/tenant?tab=parameterTemplate`「新建租户参数模板」; frame-capture scripts `scroll-test/ref-tenant-capture.js` / `ref-tenant-detail.js`; scroll-mode verification (independent panel, 461px viewport) `scroll-test/ref-scrollmode.js`.
- **Component specs**: 07 §4.2 Drawer (tiers/motion/mask/close), 07 §4.4 close paths, 07 §4.3 Message, 05 §9 Form, 05 §5.1 Select.
- Related page patterns: `10-Page Pattern - List Page.md` (typical host), `11-Page Pattern - Wizard Page.md` (alternative for multi-step flows — prefer a Drawer for single-form tasks).

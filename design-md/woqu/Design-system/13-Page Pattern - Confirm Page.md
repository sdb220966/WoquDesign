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
app-content (T-shape shell: header 48 + sidebar 192, per 02 §)
├─ breadcrumb        12px compact (04 §4.3): parent levels clickable → back to the list, current page N8/500
├─ page-header       ← back icon + title 24px/600 + refresh icon (spin+tooltip, 03 §2.4)
│                    title = the OPERATION name (「移除集群」), overriding the menu-name sync rule
├─ warning alert     full-width Alert (07 §4.1 Warning): numbered multi-line risk statement, NO close button
├─ info cards ×N     white card (06 §4.8), each = section title 16px/600 + one body block:
│   ├─ basic info    Descriptions grid 4 columns (label N6 / value N10, row-gap 16)
│   ├─ entity table  read-only .data-table, NO sticky columns, zebra + pagination-bar (06 §4 / 04 §5)
│   ├─ nested desc   sub-blocks with N1 header strip (44px, 14px/500) + 3-col desc rows in a N3-bordered body
│   └─ decision row  label + Switch (the single configurable decision, e.g.「同步移除一体机」)
└─ footer-actions    取消 (secondary) + 提交 (primary), in content flow, right-aligned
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
| Specs | 04 §4 (14px standard / 12px compact); confirm pages use **compact 12px / line-height 20px**, margin-bottom 12px |
| Parents | clickable, N6, hover primary → navigate back to the list page |
| Current page | the operation name, N8 / 500, not clickable |
| Separator | `/`, N5, margin 0 8px |
| Levels | module → list → operation, ≤3 levels (04 §4.5) |

### 3.2 Page header

| Rule | Value / Reference |
|---|---|
| Back icon | IconPark **1524739**, 16px, N8, hover primary; click → back to list (same as wizard page) |
| Title | 24px/32px **600** N10 — fixed to the operation name; **overrides the sidebar menu-name sync** (02 §2.4 applies to host pages, not operation pages) |
| Refresh icon | 1282640, 14px, spin-until-done + body-level tooltip「刷新」(03 §2.4 interaction standard) |

### 3.3 Warning alert

| Rule | Value / Reference |
|---|---|
| Variant | **Warning** (07 §4.1): bg `--color-warning-bg`, 1px `--color-warning` border, radius 6 |
| Layout | flex, icon (16px orange circle-!) top-aligned with line 1, gap 8; padding 8px 16px |
| Copy | numbered multi-line statement (1、2、3、), 14px/22px N10, continuous lines (no inter-line gap) |
| Close button | **none** — mandatory risk warning (07 §4.1: 强制性风险提示不应提供关闭按钮) |
| Placement | full content width, first block under the page header; **alert → first card gap 12px** (alert carries `margin-bottom: 12px`), card-to-card rhythm stays 16px |

### 3.4 Info cards

| Block | Rule |
|---|---|
| Card + section title | `.card` (radius 8, shadow-1); title 16px/24px **600** N10, padding `24px 24px 16px`; body padding `0 24px 24px` |
| Descriptions grid | `repeat(4, 1fr)`, column-gap 16, row-gap 16; item = label N6 + 8px + value N10, 14px/22px; **every child `min-width: 0`** (equal-width columns, no overflow — global grid rule) |
| Entity table | `.data-table` standard visual (thead 46px N1/N8/400 + 1×14px dividers; rows 46px, zebra even-N1, hover L1, bottom borders only) — but **NO sticky columns / NO action column**: this is a read-only review table, not a list page (sticky/shadow machinery of 06 §4.7 does not apply). Column widths as % `<colgroup>` (`table-layout: fixed`) |
| IP value chip | `.ip-tag`: inline-flex, height 24, padding 0 8, white bg + 1px N3 border, radius 4, 12px tabular text — marks network address values inside tables (business / intra-net IPs) while plain values (hostname, backup IP) stay as text, per the design file |
| Nested desc block | `.ob-block`: 1px N3 border, radius 6, overflow hidden; header strip bg N1, 44px, 14px/500 N10, padding 0 16; body padding 20px 16px, row-gap 12; rows are `repeat(3, 1fr)` desc items (same label/value styles as the Descriptions grid); blocks stack at 16px |
| Decision row | label 14px N10 + 8px + Switch 40×20 (off N4 / on P5, dot 16px, `.2s` transition — generalized from the pwd-modal strong-password Switch); row height 32px |

### 3.5 Footer actions

| Rule | Value / Reference |
|---|---|
| Buttons | 取消 (secondary) + 提交 (primary), 32px, gap 8px, **2-char letter-spacing applies** (03 §2.7) |
| Placement | in content flow after the last card, right-aligned, padding-top 16px — **not docked** (the page is a one-screen review; docking is a wizard-page pattern, 11) |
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
| Docked footer action bar | In-flow right-aligned actions (§3.5) |
| "Improving" placeholder data from the design file | Copy design-file placeholders verbatim (§4.2) |

---

## 6. Acceptance Checklist

**Shell & header**
- [ ] Compact breadcrumb (12px/20px): parents clickable back to list, current N8/500
- [ ] Back icon + fixed operation title 24px/600 + refresh spin/tooltip working
- [ ] Shell identical to the host list page standard (tokens, scrollbar wildcard, toast, IconPark)

**Alert**
- [ ] Warning alert full-width, numbered lines, icon top-aligned, no close button

**Info cards**
- [ ] Section titles 16px/600, padding 24/24/16; card rhythm 16px
- [ ] Descriptions 4-col grid, label N6 / value N10, children `min-width: 0`
- [ ] Review tables: 46px thead N8/400 with dividers, zebra + hover, bottom borders, % colgroup, **no sticky columns**
- [ ] IP chips 24px bordered; nested desc blocks bordered with N1 header strips
- [ ] Switch toggles with `aria-checked` sync; visual matches off-N4 / on-P5

**Footer**
- [ ] 取消/提交 right-aligned in flow, 2-char spacing applied
- [ ] All exit paths (back / breadcrumb / 取消) return to the list; 提交 → success toast → list

**Entry**
- [ ] Source list row action navigates to the page (no toast placeholder left behind)

---

## 7. References

- **Reference implementation**: `design-md/woqu/remove-cluster.html` (Figma 414-16114); verification `scroll-test/capture-remove-cluster.js` (entry navigation, structure, interactions, full-page screenshot); pixel comparison vs design file `scroll-test/render-remove-expanded.js` + `remove-cluster-expanded.png`.
- **Component specs**: 04 §4 Breadcrumb, 07 §4.1 Alert, 06 §4 Table + §4.8 Card, 04 §5 Pagination, 03 §2.2 button disabled / §2.7 char-2 / §2.4 icon interaction, 07 §4.3 Message.
- Related page patterns: `10-Page Pattern - List Page.md` (the host that launches it), `11-Page Pattern - Wizard Page.md` (multi-step creation — the confirm page is its destructive counterpart), `12-Page Pattern - Drawer Page.md` (in-context lightweight confirm alternative).

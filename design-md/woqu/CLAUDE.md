# Woqu Project — Woqu Design System

## Project Overview

This project contains the **Woqu Design System** specification documents and generated HTML prototypes for enterprise database management products. It is based on Ant Design / OceanBase Design with a custom theme and extended business components.

## Directory Structure

```
woqu/
├── CLAUDE.md                # This file
├── Design-system/           # Spec layer (00–10 + 20-page-patterns/, shared across products; NO HTML pages here)
│   ├── 00-DESIGN.md         # Design principles (Natural, Certain, Meaningful, Growing)
│   ├── 01-Foundations.md    # Color system, typography, spacing, radius, shadows
│   ├── 02-Layout Guidelines.md  # T-shaped layout, 24-col grid, responsive breakpoints
│   ├── 03-General.md        # Button & Icon specifications
│   ├── 03-GeneralProject.md # General components - project implementation notes (IconPark/Logo)
│   ├── 04-Navigation.md     # Menu, breadcrumb, pagination, dropdown, steps
│   ├── 05-Data Input Components.md    # Form input specs (incl. §5.6 multi-select filter, §9 Form/Filter)
│   ├── 06-Data Display Components.md  # Card, Table specs (incl. §4.7 sticky columns, §4.9 nested table)
│   ├── 07-Feedback Components.md      # Feedback component specs
│   ├── 08-Chart Specifications.md     # Chart design specs (placeholder)
│   ├── 09-Interaction Specifications.md # Interaction specs (motion/z-index/overlay/focus/timing/a11y)
│   ├── 10-Interaction Paths.md          # Page/feature interaction paths (form criterion / nav exits / transitions / closure) — component layer 10; page-patterns keeps its own 20–24
│   ├── 20-page-patterns/       # Page template layer (composition; numbering continues 25, 26, …)
│   │   ├── 20-Page Pattern - List Page.md   # List page
│   │   ├── 21-Page Pattern - Wizard Page.md # Wizard / step form page
│   │   ├── 22-Page Pattern - Drawer Page.md # Drawer page
│   │   ├── 23-Page Pattern - Confirm Page.md # Destructive confirm page
│   │   ├── 24-Page Pattern - Form Page.md   # Single-page create form
│   │   └── 25-Page Pattern - Statistics Page.md # Statistics result page (block cards + charts; overview/alarm-stats/hardware-health etc.)
│   └── README.md            # Collaboration entry + file index (§2 grouped by layer, §3 prototype page index)
├── prototypes/              # Generated HTML prototypes: product → module → tab-domain
│   └── odm/                 # Product: ODM
│       ├── overview/        # Module: Overview (一级页面; sidebar「概览」)
│       │   └── overview.html            # Overview page (25-Statistics Page; design 261105ODM 0:6196)
│       ├── ob-cluster/      # Module: OB cluster
│       │   ├── cluster-list/            # Tab domain「集群列表」
│       │   │   ├── cluster-list.html   # Cluster list main page (20-List Page)
│       │   │   ├── create-cluster.html # Create-cluster wizard (21-Wizard Page)
│       │   │   ├── remove-cluster.html # Remove-cluster confirm page (23-Confirm Page)
│       │   └── param-template/          # Tab domain「集群参数模板」
│       │       └── param-template.html # Param-template page (20-List + 22-Drawer)
│       ├── ob-tenant/       # Module: OB tenant (single page, no tabs)
│       │   └── ob-tenant.html          # Tenant list page (20-List Page)
│       └── alert-center/    # Module: Alert center (sidebar「告警中心」; single page for now)
│           └── create-alert-rule.html  # Alert-rule form page (24-Form Page; entered from cluster-list header)
├── scroll-test/             # Playwright regression suite (cross-module, root level)
└── HANDOFF*.md              # Session handoff docs: design-decision history (historical paths kept as-is)
```

## Directory Organization Convention

- **New page** → `prototypes/<product-code>/<module-code>/<page>.html` (kebab-case); do NOT put HTML pages in `Design-system/`
- **New module** → create `prototypes/<product-code>/<module-code>/`; **new product** → create `prototypes/<product-code>/`
- **Tab-domain subdirectories**: when one module page hosts multiple tabs, split into `prototypes/<product>/<module>/<tab-domain>/<page>.html` — one directory per tab, the main page named after the tab (e.g. `cluster-list/cluster-list.html`), the tab's action pages (wizard/confirm/form) beside it. Drawers/modals stay embedded in their host page, never standalone files. The tab bar is duplicated on every page with itself active; switching tab = `location.href` to the sibling domain (`../<other-domain>/<page>.html`). No runtime coupling between domains — shell/tokens are duplicated per the self-contained convention
- **Page vs overlay rule (interaction-form criterion)**: whether an action becomes a standalone page is decided ONLY by whether the **content-area list region gets replaced** — replaced (URL jump, list gone) → NEW page: a standalone HTML placed in the tab-domain directory that triggers it, same level as the domain's main page (wizard / confirm / form / detail pages). List region stays (modal / drawer / popover / toast overlaying the list) → embedded in the host page file, never a standalone file. A new page that later grows its own sub-tabs graduates into its own tab-domain directory. Authoritative wording: `Design-system/10-Interaction Paths.md` § 2 (nav exits / page transitions / closure checklist live there too)
- **Reorg thresholds**: revisit the directory structure when a tab-domain exceeds ~10 HTML files or a module exceeds ~8 tab-domain directories
- **Cross-page links**: same-directory pages use relative filenames; cross-directory links use `../<dir>/<page>.html`
- **Regression scripts** live in root `scroll-test/` (cross-module, not per-module)
- When adding a page, register it in `Design-system/README.md` § 3 (prototype page index) and link it to its Page Pattern doc

## Spec Layering (Two Layers)

- **Component layer (`00`–`10`)**: how each component looks/behave — sizes, states, tokens; `09` = in-page micro-interactions, `10-Interaction Paths` = cross-page/feature macro paths.
- **Page pattern layer (`20-page-patterns/`, `20`+)**: how regions compose into a page type — anatomy, assembly rules, anti-patterns, acceptance checklist. Composition docs **reference** component specs by § number and **never duplicate** their content.

## Design Tokens (Quick Reference)

### Colors
- **Neutral**: 10-step scale (N1 `#f5f8fc` → N10 `#131d30`)
- **Primary Blue**: 6-step scale (L1 `#e5f0ff` → L6 `#003fcc`), base = L5 `#005aff`
- **Functional**: Success `#0ac185`, Warning `#ffa21a`, Medium Risk `#ff7937`, Error `#f53f3f`, Critical `#b8004e`

### Spacing & Grid
- Base unit: **8px**
- Layout grid: **24 columns** with 16px gutter
- T-shaped layout: header 48px, sidebar 208px (collapsed 52px)

### Radius & Shadows
- Border radius: 4px (SM) / 6px (MD) / 8px (LG)
- Shadow levels 1-4, defined in `01-Foundations.md`

### Typography
- Font stack: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", "Noto Sans", Arial, sans-serif`
- Body: 14px/400, Headings: 14-16px/500, Page title: 24px/600; 16px text always pairs with line-height 24px
- Text rendering: browser default subpixel (stroke-full, matches OCP reference); **do NOT add** `-webkit-font-smoothing: antialiased` — it grays out strokes on Windows and makes text look thinner than the reference. Spec: 03-General.md § 2.8

## Conventions for Generated HTML Pages

- **Self-contained**: single HTML file with inline CSS and JS, no external dependencies
- **CSS variables** for all design tokens in `:root` (e.g., `--color-neutral-1`, `--color-primary-5`)
- **Semantic token naming**: use Woqu Design token names where possible
- **8px grid compliance**: all spacing, padding, sizing in multiples of 8px
- **Table specs** from `06-Data Display Components.md`: header 46px, compact row 38px, standard row 46px, cell padding 16px horizontal / 8px vertical
- **Button specs** from `03-General.md`: large 40px, medium 32px (default), small 24px
- **Icon specs** from `03-General.md`: default 16px, outlined for auxiliary actions, filled for primary actions
- Use `<colgroup>` for fixed-width table columns (e.g., checkbox column at 40px)
- Filter dropdowns in table headers via `.th-filter` + `.th-filter-dropdown` pattern

## Spec File Reading Order

When implementing a new page, read specs in this order:
1. The matching **Page Pattern** doc first (in `Design-system/20-page-patterns/`) — `20-List Page` for list pages, `21-Wizard Page` for step form pages, `22-Drawer Page` for drawer forms, `23-Confirm Page` for destructive confirmations, `24-Form Page` for single-page create forms (anatomy + checklist)
2. `01-Foundations.md` — color tokens, typography, spacing
3. `02-Layout Guidelines.md` — page structure, grid, responsive rules
4. `03-General.md` — buttons, icons
5. `04-Navigation.md` — sidebar, breadcrumb, pagination
6. The component specs (`05-xx` through `09-xx`) referenced by the Page Pattern doc

## Spec Write-back Rule (MANDATORY)

When a change to a prototype page (e.g. `prototypes/odm/ob-cluster/cluster-list/cluster-list.html`) **establishes or modifies a UI convention** — a size, color, layout rule, interaction pattern, or DOM structure that should apply to future pages of the same type — write it back to the design system **in the same session, without being asked**:

| Rule kind | Write-back target |
|---|---|
| Component-level (a component's size / state / behavior) | The owning `00`–`09` component spec (correct § section) |
| Composition-level (region layout, assembly, page-type-specific rule) | The matching page-type doc in `Design-system/20-page-patterns/`: `20-List Page` / `21-Wizard Page` / `22-Drawer Page` / `23-Confirm Page` / `24-Form Page` |
| New page type emerges (dashboard, detail page, …) | Create the next numbered Page Pattern doc in `20-page-patterns/` (15, 16, …; same five-part structure: anatomy / assembly / page rules / anti-patterns / checklist) |
| User-stated preference or correction | Also save to auto-memory |

Rules:
- **Never duplicate**: composition docs cite component specs by § number; update the referenced section instead of copying its content.
- **Not every change is a convention** — one-off business logic (demo data, page-specific copy) does NOT get written back. When unsure whether a change is a convention, ask the user.
- **Component modifications require spec-sync confirmation** — after any UI component modification (style / structure / interaction / motion), **ask the user** "是否更新到相关组件标准中?" before touching spec files; sync only after confirmation. Exception: changes that establish a new user-confirmed convention (per the table above, or explicitly pre-approved like the scrollbar/status-dot standards) may be written back directly and noted in the reply.
- After write-back, mention in the reply which spec sections were updated.

## Language

- Design spec files are written in **Chinese**（与 01–09 组件层及 10/11/14 页面模板一致；专业术语、Token 名、图标 ID 等可保留英文）
- Generated HTML pages use **Chinese** for UI text (this is a Chinese enterprise product)
- Code comments and variable names are in **English**

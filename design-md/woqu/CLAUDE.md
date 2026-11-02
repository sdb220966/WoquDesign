# Woqu Project — Woqu Design System

## Project Overview

This project contains the **Woqu Design System** specification documents and generated HTML prototypes for enterprise database management products. It is based on Ant Design / OceanBase Design with a custom theme and extended business components.

## Directory Structure

```
woqu/
├── Design-system/           # Design system spec files + generated pages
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
│   ├── 10-Page Pattern - List Page.md   # Page template: list page (composition layer)
│   ├── 11-Page Pattern - Wizard Page.md # Page template: wizard/step form page (composition layer)
│   ├── 12-Page Pattern - Drawer Page.md # Page template: drawer page (composition layer)
│   ├── README.md            # Collaboration entry + file index
│   ├── cluster-list.html    # Generated: cluster module list page
│   ├── create-cluster.html  # Generated: create-cluster wizard page (standalone, split from cluster-list)
│   └── dashboard.html       # Generated: dashboard page
├── scroll-test/             # Playwright regression suite for cluster-list (22 tests)
├── HANDOFF.md               # Session handoff doc: design-decision history
├── overview-db-1920.html    # Static prototype: database overview (1920px)
├── list-layout-1920.html    # Static prototype: list page with sidebar (1920px)
└── Design-system.rar        # Archive of design system files
```

## Spec Layering (Two Layers)

- **Component layer (`00`–`09`)**: how each component looks/behave — sizes, states, tokens.
- **Page pattern layer (`10`+)**: how regions compose into a page type — anatomy, assembly rules, anti-patterns, acceptance checklist. Composition docs **reference** component specs by § number and **never duplicate** their content.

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
- **Table specs** from `06-Data Display ComponentsA.md`: header 46px, compact row 38px, standard row 46px, cell padding 16px horizontal / 8px vertical
- **Button specs** from `03-General.md`: large 40px, medium 32px (default), small 24px
- **Icon specs** from `03-General.md`: default 16px, outlined for auxiliary actions, filled for primary actions
- Use `<colgroup>` for fixed-width table columns (e.g., checkbox column at 40px)
- Filter dropdowns in table headers via `.th-filter` + `.th-filter-dropdown` pattern

## Spec File Reading Order

When implementing a new page, read specs in this order:
1. The matching **Page Pattern** doc first — `10-Page Pattern - List Page.md` for list pages, `11-Page Pattern - Wizard Page.md` for step form pages (anatomy + checklist)
2. `01-Foundations.md` — color tokens, typography, spacing
3. `02-Layout Guidelines.md` — page structure, grid, responsive rules
4. `03-General.md` — buttons, icons
5. `04-Navigation.md` — sidebar, breadcrumb, pagination
6. The component specs (`05-xx` through `09-xx`) referenced by the Page Pattern doc

## Spec Write-back Rule (MANDATORY)

When a change to a prototype page (e.g. `cluster-list.html`) **establishes or modifies a UI convention** — a size, color, layout rule, interaction pattern, or DOM structure that should apply to future pages of the same type — write it back to the design system **in the same session, without being asked**:

| Rule kind | Write-back target |
|---|---|
| Component-level (a component's size / state / behavior) | The owning `00`–`09` component spec (correct § section) |
| Composition-level (region layout, assembly, page-type-specific rule) | `10-Page Pattern - List Page.md` or `11-Page Pattern - Wizard Page.md` |
| New page type emerges (dashboard, detail page, …) | Create `12-`, `13-`, … Page Pattern doc (same five-part structure: anatomy / assembly / page rules / anti-patterns / checklist) |
| User-stated preference or correction | Also save to auto-memory |

Rules:
- **Never duplicate**: composition docs cite component specs by § number; update the referenced section instead of copying its content.
- **Not every change is a convention** — one-off business logic (demo data, page-specific copy) does NOT get written back. When unsure whether a change is a convention, ask the user.
- **Component modifications require spec-sync confirmation** — after any UI component modification (style / structure / interaction / motion), **ask the user** "是否更新到相关组件标准中?" before touching spec files; sync only after confirmation. Exception: changes that establish a new user-confirmed convention (per the table above, or explicitly pre-approved like the scrollbar/status-dot standards) may be written back directly and noted in the reply.
- After write-back, mention in the reply which spec sections were updated.

## Language

- Design spec files are written in **English**
- Generated HTML pages use **Chinese** for UI text (this is a Chinese enterprise product)
- Code comments and variable names are in **English**

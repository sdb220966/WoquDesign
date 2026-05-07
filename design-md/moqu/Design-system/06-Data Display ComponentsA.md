# Design System: Woqu Design

## 6 .Data Display ComponentsA

### A1 Card Specification
#### 1. Design Goals
- A card is an information container that organizes content by title, body, and actions. It is used for module division and content display.

**When to Use**
- Grouping content by modules
- Displaying multiple information blocks on a backend overview page
- Presenting structured content with titles and action areas
- Collapsible or tabbed groups

#### 2. Size Specifications
| Item                          | medium (default) | small        | Description           |
|-------------------------------|------------------|--------------|-----------------------|
| Header height                 | 56px             | 48px         | small is more compact |
| Body padding                  | 16px or 24px     | 12px or 16px | Follows 8px grid      |
| Header padding                | 16px             | 12–16px      |                       |
| Header ↔ body spacing         | 16px             | 8–12px       |                       |
| Internal body element spacing | 8px / 16px       | 8px          | Vertical spacing      |
| Actions ↔ body spacing        | 16px             | 8–12px       |                       |
| Outer border radius           | 8px              | 8px          | `borderRadiusLG`      |
| Inner border radius           | 4px or 6px       | 4px or 6px   |                       |
| Default shadow                | Level‑1          | Level‑1      | `boxShadow`           |
| Hover shadow                  | Level‑2          | Level‑2      | `boxShadowSecondary`  |

**Typography & Icons**
| Element              | Font Size | Weight | Size    |
|----------------------|-----------|--------|---------|
| Title                | 16px      | 500    | -       |
| Small title          | 14px      | 500    | -       |
| Subtitle             | 12px      | 400    | -       |
| Body text            | 14px      | 400    | -       |
| Title area icon      | -         | -      | 16×16px |
| Extra / actions icon | -         | -      | 14–16px |

## 3. Card Structure and Types##
**Structural Areas**
- **Header**: title, subtitle, extra actions
- **Cover**: optional
- **Body**: main content
- **Actions**: bottom action button group

**Types**
| Type             | Description                                  |
|------------------|----------------------------------------------|
| Default card     | With border and shadow                       |
| Borderless card  | `variant="borderless"`, no border, no shadow |
| Gray mode        | `gray={true}`, gray background               |
| Inner card       | `type="inner"`, nested inside another card   |
| Collapsible card | `collapsible`, expand/collapse body          |
| Tabbed card      | `tabList` configuration                      |

**Hover effect**: `hoverable` lifts the card with level‑2 shadow.

**4. Core API**
| Parameter      | Description              | Type                      | Default    |
|----------------|--------------------------|---------------------------|------------|
| `size`         | Size                     | `medium` / `small`        | `medium`   |
| `variant`      | Border style             | `outlined` / `borderless` | `outlined` |
| `title`        | Title                    | `ReactNode`               | -          |
| `extra`        | Top‑right actions        | `ReactNode`               | -          |
| `actions`      | Bottom action group      | `Array`                   | -          |
| `hoverable`    | Lift on hover            | `boolean`                 | `false`    |
| `loading`      | Loading state            | `boolean`                 | `false`    |
| `tabList`      | Tab list                 | `TabItemType[]`           | -          |
| `activeTabKey` | Active tab key           | `string`                  | -          |
| `collapsible`  | Collapsible              | `boolean`                 | -          |
| `gray`         | Gray mode                | `boolean`                 | `false`    |
| `divided`      | Show header/body divider | `boolean`                 | `true`     |

**5. Code Examples**
- import { Card } from '@oceanbase/design';

// Basic card
<Card title="Cluster Overview" style={{ width: 300 }}>
  <p>Content</p>
</Card>

// Compact card
<Card size="small" title="Compact Card">Content</Card>

// With extra and actions
<Card
  title="Cluster Overview"
  extra={<a href="#">More</a>}
  actions={[<Button>Action 1</Button>, <Button>Action 2</Button>]}
>
  Cluster basic info
</Card>

// Collapsible
<Card title="Collapsible Content" collapsible defaultCollapsed={false}>
  Collapsible content area
</Card>

// Tabbed card
const tabList = [
  { key: '1', tab: 'Cluster Info' },
  { key: '2', tab: 'Node List' },
];
<Card title="Cluster Details" tabList={tabList} activeTabKey="1">
  Current tab content
</Card>

// Hoverable
<Card hoverable title="Hoverable Card">Lifts on hover</Card>

**6. Design Principles**
- A card is a complete container with clear header, body, and actions
- Padding follows the 8px grid; maintain appropriate whitespace
- Cards within the same page should share consistent dimensions, padding, radius, and shadow
- Default shadow is level‑1; use level‑2 on hover
- Gray mode lowers visual hierarchy to highlight the surrounding content
- Use borderless mode sparingly, only when embedding inside other containers

**7. Summary**
The Woqu Design Card component inherits from antd Card. It offers two sizes (medium default, small compact) and two border variants (outlined, borderless). Its structure includes header, body, and actions, with extended support for tabs, collapsible sections, and gray mode. All spacing follows the 8px grid, outer border radius is 8px, padding ranges from 16px–24px, and shadows follow level‑1/level‑2. Following this specification ensures visual consistency and a uniform user experience for cards.


### A5 Table Specification
#### 1. Design Goals
- The Table component is used to present data in a two-dimensional tabular format, arranged in rows (each row displays one item) and columns in a rectangular layout. Row items can contain any type of data and may also include interactive controls.

**When to Use**
- When a large amount of structured data needs to be displayed
- When complex operations such as sorting, searching, pagination and custom actions need to be performed on data.

**Partition Structure**
- The Table component is divided into three areas: **Title Area**, **Content Area**, and **Pagination Area**.

#### 2. Title Area
**Composition**
- Title, filters, search, form actions, quick actions (left to right).

**Guidelines**
- Title: 14pt bold, top-left; optional Tooltip for explanation.
- Keep title bar when multiple tables on one card / with filters or search; may omit for single table without extra controls

**Dimensions**
| Property           | Value |
|--------------------|-------|
| Min height         | 48px  |
| Spacing to content | 16px  |
| Left/right padding | 24px  |
| Button spacing     | 8px   |

#### 3. Content Area
**Composition**
- Column headers, column functions (sort/filter/search), cells, batch actions, action column, dividers.

**Header Guidelines**
- Bold text, left-aligned, distinct from cells
- Use Tooltip icon for additional explanation

**Column Functions**
- Use when few columns fit on one screen
- Icons arranged left to right, spacing **4px**, right-aligned

**Cell Guidelines**
**Row Height (Compact / Standard / Loose)**
| Type     | Height |
|----------|--------|
| Compact  | 38px   |
| Standard | 46px   |
| Loose    | --     |

- Header height: 46px
- Cell padding: 12px horizontal, 12px vertical

**Typography**
| Element   | Font Size | Weight |
|-----------|-----------|--------|
| Header    | 14px      | 500    |
| Content   | 14px      | 400    |
| Secondary | 12px      | 400    |

**Alignment**
- Text & headers: left
- Numbers & action column: left
- Special cases (icons/status): left

**Action Column**
- Default: secondary button; use text button when space is tight
- Max **3** visible actions; overflow collapses into "…"
- Disable or hide unavailable actions

**Batch Action Bar**
- Height: 32px, padding: 16px
- Max 3 buttons; overflow collapses
- Selected count can be a text button (view/cancel)
- Global actions (e.g., New) on left, batch on right; "New" uses "+" icon,Refresh button rightmost

**In-Table Editing**
- Supports single-field edit, single-row edit (edit/cancel), and multi-row edit (add row + unified save)

**Highlighting**
- Highlight cell/row/column that needs attention for 3 seconds

**Dividers & BordersHighlighting**
- Row dividers & header bottom: 1px solid #e3e7ed
- Basic table zebra stripes: even rows #f5f8fc, odd rows #FFFFFF
- Card border radius: 8px

**Content Area Dimension Summary**
| Property                      | Value |
|-------------------------------|-------|
| Card left/right padding       | 24px  |
| Card spacing from page header | 16px  |
| Cell horizontal padding       | 16px  |
| Cell vertical padding         | 8px   |
| Min column width              | 60px  |
| Min action column width       | 80px  |

#### 4. Pagination Area
**Paginator Types**
- Basic: row count < 100
- With page size selector: row count ≥ 100
- Mini: for modals/local tables, < 100 rows

**Composition**
- Page size selector, page navigation, jumper, total count.

**Dimensions**
| Property                 | Value   |
|--------------------------|---------|
| Paginator height         | 32px    |
| Spacing to table content | 16px    |
| Page button size         | 32×32px |
| Element spacing          | 8px     |

**Alignment & Coexistence**
- Right-aligned (center if insufficient width)
- Batch action bar on left, paginator on right; spacing 16–24px
- Collapse batch actions when spacing < 24px

#### 5. Quick Reference Dimension Table
| Area | Element | Value |
|------|---------|-------|
| Title Area           | Min height       | 48px     |
| Title ↔ Content      | Spacing          | 16px     |
| Header               | Height           | 46px     |
| Cell                 | Standard/Compact | 46/38 px |
| Paginator            | Height           | 32px     |
| Paginator ↔ Content  | Spacing          | 16px     |
| Card                 | Border radius    | 8px      |

#### 6. Interaction & States
- **Hover**: row background #f0f3f7
- **Loading**: skeleton or spinner
- **Empty state**: centered “No data” message, optional action guide
- **Scrolling**: horizontal scrollbar when width overflows; sticky header when height overflows

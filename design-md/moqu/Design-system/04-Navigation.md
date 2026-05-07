# Design System: Woqu Design

## 4 .Navigation

### Menu Navigation Specification
#### 1. Design Goals
- Clarity: clearly inform users of their current location, preventing disorientation in complex navigation
- Efficiency: organize information structure reasonably, reach target within 3 steps
- Scalability: provide room for extension while maintaining stable experience

#### 2. Navigation Anatomy
| Element          | Description                                              |
|------------------|----------------------------------------------------------|
| Product branding | Logo and name                                            |
| Icons            | Required for first‑level side navigation                 |
| Separator        | Separate different functional groups; ≤7 items per group |
| Text labels      | 1–2 words, concise and mutually exclusive                |

#### 3. Navigation Types
**Menu Item Height**
| Menu Type                 | Height | Description                            |
|---------------------------|--------|----------------------------------------|
| Top Navigation (Level 1)  | 48px   | Level 1 top navigation in most systems |
| Side Navigation Menu Item | 40px   | Vertical menu items in sidebar         |

> Top navigation height range formula: 48+8n[reference:4]. Side navigation width range formula: 200+8n[reference:5].

**Side Navigation Width**
| State     | Width | Description                    |
|-----------|-------|--------------------------------|
| Expanded  | 208px | Side navigation fully expanded |
| Collapsed | 52px  | Icons only when collapsed      |

> All spacing follows the 8px base grid system.

#### 4. Navigation Scenarios
**4.1 Global Combined Navigation**
- Top navigation + side navigation used together. The top bar hosts global tools and services, while the side navigation carries the core functional architecture, providing a highly scalable navigation framework.

**4.2 Sub‑site Drill‑down Navigation**
- An embedded sub‑site navigation mode. After entering a sub‑site, hovering over the side icon navigation automatically expands the full menu, making it easy for users to switch functions quickly.
**Use cases**
- When an object type has many management capabilities and complex information, yet users still need convenient switching via global navigation.
- When tasks are complex and require a large workspace (e.g., an editor).
**Interaction**
- The side navigation defaults to a collapsed icon mode. On mouse hover, it automatically expands to show the full menu.

**4.3 Page Drill‑down Navigation**
- Provides a convenient back capability via a back button before the page title, informing users of their current location.
**Use Cases**
- Shallow‑level drill‑down scenarios.
**Interaction**
- Click the back button to return to the previous page.
**Additional Notes**
- When the information hierarchy is ≥3 levels, breadcrumbs can be used together. The breadcrumb display rule should be consistent within the same product.

#### 5. Menu Component API
| Property          | Description                  | Type                                 | Default    |
|-------------------|------------------------------|--------------------------------------|------------|
| `mode`            | Menu type                    | `vertical` / `horizontal` / `inline` | `vertical` |
| `theme`           | Theme                        | `light` / `dark`                     | `light`    |
| `selectedKeys`    | Currently selected keys      | `string[]`                           | -          |
| `openKeys`        | Expanded SubMenu keys        | `string[]`                           | -          |
| `inlineCollapsed` | Whether collapsed            | `boolean`                            | -          |
| `items`           | Menu content                 | `ItemType[]`                         | -          |
| `onClick`         | Click callback               | `function`                           | -          |

#### 6. Side Navigation Visual Specifications
> All values are based on an 8px grid system and apply to the `inline` side navigation. Light theme is the default; dark theme values are indicated in parentheses where applicable. The dark theme currently does not define the gradient selected style (solid color is used).

| Visual Dimension | Level 1 Menu Item | Level 2 Menu Item |
|------------------|-------------------|-------------------|
| **Container background**   | N1 (#F5F8FC) - default light theme sidebar background | 40px                     | 
| **Height**                 | 40px                          | 40px                     | 
| **Vertical padding**       | 0 (controlled by line‑height) | 0                        |
| **Line‑height**            | 40px (vertical center)        | 40px (vertical center)   |
| **Left padding (overall)** | 24px (icon left edge aligned) | 44px (indented by 20px)  |
| **Icon size**              | 18×18px                       | N/A (no icon at level 2) |
| **Icon right margin**      | 12px                          | —                        |
| **Font size**              | 14px                          | 14px                     |
| **Font weight**            | 400 (regular)                 | 400 (regular)            |
| **Default text color**     | #131d30                     | #131d30                |
| **Hover background**       | rgba(0,0,0,0.04)            | Same as left             |
| **Hover border radius**    | 8px                           | 8px                      |
| **Selected text color**    | #006AFF !important          | #006AFF !important     |
| **Selected background**    | Gradient: `linear-gradient(to right, #E5EEFF, #F4F8FF), linear-gradient(90deg, #B3CCFF, #F3F6FC)`<br/>`background-clip: padding-box, border-box`<br/>`background-origin: padding-box, border-box`<br/>Combined with `border: 0.5px solid transparent` to achieve a gradient border effect | Same as left |
| **Selected border radius** | 8px 0 0 8px (left side only)  | 8px 0 0 8px              |
| **Menu item left margin/right margin** | left: 16px, rignt:0px   | Same as Left   |
| **Group spacing**          | No extra spacing inside a group; groups separated by a 1px divider (#E7E9ED) | —  |

**Additional Notes**
- The side navigation container uses a light theme background by default: **N1 (#F5F8FC)**
- When the sidebar is collapsed (`inlineCollapsed = true`), menu items are 52px wide, showing only the icon. On hover, a tooltip shows the full label.
- Level‑2 menu items have no icon; the indentation ensures visual alignment with the icon + text of level‑1 items.
- The selected state uses a gradient background + left‑side rounded corners + a semi‑transparent border to create an "embedded" feel. For the dark theme, the gradient is not enabled; the solid color `#1668DC` is used.
- To correctly display the gradient background, set `background-origin` and `background-clip` on the menu item, along with a transparent `border`. Implementation can use pseudo‑elements or direct application of these styles.

#### 7. Header Top Navigation Icon Specifications
**Design Goals**
- Header action icons provide quick access to global utilities (search, notifications, settings, etc.)

**Size Specifications**
| Element               | Size       | Description                                  |
|-----------------------|------------|----------------------------------------------|
| Action icon button    | 32px × 32px | Clickable container for header utility icons |
| Action icon (SVG)     | 14px × 14px | Icon size inside the button                  |
| Avatar                | 28px × 28px | User avatar circle                           |
| Button border radius  | 6px (`--radius-md`) | Rounded corners on icon button container |

**Color Specifications**
| State    | Icon Color            | Background            |
|----------|-----------------------|-----------------------|
| Default  | N7 (`#6b778e`)       | Transparent           |
| Hover    | N10 (`#131d30`)      | N2 (`#f0f3f7`)       |

#### 8. Design Principles
- **Restraint**: avoid too many options
- **Consistency**: Navigation rules should be unified within the same product
- **Grid adherence**: Spacing follows the 8px grid
- **3‑step reach**: Enable users to reach their target within 3 steps whenever possible

#### 9. Code Examples
**Basic Usage**
import { Menu } from '@oceanbase/design';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@oceanbase/icons';

const items = [
  { key: '1', icon: <MailOutlined />, label: 'Navigation 1' },
  { key: '2', icon: <AppstoreOutlined />, label: 'Navigation 2' },
  {
    key: 'sub1',
    icon: <SettingOutlined />,
    label: 'Navigation 3',
    children: [
      { key: '3', label: 'Option 1' },
      { key: '4', label: 'Option 2' },
    ],
  },
];

// Top navigation (height 48px)
<Menu mode="horizontal" items={items} />

// Side navigation (item height 40px, expanded width 208px)
<Menu mode="vertical" items={items} theme="dark" />

**Collapsible Side Navigation (Sub‑site Drill‑down Example)**
// Collapsed width 52px, expands to 208px on hover
<Menu
  mode="inline"
  theme="dark"
  inlineCollapsed={collapsed}
  items={items}
/>

**Page Drill‑down Navigation Example**
<PageHeader
  title="Tenant Details"
  onBack={() => history.goBack()}
  breadcrumb={{ routes }}
/>

**Product Example: Cluster Management Side Navigation**
import { Menu } from '@oceanbase/design';
import { ClusterOutlined, DatabaseOutlined, SettingOutlined } from '@oceanbase/icons';

const menuItems = [
  { key: 'overview', icon: <ClusterOutlined />, label: 'Cluster Overview' },
  { key: 'tenants', icon: <DatabaseOutlined />, label: 'Tenant Management' },
  {
    key: 'sub-settings',
    icon: <SettingOutlined />,
    label: 'System Settings',
    children: [
      { key: 'users', label: 'User Management' },
      { key: 'audit', label: 'Audit Logs' },
    ],
  },
];

<Menu mode="inline" theme="dark" defaultSelectedKeys={['overview']} items={menuItems} />

#### 10. Summary
- The Woqu Design Menu component inherits from antd Menu, providing top navigation and side navigation, with support for collapse, multi‑level nesting, and two themes. Navigation scenarios include global combined navigation, sub‑site drill‑down navigation (hover to expand), and page drill‑down navigation (back button + breadcrumbs). Following this specification ensures users can clearly locate themselves and operate efficiently.

### Breadcrumb Specification
#### 1. Design Goal
- Breadcrumb informs users of the current page's position within the system hierarchy and helps navigate upward.

#### 2. When to Use
- When the system has more than two levels of hierarchy
- When you need to tell users "where you are"
- When upward navigation functionality is needed

**When NOT to use**: when hierarchy is shallow (use a back button instead), when other sufficient navigation exists, should not replace global navigation.

#### 3. Size Specifications
| Item   | Value | Description |
|------|-------|-------------|
| Standard font size          | 14px      | Default size                        |
| Compact font size           | 12px      | When space is limited               |
| Separator left/right margin | 8px       | `separatorMargin`                   |
| Icon size                   | 14px      | When breadcrumb items include icons |
| Text line height            | 18px      | Maintains readability               |
| Component total height      | 24px–32px | Compact / standard states           |

> All spacing follows the 8px grid system.

#### 4. Visual Specifications
| Element      | Font Size | Weight | Color                | Interaction                   |
|--------------|-----------|--------|----------------------|-------------------------------|
| Parent page  | 14/12px   | 400    | Link color           | Clickable, underline on hover |
| Current page | 14/12px   | 500    | Secondary text color | Not clickable                 |
| Separator    | 14/12px   | -      | Secondary text color | Not clickable                 |

**Separator**: Recommended `/` or `>`, simple and clear.

#### 5. Hierarchy and Content
- Keep display within **3 levels**, at most 5 levels
- When hierarchy is too deep, collapse middle levels with an ellipsis (dropdown menu)
- Keep text labels short and clear; truncate long text and show full content with Tooltip

#### 6. Layout Specifications
- Position: top-left corner of page or module, Positioned between the top navigation and page header title
- Spacing: keep 8px–16px from surrounding elements, following the 8px grid

#### 7. Component API
| Parameter    | Description             | Type        | Default |
|--------------|-------------------------|-------------|---------|
| `items`      | Route stack information | `items[]`   | -       |
| `separator`  | Separator               | `ReactNode` | `/`     |
| `itemRender` | Custom render function  | `function`  | -       |
| `params`     | Route parameters        | `object`    | -       |

**ItemType**: `title` (name), `href` (link), `menu` (dropdown menu), `onClick`.

#### 8. Design Principles
- Use sparingly: only for multi‑level structures
- Maintain consistency: same separator and display rules within the same product
- Assist location: do not replace main navigation
- Follow the grid: spacing conforms to 8px
- 3‑level principle: keep display within three levels

#### 9. Code Examples
**Basic Usage**
import { Breadcrumb } from '@oceanbase/design';
const items = [
  { title: 'Home', href: '/' },
  { title: 'Cluster Management', href: '/clusters' },
  { title: 'Cluster Details' }, // current page
];
<Breadcrumb items={items} />
<Breadcrumb separator=">" items={items} />

**With Dropdown Menu**
const menu = <Menu items={[{ key: '1', label: 'General' }]} />;
const itemsWithMenu = [
  { title: 'Home', href: '/' },
  { title: 'Components', menu: menu },
  { title: 'Breadcrumb' },
];
<Breadcrumb items={itemsWithMenu} />

**Product Example**
<Breadcrumb
  separator=">"
  items={[
    { title: 'Home', href: '/' },
    { title: 'Cluster Management', href: '/clusters' },
    { title: 'Tenant List' },
  ]}
/>

#### 10. Summary
- The Woqu Design Breadcrumb component Using 14px standard font, 8px spacing, and / separator. Following the principles of keeping within three levels, using sparingly, and assisting location, it helps users clearly navigate within the system hierarchy.


### Pagination Specification
#### 1. Design Goals
- Pagination separates long lists, loading only one page at a time. It allows users to clearly understand how much content there is, how much they have browsed, and how much remains.

**When to Use**
- When loading/rendering all data would take a lot of time
- When you need to switch page numbers to browse data
- When there are many items and users need to customize rows per page to improve viewing and retrieval efficiency

#### 2. Size Specifications
**Overall Height**
- The overall height of the Pagination component is determined by the internal button height. OceanBase Design provides three standard sizes, aligned with the Button component size system:

| Size    | Overall Height | Usage Scenario                                                               |
|---------|----------------|------------------------------------------------------------------------------|
| Default | 32px           | Default size for most backend systems                                        |
| Large   | 40px           | Scenarios where pagination needs to be prominent (e.g., touch‑screen mobile) |
| Small   | 24px           | Compact layouts with limited space (e.g., inside cards, modal footers)       |

> All internal buttons of the pagination use the Control Height standard, aligned with the OceanBase Design control height system.

**Button Dimensions**
| Button Type                  | Size (Width × Height)       | Description                      |
|------------------------------|-----------------------------|----------------------------------|
| Page number button (default) | 32px × 32px                 | Default size                     |
| Page number button (large)   | 40px × 40px                 | Large size                       |
| Page number button (small)   | 24px × 24px                 | Small size                       |
| Previous/Next buttons        | Same as page number buttons | Same size as page number buttons |
| Quick jumper button          | Same as page number buttons | Same size as page number buttons |

**Spacing Specifications**
Spacing between internal elements follows the 8px grid system:

| Spacing Type                                  | Value | Design Token | Description                                             |
|-----------------------------------------------|-------|--------------|---------------------------------------------------------|
| Between page number buttons                   | 8px   | `sizeXS`     | Horizontal spacing between adjacent page number buttons |
| Between navigation buttons and page range     | 16px  | `sizeMD`     | Between Previous/Next and page number range             |
| Between page size changer and page range      | 16px  | `sizeMD`     | When `showSizeChanger` is used                          |
| Between page range and quick jumper           | 16px  | `sizeMD`     | When `showQuickJumper` is used                          |
| Between total display and pagination controls | 16px  | `sizeMD`     | When `showTotal` is used                                |
| Between pagination and surrounding content    | 16px  | `sizeMD`     | Top/bottom spacing of pagination                        |

**Typography Specifications**
| Text Type               | Font Size | Line Height | Font Weight   |
|-------------------------|-----------|-------------|---------------|
| Page number             | 14px      | 22px        | 400 (Regular) |
| Current page number     | 14px      | 22px        | 500 (Medium)  |
| Total text              | 14px      | 22px        | 400 (Regular) |
| Page size text          | 14px      | 22px        | 400 (Regular) |
| Quick jumper input text | 14px      | 22px        | 400 (Regular) |
| Simple mode text        | 12px      | 20px        | 400 (Regular) |

**Icon Specifications**
| Icon Type          | Size        | Description                                      |
|--------------------|-------------|--------------------------------------------------|
| Previous page icon | 12px × 12px | `<LeftOutlined />` or `<DoubleLeftOutlined />`   |
| Next page icon     | 12px × 12px | `<RightOutlined />` or `<DoubleRightOutlined />` |
| More page icon     | 12px × 12px | `<MoreOutlined />` for collapsed pages           |

> Icon size is 12px, corresponding to the `fontSizeSM` design token, ensuring visual balance.

**Number of Page Buttons Displayed**
| Scenario     | Max Page Buttons | Description                                           |
|--------------|------------------|-------------------------------------------------------|
| Default mode | 5 pages          | When total pages >5, provide quick jump functionality |
| Simple mode  | Within 10 pages  | Suitable for cards or statistical tables              |

> When the number of pages exceeds 5, middle pages collapse into `...` (more button), which can be expanded or used for quick jumps.

#### 3. Pagination Style Types
| Style Type | Description                                                   | Use Case                                        |
|------------|---------------------------------------------------------------|-------------------------------------------------|
| Default    | Full display of page numbers, Previous/Next, total info, etc. | Most backend data table scenarios               |
| Simple     | Only Previous/Next, no page numbers                           | Few pages (within 10), cards or floating layers |
| Mini       | Compact layout, reduced size                                  | Limited space inside cards or floating layers   |

#### 4. Component API
- The Pagination component fully inherits the capabilities and API of antd Pagination. Core parameters:
| Parameter          | Description                                      | Type                 | Default                              |
|--------------------|--------------------------------------------------|----------------------|--------------------------------------|
| `total`            | Total number of data items                       | `number`             | 0                                    |
| `current`          | Current page number                              | `number`             | 1                                    |
| `defaultCurrent`   | Default current page number                      | `number`             | 1                                    |
| `pageSize`         | Number of items per page                         | `number`             | 10                                   |
| `defaultPageSize`  | Default number of items per page                 | `number`             | 10                                   |
| `pageSizeOptions`  | Specify how many items can be displayed per page | `string[]`           | `['10', '20', '50', '100']`          |
| `showSizeChanger`  | Whether to show page size changer                | `boolean`            | `false` (defaults to true after 5.0) |
| `showQuickJumper`  | Whether to show quick jumper                     | `boolean` / `object` | `false`                              |
| `showTotal`        | Used to show total data and current range        | `function`           | -                                    |
| `size`             | Component size                                   | `default` / `small`  | `default`                            |
| `simple`           | Whether to use simple mode                       | `boolean`            | `false`                              |
| `disabled`         | Whether to disable                               | `boolean`            | `false`                              |
| `hideOnSinglePage` | Whether to hide pagination when only one page    | `boolean`            | `false`                              |
| `onChange`         | Callback when page changes                       | `function`           | -                                    |
| `onShowSizeChange` | Callback when pageSize changes                   | `function`           | -                                    |
| `itemRender`       | Custom page button structure                     | `function`           | -                                    |

#### 5. Design Principles
- **Clear information**: Pagination lets users clearly know how much content they have, how much they have browsed, and how much remains
- **Consistency**: Style, size, and interaction behavior should be consistent within the same product
- **Flexible adaptation**: Choose default/simple/mini style according to data volume
- **Follow the grid**: All spacing conforms to the 8px grid system
- **Quick jump**: When page count exceeds 5, provide quick jump functionality to improve user experience for large page counts

#### 6. Code Examples

**Basic Usage**
import { Pagination } from '@oceanbase/design';
// Basic pagination
<Pagination total={50} />
// With page size changer and quick jumper
<Pagination
  total={100}
  showSizeChanger
  showQuickJumper
  pageSizeOptions={['10', '20', '50']}
/>
// With total display
<Pagination
  total={100}
  showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
/>

**Sizes**
// Default size
<Pagination total={50} />
// Large size
<Pagination total={50} size="large" />
// Small size
<Pagination total={50} size="small" />

**Style Types**
// Default style
<Pagination total={100} />
// Simple style (only Previous/Next)
<Pagination total={50} simple />
// Mini style (use size="small" for compact layout)
<Pagination total={50} size="small" />

**Controlled Mode**
import { useState } from 'react';
import { Pagination } from '@oceanbase/design';

const ControlledPagination = () => {
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  return (
    <Pagination
      current={current}
      pageSize={pageSize}
      total={100}
      onChange={(page) => setCurrent(page)}
      onShowSizeChange={(current, size) => setPageSize(size)}
      showSizeChanger
    />
  );
};

**Product Example: Cluster List Pagination**
import { Pagination } from '@oceanbase/design';

const ClusterListPagination = () => (
  <div style={{ marginTop: 16 }}>
    <Pagination
      total={clusters.total}
      current={currentPage}
      pageSize={pageSize}
      showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
      showSizeChanger
      showQuickJumper
      pageSizeOptions={['10', '20', '50', '100']}
      onChange={handlePageChange}
      onShowSizeChange={handleSizeChange}
    />
  </div>
);

#### 7. Summary
- The Woqu Design Pagination component inherits from antd Pagination, using a 32px standard button height and 8px spacing system, providing three sizes (default/large/small) and three style types (default/simple/mini). Following this specification ensures that the pagination control clearly displays the total data volume and range in different scenarios, improving browsing and retrieval efficiency in large data volume situations.


### Dropdown Specification
#### 1. Design Goals
- Collect alternative commands or operation options. Expand the overlay when clicking or hovering, allowing users to select and execute commands.

**When to Use**
- When there are too many operation commands on the page, use this component to collect them
- Click or hover to show a dropdown menu
- Select from the list and execute the command

#### 2. Size Specifications
| Item                         | Value          | Description                                              |
|------------------------------|----------------|----------------------------------------------------------|
| Standard menu width          | 160px          | When text is concise                                     |
| Wide menu width              | 200–240px      | When text is long or with icons                          |
| Menu item height             | 32px           | Default (compact 28px / loose 40px)                      |
| Max dropdown height          | 256px          | Scrolls beyond (~5‑6 items)                              |
| Menu item horizontal padding | 12px           | `paddingSM`                                              |
| Gap between menu items       | 4px            | `sizeXXS`                                                |
| Icon to text spacing         | 8px            | `sizeXS`                                                 |
| Dropdown inner padding       | 4px            | `sizeXXS`                                                |
| Trigger button size          | 32px (default) | Aligned with Button: large 40px / small 24px / mini 20px |

**Typography & Icons**
| Element             | Font Size / Size | Weight |
|---------------------|------------------|--------|
| Menu item text      | 14px             | 400    |
| Group title         | 12px             | 500    |
| Menu item icon      | 16×16px          | -      |
| Trigger button icon | 12×12px          | -      |

> All spacing follows the **8px grid** using design tokens.

#### 3. Trigger Methods & Placement
| Trigger | Default | Description            |
|---------|---------|------------------------|
| `hover` | ✅     | Expands on mouse enter |
| `click` | -       | Expands on click       |
**Placement**: `bottomLeft` (default), `bottom`, `bottomRight`, `topLeft`, `top`, `topRight`

#### 4. Component API (Core)
| Parameter   | Description                      | Type                     | Default      |
|-------------|----------------------------------|--------------------------|--------------|
| `trigger`   | Trigger method                   | `Array`                  | `['hover']`  |
| `placement` | Dropdown placement               | `string`                 | `bottomLeft` |
| `menu`      | Menu configuration (recommended) | `MenuProps`              | -            |
| `disabled`  | Disable                          | `boolean`                | `false`      |
| `size`      | Button size (Dropdown.Button)    | `large`/`middle`/`small` | `middle`     |
**Common Menu item fields**: `key`, `label`, `icon`, `disabled`, `danger`, `children` (submenu), `type: 'divider'`

#### 5. Design Principles
- Keep menu items ≤ **7**; group when more
- Keep trigger method and placement consistent within the same product
- Provide hover/click visual feedback
- Spacing follows 8px grid

#### 6. Code Examples
import { Dropdown, Button } from '@oceanbase/design';
import { DownOutlined, EditOutlined, DeleteOutlined } from '@oceanbase/icons';

const items = [
  { key: '1', icon: <EditOutlined />, label: 'Edit' },
  { key: '2', label: 'Pause', disabled: true },
  { type: 'divider' },
  { key: '3', label: 'Delete', danger: true },
];

// Hover trigger (default)
<Dropdown menu={{ items }}>
  <Button>Actions <DownOutlined /></Button>
</Dropdown>

// Click trigger
<Dropdown menu={{ items }} trigger={['click']}>
  <Button>Click <DownOutlined /></Button>
</Dropdown>

// Split button
<Dropdown.Button type="primary" menu={{ items }} onClick={() => {}}>
  Save
</Dropdown.Button>

#### 7. Summary
Woqu Design Dropdown inherits from antd Dropdown, using 32px standard menu item height and 8px spacing system. Supports hover/click triggers and 6 placements. Menu items are recommended ≤7, with support for icons, disabled, dividers, and multi‑level menus. Following this specification ensures clear collection of operation commands.


### Steps Specification
#### 1. Design Goals
- The Steps component indicates the process flow and current completion status, guiding users to complete tasks step by step

**When to Use**
- When a task is complex or has a certain sequence, break it down into multiple steps to simplify
- When you need to show users the current progress and remaining steps
- When guiding users through a multi‑step process in order

#### 2. Size Specifications
**Node Dimensions**
| Size Type | Default Mode | Small Mode | Description |
|-----------|--------------|------------|-------------|
| Circular container size    | 32px × 32px | 24px × 24px | Node icon container size                 |
| Custom icon container size | 32px × 32px | 24px × 24px | `customIconSize` design token            |
| Icon font size             | 14px        | 12px        | Step number / icon font size inside node |
| Custom icon font size      | 24px        | 20px        | `customIconFontSize` design token        |
| Dot node size              | 8px × 8px   | 8px × 8px   | `dotSize` design token                   |
| Dot current node size      | 10px × 10px | 10px × 10px | `dotCurrentSize` design token            |

> Node dimensions follow the 8px grid system: 32px (8×4) for default mode, 24px (8×3) for small mode.

**Typography**
| Text Type                  | Font Size | Line Height | Font Weight   | Use Case                 |
|----------------------------|-----------|-------------|---------------|--------------------------|
| Step title (default)       | 14px      | 22px        | 500 (Medium)  | Default mode title       |
| Step title (small)         | 14px      | 22px        | 500 (Medium)  | Small mode title         |
| Step description (default) | 12px      | 20px        | 400 (Regular) | Default mode description |
| Step description (small)   | 12px      | 20px        | 400 (Regular) | Small mode description   |

> Font size remains the same for default and small modes; only the node container size is reduced.

**Spacing Specifications**
| Spacing Type                  | Value    | Design Token | Description                                                   |
|-------------------------------|----------|--------------|---------------------------------------------------------------|
| Between node and title        | 8px      | `sizeXS`     | Spacing between icon/number and title                         |
| Between title and description | 4px      | `sizeXXS`    | Spacing between title and description                         |
| Between nodes                 | 32px     | `sizeXL`     | Center‑to‑center spacing of adjacent nodes in horizontal mode |
| Connector line length         | Adaptive | -            | Automatically stretches with container width                  |
| Vertical step node spacing    | 24px     | `sizeLG`     | Spacing between adjacent nodes in vertical mode               |
| Overall Steps margin          | 16px     | `sizeMD`     | Spacing between Steps and surrounding content                 |

> All spacing follows the OceanBase Design 8px base grid system.

#### 3. Visual Specifications
**Step States**
| State   | Icon Style                                 | Text Color           | Description           |
|---------|--------------------------------------------|----------------------|-----------------------|
| Wait    | Gray circle, shows step number             | Secondary text color | Steps not yet reached |
| Process | Brand‑color circle, shows step number      | Primary text color   | Current step          |
| Finish  | Brand‑color circle, shows checkmark icon   | Link color           | Completed step        |
| Error   | Red circle, shows exclamation / error icon | Error color          | Step with error       |

> Step states can be switched via the `status` property among `wait`, `process`, `finish`, and `error`.

**Step Types**
| Type         | Description      | Use Case                                                      |
|--------------|------------------|---------------------------------------------------------------|
| `default`    | Standard steps   | Most multi‑step processes                                     |
| `dot`        | Dot steps        | Many steps, compact space; title and description placed below |
| `arrow`      | Arrow steps      | When visual continuity is needed; horizontal only             |
| `navigation` | Navigation steps | Navigational steps that are clickable                         |

> Use the `type` property to set the node style. In horizontal dot mode, labels are placed below; in vertical dot mode, labels are placed to the right.

#### 4. Component API
**Steps Parameters**
| Parameter        | Description                   | Type                                       | Default      |
|------------------|-------------------------------|--------------------------------------------|--------------|
| `current`        | Current step (0‑based index)  | `number`                                   | `0`          |
| `direction`      | Display direction             | `vertical` / `horizontal`                  | `horizontal` |
| `size`           | Steps size                    | `default` / `small`                        | `default`    |
| `status`         | Status of current step        | `wait` / `process` / `finish` / `error`    | `process`    |
| `type`           | Node style type               | `default` / `dot` / `arrow` / `navigation` | `default`    |
| `labelPlacement` | Label description position    | `horizontal` / `vertical`                  | `horizontal` |
| `lineless`       | No connector line mode        | `boolean`                                  | -            |
| `items`          | Step content configuration    | `StepItem[]`                               | `[]`         |
| `onChange`       | Callback when step is clicked | `(current: number) => void`                | -            |

> The Steps component fully inherits the capabilities and API of antd Steps. Setting `onChange` makes steps clickable.

**StepItem Parameters**
| Parameter     | Description                          | Type                                    |
|---------------|--------------------------------------|-----------------------------------------|
| `title`       | Step title                           | `ReactNode`                             |
| `description` | Step description                     | `ReactNode`                             |
| `status`      | Node status (overrides Steps status) | `wait` / `process` / `finish` / `error` |
| `icon`        | Custom icon                          | `ReactNode`                             |
| `disabled`    | Disable click                        | `boolean`                               |

> StepItem parameters can be configured independently for customizing individual steps.

**Design Principles**
- **Clear flow**: Keep the number of steps between **3 and 7**; merge or split when there are too many
- **Clear state**: Use colors and icons to clearly distinguish wait/process/finish/error states
- **Consistency**: Keep the same step type, style, and interaction within the same product
- **Follow the grid**: All dimensions and spacing conform to the 8px base grid system
- **Responsive adaptation**: Steps can automatically switch to vertical direction on small screens

#### 6. Code Examples
**Basic Usage**
import { Steps } from '@oceanbase/design';

const items = [
  { title: 'Finished', description: 'Description' },
  { title: 'In Progress', description: 'Description' },
  { title: 'Waiting', description: 'Description' },
];

<Steps current={1} items={items} />

**Small Steps**
<Steps size="small" current={1} items={items} />

**Dot Steps**
<Steps type="dot" current={1} items={items} />

**Vertical Steps**
<Steps direction="vertical" current={1} items={items} />

**Steps with Error State**
<Steps
  current={1}
  status="error"
  items={[
    { title: 'Step 1', description: 'Description' },
    { title: 'Step 2', description: 'Description' },
    { title: 'Step 3', description: 'Description' },
  ]}
/>

**Clickable Steps**
import { useState } from 'react';
import { Steps } from '@oceanbase/design';

const ClickableSteps = () => {
  const [current, setCurrent] = useState(1);

  return (
    <Steps
      current={current}
      onChange={setCurrent}
      items={[
        { title: 'Step 1', description: 'Description' },
        { title: 'Step 2', description: 'Description' },
        { title: 'Step 3', description: 'Description' },
      ]}
    />
  );
};

**Product Example: Cluster Creation Wizard**
import { Steps, Card, Button } from '@oceanbase/design';

const createClusterSteps = [
  { title: 'Basic Configuration', description: 'Set cluster name and deployment mode' },
  { title: 'Node Configuration', description: 'Configure compute and storage nodes' },
  { title: 'Confirm', description: 'Review and create cluster' },
];

<Card title="Create Cluster">
  <Steps current={currentStep} items={createClusterSteps} />
  <div style={{ marginTop: 24 }}>
    {/* Content area for each step */}
  </div>
  <div style={{ marginTop: 24, textAlign: 'right' }}>
    <Button onClick={onPrev} disabled={currentStep === 0}>Previous</Button>
    <Button type="primary" onClick={onNext} style={{ marginLeft: 8 }}>
      {currentStep === 2 ? 'Create' : 'Next'}
    </Button>
  </div>
</Card>

#### 7. Summary
The Woqu Design Steps component inherits from antd Steps, providing two sizes (default mode with 32px node container, small mode with 24px node container) and four types (default, dot, arrow, navigation). Step states include wait, process, finish, and error, clearly distinguished by colors and icons. All dimensions and spacing follow the 8px base grid system. Following this specification ensures clear guidance and a good experience for multi‑step processes.
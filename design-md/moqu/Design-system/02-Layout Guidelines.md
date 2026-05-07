# Design System: Woqu Design

## 1 .Layout Guide

### Pattern: T-Shaped Layout
**Description**: T-shaped layout is a classic Backend product layout pattern consisting of a top header bar and a left sidebar, forming a "T" shape. Suitable for enterprise-level management systems with multi-level navigation.

**Structure**:
- **Header Navigation**: Top horizontal bar containing logo, primary navigation, user info, global actions
- **Sidebar**: Left vertical bar containing secondary/tertiary navigation menus
- **PageContainer**: Main content area on the right,Responsive width

**Dimensions**:
- Sidebar Left Navigation expanded width: 208px
- Sidebar Left Navigation collapsed width: 52px
- Content padding: 24px
- Header height: 48px (fixed)

**Grid System**:
- Base: 24 columns
- Gutter: 16px
- Formula: `Total width = 24 columns × column width + 23 × gutter`

**Responsive Breakpoints**:
- `>=1200px`: Sidebar expanded (208px), content adaptive
- `992px - 1199px`: Sidebar foldable to icon mode (52px)
- `<992px`: Sidebar Collapse to floating drawer, header remains

**Navigation Hierarchy**:
- Level 1 navigation: Placed in header, maximum 7 items
- Level 2+ navigation: Placed in sidebar, supports expand/collapse submenus
- When sidebar menu items exceed 6: use scrolling or grouping

### Header Top Navigation

**Description**: Top navigation bar (header) is a horizontal bar at the top of the page. It provides global navigation, brand identity, and user utilities. Used in T-shaped layout alongside sidebar.

**Height**:
- Default: `48px`
- Formula: `48 + 8n`

**Structure** (Left-Center-Right):
- **Left**: Logo + product name
- **Center**: Primary navigation menu (Level 1)，positioned in the left area, with a spacing of 60px from the product name
- **Right**: User utilities (avatar, notifications, search, theme toggle, settings)

**Content Specifications**
| Element | Property | Value |
|---------|----------|-------|
| Logo            | Height | `26px` |
| Navigation item | Font size | `14px` |
| Navigation item | Horizontal padding | `0 24px` |
| Gap between nav items | Margin | `0 12px` (total 24px) |
| Nav item count | Recommended | `2-7` items |
| Avatar size | Width/height | `16px × 16px` |

**Visual States**:
- `default`: Default text color
- `hover`: Background or text color change, smooth transition
- `active`: Primary brand color + bottom indicator bar (`border-bottom: 2px solid`)
- `disabled`: Lower opacity (0.4)

**Sticky Behavior**:
- Position: `fixed` or `sticky` at top
- CSS: `position: fixed; top: 0; z-index: 1000;`
- Body compensation: `main { padding-top: 64px; }`
- Bottom shadow: `box-shadow: 0 1px 2px rgba(0,0,0,0.05)` to separate from content

**Responsive Behavior**
| Breakpoint | Behavior |
|------------|----------|
| `>=1200px` (Desktop) | All nav items expanded; left/center/right layout |
| `<768px` (Mobile) | Nav menu collapses to hamburger icon; menu shown in sidebar or modal; search collapses to icon |

### PageContainer

**Content Area Rules**:
- Use 24-column grid for content arrangement
- Common patterns:
  - 4 columns: 6:6:6:6
  - 3 columns: 8:8:8 
  - 2 columns: 12:12 or 8:16
  - 1 column: 24 (full width)

**Layout Objectives**
- The PageContainer is the sole content-bearing container within the framework, forming the overall application structure together with navigation modules.
- This standardized layout delivers a clear, consistent content architecture for business systems. Through standardized division of page header, content area and footer toolbar, it maintains consistent navigation and operation experience across all pages.

#### Layout Composition
- PageContainer consists of three core modules: PageHeader, Content Area and FooterToolbar.
- **PageHeader**: Located at the top of the page, carrying page-level navigation, overview information and global page actions.
- **Content Area**: The core main area of the page. Content shall be arranged via layout components and presented in card modules.
- **FooterToolbar**: Fixed at the bottom of the viewport, responsible for page-wide operations and data summary information.

#### Layout Composition

**PageHeader Composition**
| Element     | Description                                                | Usage Rules |
|-------------|------------------------------------------------------------|-------------|
| Breadcrumb  | Indicates the hierarchical relationship of information     | Used when there are 3 or more levels. Hidden by default for L1/L2 pages. Displayed for pages deeper than 3 levels. Breadcrumb display rules remain consistent within the same product. |
| Page Title  | Displays page name, quick actions and guidance information | Required for all pages except special scenarios with high space requirements such as editors. Back arrows can be added in nested pages for navigation. |
| Page Tabs   | Distinguish multiple sub-pages                             | 	Used when there are multiple sub-pages and independent content blocks. Use block-level tabs instead of page-level tabs if each tab contains only a single card. |
| Action Area | Data filtering and page-level operations                   | Classify operations into page-level or sub-page area exclusively, they cannot coexist. Large-size components are used in the page header. |

#### PageHeader Usage Principles
#### Do
- Keep page titles to ensure clear navigation information display
- Only one action area exists in the page header at the same time

#### Don't
- Use breadcrumbs for shallow information hierarchies
- Hide the page title area unnecessarily
- Mix page-level and sub-page action areas simultaneously

#### Content Area Specifications
**Spacing Specifications**
| Position                                               | Spacing Value | Description                                                  |
|--------------------------------------------------------|---------------|--------------------------------------------------------------|
| Content area to PageHeader                             | `16px`        | Vertical spacing between page header and top of content area |
| Content card to container edge (Left / Right / Bottom) | `24px`        | Margin between cards and container boundaries                |
| Spacing between content cards                          | `16px`        | Gutter gap between adjacent cards                            |   

**Card Specifications**
- Card Shadow: Content cards use drop shadows to enhance spatial hierarchy from the container, applying Level 1 shadow by default.
- Card Content: All content is arranged by layout components inside cards.
- ProCard Extended Features: Support Tabs switching, collapsible mode, Ghost Mode (remove card background and padding), multi-card grouping and other layouts.

**FooterToolbar Specifications**
- FooterToolbar applies to global page operations, adapting to users’ natural top-to-bottom visual and interaction flow.
- Position: Attached closely to the bottom of viewport.
- Shadow Style: Level 2 drop shadow.
- Spacing: 24px left and right margin from content container.
- Content: Text description and summary can be flexibly configured according to business scenarios.

#### Visual & Interaction Specifications
**Visual Specifications**
| Specification Item   | Requirement                                                   |
|----------------------|---------------------------------------------------------------|
| Card Shadow          | Content cards use Level 1 shadow by default                   |
| FooterToolbar Shadow | Fixed Level 2 shadow style                                    |
| Component Size       | Large-sized components are adopted in page header action area |

**Interaction Specifications**:
- Page nesting: Back navigation arrows can be added beside titles for multi-level page routing.
- Breadcrumb display: Enabled for 3-level and deeper hierarchies, unified display rules across the entire product.
- Tab usage: Prefer block-level tabs rather than page-level tabs for single-card content blocks, to maintain overall content integrity.


### Space

#### Design Goals
- Establish clear information hierarchy: distinguish the relevance and independence of information through different spacing scales
- Maintain visual consistency: standardized spacing values ensure a consistent rhythm across different pages and modules
- Improve development efficiency: design and development use the same spacing scale, reducing communication costs

#### Core Design Principles
**Proximity Principle**
- The higher the relevance between pieces of information, the closer their distance should be, making them appear as a single visual unit. Conversely, the lower the relevance, the greater the distance, making them appear as multiple visual units.

**Expansion Formula**
- **Vertical spacing**: `y = 8 + 8 × n` (n ≥ 0, 8 is the base spacing unit)
- **Horizontal spacing**: recommended to use `(16 + 8n)px` as grid gutter

#### Spacing Tokens
**Base Unit**
- **8px** is used as the base spacing unit. All spacing values (margin, padding, gutter, etc.) in the design system use 8px as the basic step unit.

**Spacing Scale**
| Token     | Value| Preset   | Usage                                           |
|-----------|------|----------|-------------------------------------------------|
| `sizeXXS` | 4px  | -        | Minimum spacing, e.g., between icon and text    |
| `sizeXS`  | 8px  | `small`  | Between closely related elements                |
| `sizeSM`  | 12px | -        | Small-medium spacing for fine-grained control   |
| `sizeMD`  | 16px | `middle` | Standard spacing (recommended)                  |
| `sizeLG`  | 20px | `large`  | Loose spacing, distinguishing different modules |
| `sizeXL`  | 24px | -        | Page-level large section separation             |
| `sizeXXL` | 28px | -        | Page-level maximum partition                    |

**Semantic Tokens**
| Token                      | Maps to   | Usage                     |
|----------------------------|-----------|---------------------------|
| `marginXS` / `paddingXS`   | `sizeXS`  | Extra small margins       |
| `marginSM` / `paddingSM`   | `sizeSM`  | Small margins             |
| `margin` / `padding`       | `sizeMD`  | Standard margins          |
| `marginLG` / `paddingLG`   | `sizeLG`  | Large margins             |
| `marginXL` / `paddingXL`   | `sizeXL`  | Extra large margins       |
| `marginXXL` / `paddingXXL` | `sizeXXL` | Extra extra large margins |

#### Space Component
- Core function: prevent components from being too close together and create uniform spacing.

**Space vs Flex**
| Aspect    | Space                                         | Flex                          |
|-----------|-----------------------------------------------|-------------------------------|
| Wrapping  | Wraps each child element                      | Does not add wrapper elements |
| Use case  | Equal spacing between multiple child elements | Complex layout control        |
| Alignment | Basic alignment                               | Rich alignment control        |

**Space API**
| Property | Description | Type | Default |
|----------|-------------|------|---------|
| `direction` | Spacing direction | `horizontal` / `vertical`                                | `horizontal` |
| `size`      | Spacing size      | `small` / `middle` / `large` / number / [number, number] | `small`      |
| `align`     | Alignment         | `start` / `end` / `center` / `baseline`                  | `start`      |
| `wrap`      | Auto wrap         | boolean                                                  | `false`      |
| `separator` | Separator         | ReactNode                                                | -            |
**size preset mapping**: `small` = 8px, `middle` = 16px, `large` = 24px

**Space.Compact Compact Mode**
- Used to combine adjacent form controls and buttons into a visually connected unit.

**Supported components**: Button, Input, Select, DatePicker, Cascader, InputNumber, TimePicker, TreeSelect, AutoComplete
| Property      | Description          | Type                         | Default      |
|---------------|----------------------|------------------------------|--------------|
| `size`        | Child component size | `large` / `middle` / `small` | `middle`     |
| `orientation` | Layout direction     | `horizontal` / `vertical`    | `horizontal` |
| `block`       | Full width of parent | boolean                      | `false`      |

#### Application Guidelines
**Spacing Hierarchy**
| Level              | Spacing | Application Scenario                                                 | 
|--------------------|---------|----------------------------------------------------------------------|
| Level 1 (Tight)    | 8px     | Icon and text, button groups, tags and content                       |
| Level 2 (Standard) | 16px    | Between form items, between filters, between card sections           |
| Level 3 (Loose)    | 24px    | Between different modules, between header and content, between cards | 

**Product Scenario Quick Reference**
| Scenario                   | Spacing | Implementation           | 
|----------------------------|---------|--------------------------|
| Page header action buttons | 8px     | `Space size="small"`     |
| Filter form components     | 16px    | `Space size="middle"`    |
| Form footer buttons        | 24px    | `Space size="large"`     | 
| Table inline actions       | 24px    | `Space size="small"`     | 
| Icon and text              | 24px    | `size="small"` or custom | 

**Product Scenario Quick Reference**
Use `Space.Compact` for seamless connection between input and action buttons:

``tsx
<Space.Compact style={{ width: '100%' }}>
  <Input placeholder="Please enter" />
  <Button type="primary">Search</Button>
</Space.Compact>

#### Design Principles
**Information Hierarchy**
- 8px distinguishes closely related information
- 16px distinguishes generally related information
- 24px distinguishes weakly related information units

**Visual Rhythm**
- Maintain consistent spacing rhythm, avoid arbitrary changes
- Use the same spacing specifications for similar elements
- Ensure obvious gradient differences between different levels

**Consistency First**
- Prefer Space component over manual margin settings
- Prefer preset spacing values over custom values

#### Best Practices
**Do**
// ✅ Use Space to manage button spacing
<Space size="small">
  <Button>Edit</Button>
  <Button>Delete</Button>
</Space>

// ✅ Use preset values
<Space size="middle">
  <Input />
  <Button>Submit</Button>
</Space>

// ✅ Use semantic tokens
<div style={{ marginBottom: token.marginLG }}>
  <Content />
</div>

**Don't**
// ❌ Don't mix Space and manual margin
<Space size="middle">
  <Button style={{ marginRight: 8 }}>Button 1</Button>  {/* Redundant margin */}
</Space>

// ❌ Don't use spacing values that aren't multiples of 8px
<Space size={10}>  {/* Should use 8, 16, 24 */}

// ❌ Don't force Space for complex layouts, use Flex instead

#### Summary
The Design spacing specification uses 8px as the base unit and provides three preset spacing levels through the Space component: small (8px), middle (16px), and large (24px), with flexible extension support based on the formula y = 8 + 8n. The Space component fully inherits the capabilities and API of Ant Design Space. Following this specification ensures visual consistency and clear information hierarchy in the interface.


### Grid Specification
#### 1.Design Goals
- Information organization: efficiently arrange content within limited areas
- Robust layout: define information block framework using Row and Col
- Responsive adaptation: automatically adjust layout across different screen sizes

#### 2.Core Design Principles
**Column Grid System**:
- Adopt a **24 equal divisions** principle, dividing the design area into 24 columns. It is recommended to have at most four boxes arranged horizontally, and at least one.

**Grid Unit**
- The grid base unit is **8px**. All grid-related values should be multiples of 8
- Single-page apps with no navigation needs

#### 3.Component API
**Row**
| Property  | Description          | Type                                                                           | Default |
|-----------|----------------------|--------------------------------------------------------------------------------|---------|
| `gutter`  | Grid spacing         | number / [number, number] / object                                             | 0       |
| `align`   | Vertical alignment   | `top` / `middle` / `bottom` / `stretch`                                        | `top`   |
| `justify` | Horizontal alignment | `start` / `end` / `center` / `space-around` / `space-between` / `space-evenly` | `start` |
| `wrap`    | Auto wrap            | boolean                                                                        | `true`  |

**Col**
| Property | Description                           | Type            | Default |
|----------|---------------------------------------|-----------------|---------|
| `span`   | Number of columns to occupy (1–24)    | number          | -       |
| `offset` | Number of columns to offset from left | number          | 0       |
| `order`  | Grid order                            | number          | 0       |
| `flex`   | Flex layout property                  | string / number | -       |

**Responsive Breakpoints**
| Property | Breakpoint | Typical Device   |
|----------|------------|------------------|
| `xs`     | `< 576px`  | Mobile portrait  |
| `sm`     | `≥ 576px`  | Mobile landscape |
| `md`     | `≥ 768px`  | Tablet           |
| `lg`     | `≥ 992px`  | Laptop           |
| `xl`     | `≥ 1200px` | Desktop          |
| `xxl`    | `≥ 1600px` | Large display    |

#### 4.Gutter Spacing
- Gutter sets the spacing between grid columns. Use multiples of 8
| Format | Example                      | Description            |
|--------|------------------------------|------------------------|
| Number | `gutter={16}`                | 16px on all sides      |
| Array  | `gutter={[8, 24]}`           | [horizontal, vertical] |
| Object | `gutter={{ xs: 8, sm: 16 }}` | Responsive             |

#### 5.Layout Pattern Quick Reference
| Pattern | Code Example | Use Case |
|---------|--------------|----------|
| Three equal columns   | `<Col span={8}>` × 3                       | Card overview    |
| Sidebar + content     | `<Col span={6}>` + `<Col span={18}>`       | Filter + list    |
| Two-column comparison | `<Col span={12}>` + `<Col span={12}>`      | Data comparison  |
| Four metric cards     | `<Col xs={24} sm={12} lg={6}>`             | Dashboard        |
| Fixed + fluid         | `<Col flex="200px">` + `<Col flex="auto">` | Complex toolbars |

#### 6.Code Examples
**Basic Layout**
import { Row, Col } from '@oceanbase/design';
// Three equal columns
<Row gutter={16}>
  <Col span={8}>Column 1</Col>
  <Col span={8}>Column 2</Col>
  <Col span={8}>Column 3</Col>
</Row>

// Sidebar layout
<Row gutter={[16, 24]}>
  <Col span={6}>Sidebar</Col>
  <Col span={18}>Main content</Col>
</Row>

**Responsive Layout**
<Row gutter={{ xs: 8, sm: 16, md: 24 }}>
  <Col xs={24} sm={12} md={8} lg={6}>
    Responsive Card
  </Col>
</Row>

**Offset and Order**
// Offset
<Col span={6} offset={6}>Offset 6 columns</Col>

// Order
<Col order={2}>order 2</Col>

**Flexible Layout**
<Row>
  <Col flex="200px">Fixed width</Col>
  <Col flex="auto">Fluid</Col>
</Row>

<Row>
  <Col flex={1}>1/3</Col>
  <Col flex={2}>2/3</Col>
</Row>

**Alignment**
<Row justify="center" align="middle">
  <Col span={4}>Centered</Col>
</Row>

**Nested Grid**
<Row gutter={16}>
  <Col span={12}>
    <Row gutter={8}>
      <Col span={12}>Nested 1</Col>
      <Col span={12}>Nested 2</Col>
    </Row>
  </Col>
</Row>

#### 7.Product Scenario
| Scenario                 | Layout Suggestion                                     | 
|--------------------------|-------------------------------------------------------|
| Dashboard metric cards   | 4 equal columns `span={6})`, responsive downgrade     | 
| Cluster / tenant details | Two columns `span={8} + span={16})`                   | 
| Filter area              | Use with Space component; grid handles overall layout | 
| Form page                | Vertical layout, form items auto-width                | 
| Monitoring dashboard     | Responsive grid, charts auto-arrange                  | 

#### 8.Design Principles
- All grid values should be multiples of 8
- Clearly define dynamic layout ranges vs fixed-width areas
- Blocks should start and end with columns
- May break the grid when needed, prioritize usability


### Divider Specification
#### 1. Design Goals
- Visual separation: clearly divide different sections or blocks
- Enhanced readability: help users quickly identify content structure
- Navigation aid: provide lightweight visual separation for inline elements

#### 2. Core Design Principles
**Use Cases**
- Section separation: separate paragraphs of different chapters
- Inline separation: separate inline text/links (e.g., table action columns)

**Visual Specifications**
- Color: neutral border color (`colorBorderSecondary`), subtle and unobtrusive
- Thickness: default 1px
- Spacing: 8px–16px from content, following the 8px grid

#### 3. Component API
| Property            | Description                       | Type                        | Default      |
|---------------------|-----------------------------------|-----------------------------|--------------|
| `type`              | Direction type                    | `horizontal` / `vertical`   | `horizontal` |
| `orientation`       | Divider title position            | `left` / `right` / `center` | `center`     |
| `orientationMargin` | Spacing between title and divider | string / number             | -            |
| `plain`             | No divider line, text only        | boolean                     | `false`      |
| `dashed`            | Whether dashed line               | boolean                     | `false`      |

#### 4. Product Application Guidelines
**Use Scenarios**
| Scenario                       | Type         | Description                   |
|--------------------------------|--------------|-------------------------------|
| Page content sectioning        | `horizontal` | Separate different modules    |
| Card information grouping      | `horizontal` | Separate blocks inside a card |
| Table action column separation | `vertical`   | Between action buttons        |

**Spacing Guidelines**
- Between page header and content: 16px
- Between blocks inside a card: 8px–16px
- Around inline vertical divider: 8px left and right margin

**Text Dividers**
- Text position: controlled by `orientation` (left/right/center)
- Text style: secondary text color (`colorTextSecondary`)
- Custom spacing: `orientationMargin`
<Divider orientation="left">Cluster Info</Divider>
<Divider orientation="center">Resource Overview</Divider>

#### 5. Design Principles
- Use sparingly: prefer spacing to indicate hierarchy, avoid too many dividers
- Maintain consistency: same type, color, and thickness across a page
- Follow grid: spacing conforms to the 8px base grid
- Theme adaptation: adapt to dark and other themes

#### 6. Code Examples
**Basic Usage**
import { Divider } from '@oceanbase/design';

// Horizontal divider
<Divider />

// With text
<Divider>Text</Divider>

// Vertical divider (inline)
<div>
  Text <Divider type="vertical" /> Link
</div>

**Direction and Style**
<Divider dashed />                    // Dashed line
<Divider plain>Plain text</Divider>   // No divider line, text only
<Divider orientation="left">Left Title</Divider>

**Product Scenario Example**
<Card title="Cluster Details">
  <Descriptions title="Basic Info" items={items} />
  <Divider orientation="left">Node Info</Divider>
  <Descriptions title="Node Info" items={nodeItems} />
  <Divider dashed />
  <Space>
    <Button>Edit</Button>
    <Divider type="vertical" />
    <Button danger>Delete</Button>
  </Space>
</Card>

#### 7. Summary
- The OceanBase Design Divider component inherits from antd Divider, providing horizontal and vertical types for section separation and inline separation. Following this specification ensures clear content hierarchy and distinct visual partitions.



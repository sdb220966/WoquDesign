# Design System: Woqu Design

## 3 .Common Components

### 1 Button Design Specification
> Compiled from OceanBase Design and Ant Design, focusing on size values and type definitions.

#### Button Types
| Type | Color (Background/Border/Text) | Description |
|------|--------------------------------|-------------|
| Primary | Background: brand color `#005aff`<br>Border: none<br>Text: white `#ffffff` | Main action point, only one primary button per section |
| Default | Background: white `#ffffff`<br>Border: `#c7cdd8`<br>Text: `#131d30`        | For actions with no primary/secondary distinction  |
| Dashed  | Same as Default button, but with dashed border                             | Often used for adding configuration items in forms |
| Text    | Background: transparent<br>Border: none<br>Text: `#005aff`                 | Lowest-level actions, e.g., table action bars      |
| Link    | Same as Text button, text underlined (on hover)                            | Navigation scenarios (Ant Design specific)         |

#### Button States (using Primary button as example)
| State    | Color Change                                                  | Description                 |
|----------|---------------------------------------------------------------|-----------------------------|
| Default  | Background `#005aff`, white text                              | Normal state                |
| Hover    | Background `#3b82ff`                                          | Mouse hover                 |
| Active   | Background `#003fcc`                                          | Pressed feedback            |
| Loading  | Background `#7aadff` with reduced opacity, loading icon shown | Waiting for async operation |
| Disabled | Background `#e3e7ed`, text `#c7cdd8`                          | Action unavailable          |

> Other button types follow similar state changes: background or border darkens on hover/active, contrast decreases when disabled.

#### Button Size Values
| Size          | Height    | Font Size | Horizontal Padding | Default |
|---------------|-----------|-----------|--------------------|---------|
| large         | 40px      | 16px      | 16px               | ❌     |
| middle/medium | 32px      | 14px      | 16px               | ✅     |
| small         | 24px      | 14px      | 12px               | ❌     |

- Icon-only button: width equals height, same as text button of the same size.

#### Icon Button
- Icon + text: enhances semantics
- Icon only: becomes square when no children, width equals height
- Icon position: `start` (default) or `end`

#### Dropdown Button
| Type                | Implementation                                                                   |
|---------------------|----------------------------------------------------------------------------------|
| No primary action   | Button.Group + Dropdown combination                                              |
| With primary action | Primary button on left, secondary actions in right dropdown (with divider style) |

#### Button Shape (Ant Design)
| Shape     | Description         |
|-----------|---------------------|
| `default` | Rectangle (default) |
| `circle`  | Circle              |
| `round`   | Rounded rectangle   |

#### Size Usage Recommendations
| Size          | Recommended Scenarios                                     |
|---------------|-----------------------------------------------------------|
| large (40px)  | Page-level primary actions (login, submit order, etc.)    |
| middle (32px) | Section-level actions (modal, card, drawer confirmations) |
| small (24px)  | Compact scenarios (table row actions, small tooltips)     |

## Design Token Reference (Ant Design)
| Size   | Height Token      | Font Token          | Padding Token     |
|--------|-------------------|---------------------|-------------------|
| large  | `controlHeightLG` | `contentFontSizeLG` | `paddingInlineLG` |
| middle | `controlHeight`   | `contentFontSize`   | `paddingInline`   |
| small  | `controlHeightSM` | `contentFontSizeSM` | `paddingInlineSM` |


### 2. Icon Specification

#### 1. Design Goals
- Icons are highly abstract graphic elements used to quickly convey information, indicate functions, or represent a brand.

#### 2. Icon Types
| Type                | Description                           | Color Specification                                         |
|---------------------|---------------------------------------|-------------------------------------------------------------|
| **Product Icons**   | Brand, logo, primary entry points     | Two‑color / monochrome; outlined version uses neutral color |
| **Component Icons** | Functional UI icons (actions, status) | Default icon color; status uses semantic colors             |

#### 3. Outlined vs. Filled Icons
**3.1 Definition Comparison**
| Style    | Characteristics | Visual Weight | Suitable Hierarchy |
|--------------|-----------------------------------|------------------|------------------------------------------|
| **Outlined** | Only contour lines, hollow inside | Light, subtle    | Secondary actions, auxiliary functions   |
| **Filled**   | Solid color block, visually rich  | Heavy, prominent | Primary entry points, emphasized actions |

**3.2 Usage Location Distinction**
| Use Case | Recommended Style | Explanation |
|----------|-------------------|-------------|
| Side navigation (level 1)                 | **Filled (two‑color)** | Neutral default, theme color on hover/selected       |
| Top navigation actions                    | **Outlined**           | Lightweight actions like global tools, notifications |
| Inside buttons                            | **Outlined** (default) | Primary button may use filled for emphasis           |
| Table row actions                         | **Outlined**           | Auxiliary actions: edit, delete, copy                |
| Form field icons                          | **Outlined**           | Input prefix, help hints                             |
| Empty state / illustration                | **Filled** (two‑color) | Need visual appeal                                   |
| Status indicators (success/warning/error) | **Filled**             | Clear result feedback                                |
| Card function entry                       | **Filled**             | Module entry, encourages clicking                    |
| Pagination / navigation arrows            | **Outlined**           | Direction indication, lightweight                    |

**3.3 Size vs. Style Mapping**
| Icon Style                      | Recommended Size | Stroke / Fill   | Usage Examples                            |
|---------------------------------|------------------|-----------------|-------------------------------------------|
| Outlined (default)              | 14–16px          | Stroke 1px      | Inside buttons, table actions, menu icons |
| Outlined (compact)              | 12px             | Stroke 1px      | Very small spaces (inside tags, tooltips) |
| Filled (emphasized)             | 18px             | Solid fill      | Side navigation level‑1                   |
| Filled (emphasized)             | 16–20px          | Solid fill      | Primary button icons, card entries        |
| Filled (primary entry)          | 24–32px          | Solid fill      | empty state                               |
| Filled (two‑color illustration) | 64px+            | Color + neutral | Login page logo, empty state illustration |

**3.4 Side Navigation Level‑1 Filled Icon Color Specification**
- Filled icons in side navigation level‑1 use a **two‑color** design
| State | Primary Color | Secondary Color | Description |
|--------------|----------------|----------------|-----------------------------------------|
| **Default**  | N7 (`#6b77be`) | N5 (`#a7b0c0`) | Neutral, subtle                         |
| **Hover**    | L5 (`#003FCC`) | L3 (`#7aadff`) | Theme color, clear feedback             |
| **Selected** | L5 (`#003FCC`) | L3 (`#7aadff`) | Same as hover, indicates current module |

> The primary color applies to the main shape of the icon, the secondary color to decorative elements. This specification applies to all filled icons in side navigation level‑1.

#### 4. Size Specifications
**Product Icons**
- Drawing grid: **32px × 32px**, base unit **4px**
- Core shape guides: square 24×24, circle 28×28, vertical rectangle 20×28, horizontal rectangle 28×20
- Scaling rule: scale with text size; when same size as text, keep **8px** spacing around

**Component Icons (Size Steps)**
| Step | Size     | Design Token  | Preferred Style      | Usage                                     |
|------|----------|---------------|----------------------|-------------------------------------------|
| XS   | 12px     | `iconSizeXS`  | Outlined             | Very small spaces, auxiliary, inside tags |
| SM   | 14px     | `iconSizeSM`  | Outlined             | Compact layouts, table row actions        |
| MD   | **16px** | `iconSizeMD`  | Outlined / Filled    | **Default size**, buttons, menu items     |
| LG   | 20px     | `iconSizeLG`  | Filled (recommended) | Emphasized actions, card entries          |
| XL   | 24px     | `iconSizeXL`  | Filled               | Primary entry points, module identifiers  |
| XXL  | 32px     | `iconSizeXXL` | Filled (two‑color)   | Empty state, product logo (small)         |

**Icon to Text Spacing**
Uniform **8px** (`sizeXS`)

#### 5. Color Specifications
| Icon Type                                                | Color Requirement                                            |
|----------------------------------------------------------|--------------------------------------------------------------|
| Product icon (two‑color)                                 | Color + neutral                                              |
| Product icon (monochrome)                                | One of 7 standard colors                                     |
| Product icon (outlined)                                  | Uniform neutral Gray7                                        |
| Component icon (default)                                 | `colorIcon` / `colorTextSecondary`                           |
| Component icon (hover/active)                            | `colorPrimary`                                               |
| Component icon (disabled)                                | `colorIconDisabled`                                          |
| Component icon (status)                                  | `colorSuccess` / `colorWarning` / `colorError` / `colorInfo` |
| **Side navigation level‑1 filled icon (default)**        | Primary N8 (`#4E5B74`), secondary N6 (`#8590A4`)             |
| **Side navigation level‑1 filled icon (hover/selected)** | Primary L6 (`#003FCC`), secondary L4 (`#3B82FF`)             |

#### 6. Visual Specification Highlights
| Item                                | Specification                                    |
|-------------------------------------|--------------------------------------------------|
| Outlined icon stroke                | Uniform **2px** (12px icons may reduce to 1.5px) |
| Typographic icon stroke             | 2–5px (based on visual weight)                   |
| Outer corner radius                 | 1px                                              |
| Inner shapes                        | Right angles (except special cases)              |
| Minimum line‑to‑line spacing        | 1px                                              |
| Two‑color primary/secondary spacing | ≥1px (avoid touching)                            |

#### 7. Design Principles
- Clear and intuitive, consistent style
- Follow the 8px grid
- Semantic meaning clear, theme‑aware
- **Hierarchy matching**: primary functions use filled, auxiliary actions use outlined

#### 8. Code Examples
import { SearchOutlined, PlusOutlined, DeleteOutlined, CheckCircleFilled, PlusCircleFilled } from '@oceanbase/icons';
import { Button, Space, Menu } from '@oceanbase/design';

// Outlined icon (default size 16px)
<SearchOutlined />

// Filled icon (use corresponding filled icon)
<PlusCircleFilled style={{ fontSize: '20px', color: '#1677FF' }} />

// Inside buttons: primary button uses filled, normal button uses outlined
<Button type="primary" icon={<PlusCircleFilled />}>Create Cluster</Button>
<Button icon={<PlusOutlined />}>Create</Button>

// Table row actions (outlined, 14px)
<Space size="small">
  <EditOutlined style={{ fontSize: '14px' }} />
  <DeleteOutlined style={{ fontSize: '14px' }} />
</Space>

// Side navigation level‑1 filled icon (two‑color, 24px)
// Default: primary #4E5B74, secondary #8590A4
// Hover/Selected: primary #003FCC, secondary #3B82FF
<Menu mode="inline">
  <Menu.Item 
    icon={<ClusterFilled style={{ fontSize: '24px' }} />}
    className="sidebar-menu-item"
  >
    Cluster Management
  </Menu.Item>
</Menu>

// Status icon (filled, 16px)
<CheckCircleFilled style={{ color: '#52C41A', fontSize: '16px' }} />

#### 9. Product Scenario Quick Reference
| Scenario                                 | Style                 | Size     | Color                     |
|------------------------------------------|-----------------------|----------|---------------------------|
| Navigation bar logo                      | Product icon (filled) | 24px     | Brand color               | 
| Side navigation level‑1 (default)        | Filled (two‑color)    | 18px     | Primary N8 / Secondary N6 | 
| Side navigation level‑1 (hover/selected) | Filled (two‑color)    | 18px     | Primary L6 / Secondary L4 |
| Top navigation actions                   | Outlined              | 16px     | Default                   | 
| Primary button icon                      | Filled                | 16px     | White (button background) | 
| Normal button icon                       | Outlined              | 14–16px  | Button text color         | 
| Table row actions                        | Outlined              | 14px     | Default / hover primary   | 
| Card function entry                      | Filled                | 20–24px  | Brand color               | 
| Empty state illustration                 | Filled (two‑color)    | 64–120px | Color + neutral           | 
| Status indicator                         | Filled                | 16px     | Semantic color            | 

#### 10. Summary
- Woqu Design icons are divided into product icons (32px grid) and component icons (default 16px). Outlined icons are used for auxiliary actions, table rows, and inside non‑primary buttons – they are visually light. Filled icons are used for primary entry points, primary buttons, status feedback, and card entries – they are visually prominent. Side navigation level‑1 filled icons follow a two‑color specification: default primary N8 (#4E5B74) / secondary N6 (#8590A4); hover and selected primary L6 (#003FCC) / secondary L4 (#3B82FF). All spacing follows the 8px grid, stroke is uniformly 2px (outlined), and colors follow the brand and semantic color system. Following this specification ensures clear icon hierarchy, proper placement, and visual consistency.
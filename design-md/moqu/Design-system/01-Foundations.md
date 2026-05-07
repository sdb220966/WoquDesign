# Design System: Woqu Design

## 1. Foundation Styles

### Color System Overview

**Design Principles**:
- **Neutral colors**: 10-step scale (N1-N10) for backgrounds, borders, text, and fills
- **Primary & Functional colors**: 6-step scale (L1-L6) where **Level 5 is the default/base color**
- **Primary color**: Blue, default value `#005AFF`
- **Functional colors**: Success (`#0AC185`), Low Risk (`#FFA21A`), Medium Risk (`#FF7937`), High Risk (`#F53F3F`), Critical (`#B8004E`)

**Scale Rules**:
- Higher level number = darker color (N10 darkest, L6 darkest)
- Level 5 = Default / Base color for each hue
- All color values in HEX

### Neutral Colors (10-Step Scale)
- Neutral colors define the grayscale foundation for backgrounds, borders, text, and fills.
| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| N1 | `#f5f8fc` | `colorBgBase` | Zebra-striped table background, inactive tab state,Page base background |
| N2 | `#f0f3f7` | `colorComDisabled` | Component disabled state (excluding switches), Dropdown menu hover,Segmented controller|
| N3 | `#e3e7ed` | `colorBorders` | Secondary borders, dividers,Icons such as arrows and dropdowns |
| N4 | `#c7cdd8` | `colorPlaceholdeText` | Input placeholder text, Disabled text, Secondary button stroke, Component border,Progress bar background color,Slider background color,Steps background color,Skeleton screen|
| N5 | `#a7b0c0` | `` ||
| N6 | `#8590a4` | `colorTextNotice` | Form hint text, Switch off state color |
| N7 | `#6b77be` | `colorNavIcon` | Navigation icon color loading skeleton, Illustration icon color |
| N8 | `#4e5b74` | `colorTextSecondary` | Placeholder text, helper text, secondary icons |
| N9 | `#27334b` | `&&&` |  |
| N10 | `#131d30` | `colorText` | Primary text, headings, core content |

**Neutral Semantic Mapping**:

| Design Token | Recommended Level | Example HEX | Usage |
|--------------|-------------------|-------------|-------|
| `colorText` | N10 | `#131d30` | Primary body text, page titles ,Body text |
| `colorTextSecondary` | N8 | `#4e5b74` | Secondary text, form labels, subtitles |
| `colorTextNotice` | N6 | `#8590a4` |  Form hint text|
| `colorTextDisable` | N4 | `#c7cdd8` | Disabled text,Input placeholder text |
| `colorBorder` | N4 | `#c7cdd8` | Default component borders, Button stroke |
| `colorBorderSecondary` | N3 | `#e3e7ed` | Dividers |
| `colorIconlevel1` | N7 | `#6b77be` | Navigation icon color,Illustration icon color |
| `colorIconlevel2` | N6 | `#8590a4` | CardSwitch off color |
| `colorBarTypeBg` | N4 | `#c7cdd8` | Progress bar background color,Slider background color,Steps background color,Skeleton screen |
| `colorIconlevel3` | N3 | `#e3e7ed` | Icon colors for arrows, dropdowns and other icons |
| `colorIconDisable` | N2 | `#8A9099` | Skeleton screens, loading states |
| `colorTableBg` | N1 | `#f5f8fc` | Table zebra stripes, Unselected tab state |
| `colorPageBg` | N1 | `#f5f8fc` | Page background color |

### Primary Color: Blue

Default value: `#005aff` at Level 6.
| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#e5f0ff` | `colorPrimaryBg` | Primary background, selected menu background |
| L2 | `#b8d4ff` | `colorPrimaryTagBorder` | Primary border, focus ring, active tab border |
| L3 | `#7aadff` | `colorPrimaryBorder` | Button hover state, link hover |
| L4 | `#3b82ff` | `colorPrimaryHover` | Button active/pressed state |
| L5 (default) | `#005aff` | `colorPrimaryDefault` | Default primary button, brand text, active link |
| L6 | `#003fcc` | `colorPrimaryVisited` | Visited links,Dark accent color |

**Primary Semantic Mapping**:

| Design Token | Level | HEX | Usage |
|--------------|-------|-----|-------|
| `colorPrimaryBg` | L1 | `#e5f0ff` | selected states |
| `colorPrimaryTagHover` | L2 | `#b8d4ff` |  Primary border, focus ring, active tab border |
| `colorPrimaryBorder` | L2 | `#b8d4ff` | Border for primary-focused elements |
| `colorPrimaryHover` | L3 | `#7aadff` | Button hover, link hover|
| `colorPrimary` | L5 | `#005AFF` | Default primary button, brand text, active tab |
| `colorPrimaryActive` | L4 | `#3b82ff` | Button active/pressed state |
| `colorPrimaryTextHover` | L4 | `#3b82ff` | Primary text link hover |
| `colorPrimaryVisited` | L6 | `#003fcc` | Visited primary links |

### Functional Colors (6-Step Scale)
Five functional colors for different status levels. Level 5 is the default for each.

#### Success (Green) - `#0ac185`

| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#e6faf2` | `colorSuccessBg` | Success message background, toast background |
| L2 | `#b8f0da` | `colorSuccessBorder` | Success border, input validation success border |
| L3 | `#7ae2b8` | `colorSuccessHover` | Success button hover, success link hover |
| L4 | `#3cd09A` | `colorSuccessActive` | Success button active/pressed |
| L5 (default) | `#0ac185` | `colorSuccess` | Success button default, success text, completion status |
| L6 | `#078a5eE` | `colorSuccessDeep` | Deep emphasis, visited success links |

**Usage**:
- `colorSuccessBg`: Confirmation dialogs, successful operation feedback
- `colorSuccess`: "Complete", "Success", "Approved" status labels
- `colorSuccessBorder`: Input fields that passed validation

#### Low Risk / Warning (Yellow) - `#ffa21a`

| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#fff4e5` | `colorWarningBg` | Low risk warning background, notification |
| L2 | `#ffe4b8` | `colorWarningBorder` | Low risk warning border |
| L3 | `#ffc97a` | `colorWarningHover` | Warning button hover |
| L4 | `#ffb03d` | `colorWarningActive` | Warning button active/pressed |
| L5 (default) | `#ffa21a` | `colorWarning` | Low risk warning text, attention labels |
| L6 | `#cc7600` | `colorWarningDeep` | Deep warning emphasis |

**Usage**:
- `colorWarningBg`: Informational warnings, optional action reminders
- `colorWarning`: "Attention", "Review", "Expiring soon" status
- `colorWarningBorder`: Input fields with warning validation

#### Medium Risk (Orange-Red) - `#ff7937`

| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#fff0e8` | `colorMediumRiskBg` | Medium risk warning background |
| L2 | `#ffd4b8` | `colorMediumRiskBorder` | Medium risk warning border |
| L3 | `#ffaa7a` | `colorMediumRiskHover` | Medium risk button hover |
| L4 | `#ff9158` | `colorMediumRiskActive` | Medium risk button active |
| L5 (default) | `#ff7937` | `colorMediumRisk` | Medium risk text,attention labels |
| L6 | `#cc4a00` | `colorMediumRiskDeep` | Deep medium risk emphasis |

**Usage**:
- `colorMediumRiskBg`: Warnings requiring user action
- `colorMediumRisk`: "Requires attention", "Pending review", "Expiring"
- `colorMediumRiskBorder`: Form fields with cautionary validation

#### High Risk (Red) - `#f53f3f`

| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#fee8e8` | `colorErrorBg` | Error message background, danger alerts |
| L2 | `#fcc2c2` | `colorErrorBorder` | Error border, invalid input border |
| L3 | `#fa8a8a` | `colorErrorHover` | Error/danger button hover |
| L4 | `#f86a6a` | `colorErrorActive` | Error/danger button active |
| L5 (default) | `#f53f3f` | `colorError` | Error text, delete actions, high risk status |
| L6 | `#c42e2e` | `colorErrorDeep` | Deep error emphasis, critical errors |

**Usage**:
- `colorErrorBg`: Error messages, deletion confirmations
- `colorError`: "Error", "Failed", "Rejected", "High risk" status
- `colorErrorBorder`: Invalid input fields, form validation errors

#### Critical / Severe (Dark Red) - `#b8004e`

| Level | HEX | Design Token | Usage Scenarios |
|-------|-----|--------------|------------------|
| L1 | `#F8E6EF` | `colorCriticalBg` | Critical alert background, severe warning |
| L2 | `#EDB8D0` | `colorCriticalBorder` | Critical alert border |
| L3 | `#DC7AA3` | `colorCriticalHover` | Critical action button hover |
| L4 | `#CC4A7A` | `colorCriticalActive` | Critical action button active |
| L5 (default) | `#B8004E` | `colorCritical` | Critical text, severe risk status, irreversible actions |
| L6 | `#8C003B` | `colorCriticalDeep` | Deepest critical emphasis |

**Usage**:
- `colorCriticalBg`: System down, security breaches, severe alerts
- `colorCritical`: "Critical", "Severe", "System down", "Data loss risk"
- `colorCriticalBorder`: Critical form fields, irreversible action confirmations

### Risk Level Comparison Matrix

| Risk Level | Token Prefix | Default HEX | Use Case |
|------------|--------------|-------------|----------|
| Success | `colorSuccess` | `#0AC185` | Positive feedback, completion, approval |
| Low Risk | `colorWarning` | `#FFA21A` | Informational, Low-risk alert: Prompt attention|
| Medium Risk | `colorMediumRisk` | `#FF7937` | Medium-risk alert: Warning |
| High Risk | `colorError` | `#F53F3F` | High-risk alert: Severity & error |
| Critical | `colorCritical` | `#B8004E` | Critical alert: Severe failure, risk of downtime and data loss |

### Interactive State Colors (Using Primary Blue)

Define states for interactive elements using the 6-step scale with Level 5 as default.

| State | Level | HEX (Primary Blue) | Design Token | Usage |
|-------|-------|--------------------|---------------|-------|
| Disabled Background | L1 | `#E5F0FF` | `colorPrimaryBgDisabled` | Disabled button background |
| Disabled Border | L2 | `#B8D4FF` | `colorPrimaryBorderDisabled` | Disabled input border |
| Disabled Text | N8 | `#6C727A` | `colorTextDisabled` | Disabled button text |
| Hover | L3 | `#7AADFF` | `colorPrimaryHover` | Button hover, link hover |
| Normal (Default) | L5 | `#005AFF` | `colorPrimary` | Default state |
| Active / Pressed | L4 | `#3B82FF` | `colorPrimaryActive` | Button click feedback |
| Focus | L2 | `#B8D4FF` | `colorPrimaryFocus` | Keyboard focus ring |
| Visited | L6 | `#003FCC` | `colorPrimaryVisited` | Visited links |

### Data Visualization Colors

For  data dashboards. Use Level 5 as default for categorical data.

| Color Hue | Level 5 HEX | Usage |
|-----------|-------------|-------|
| Primary Blue | `#005AFF` | Main data series, primary KPI |
| Success Green | `#0AC185` | Positive trends, growth metrics |
| Low Risk Orange | `#FFA21A` | Cautionary data, threshold warnings |
| Medium Risk | `#FF7937` | Warning trends, attention-needed data |
| High Risk Red | `#F53F3F` | Declining metrics, error rates |
| Critical | `#B8004E` | Critical anomalies, system failures |

**Sequential Gradient** (continuous data): Use L1→L6 of a single hue
**Diverging Palette** (positive/negative):
- Negative: High Risk L3→L5 (`#FA8A8A` → `#F53F3F`)
- Neutral: Neutral N6 (`#8590a4`)
- Positive: Success L3→L5 (`#7AE2B8` → `#0AC185`)

### Usage Rules

**Rule 1: Semantic tokens over raw HEX**
- ✅ Good: `colorPrimary`, `colorErrorBg`, `colorWarning`
- ❌ Bad: `#005AFF`, `#FEE8E8`, `#FFA21A`

**Rule 2: Level 5 is default**
- When implementing a component, use Level 5 for the default state
- Use L1-L4 for lighter variations (backgrounds, borders, hover)
- Use L6 for deepest emphasis (visited links, pressed states)

**Rule 3: Contrast requirements (WCAG 2.1)**
| Element | Minimum Contrast | Recommended Pairing |
|---------|-----------------|---------------------|
| Body text | 4.5:1 | N10 text on N1/N2 background |
| Large text (18pt+) | 3:1 | N9 text on N3 background |
| UI components | 3:1 | Primary L5 on N1 background |

### Usage Rules

**Rule 1: Semantic tokens over raw HEX**
- ✅ Good: `colorPrimary`, `colorErrorBg`, `colorWarning`
- ❌ Bad: `#005AFF`, `#FEE8E8`, `#FFA21A`

**Rule 2: Level 5 is default**
- When implementing a component, use Level 5 for the default state
- Use L1-L4 for lighter variations (backgrounds, borders, hover)
- Use L6 for deepest emphasis (visited links, pressed states)

**Rule 3: Contrast requirements (WCAG 2.1)**
| Element | Minimum Contrast | Recommended Pairing |
|---------|-----------------|---------------------|
| Body text | 4.5:1 | N10 text on N1/N2 background |
| Large text (18pt+) | 3:1 | N9 text on N3 background |
| UI components | 3:1 | Primary L5 on N1 background |

**Rule 4: Color is not the only differentiator**
- Always pair color with icons, patterns, or text labels
- Example: Success = green + checkmark icon, Error = red + cross icon

**Rule 5: Risk level color hierarchy**
- Critical (`#B8004E`) > High Risk (`#F53F3F`) > Medium Risk (`#FF7937`) > Low Risk (`#FFA21A`) > Info (`#005AFF`) > Success (`#0AC185`)
- Use this hierarchy consistently across all risk-related UI elements

**Rule 6: Theme support**
- The 6-step scale works for both light and dark themes
- In dark mode, the relative contrast levels remain consistent

---
### Implementation Guidance
**CSS Variables**:
css
:root {
  /* Neutrals - 10 step */
  --color-neutral-1: #f5f8fc;
  --color-neutral-2: #f0f3f7;
  --color-neutral-3: #e3e7ed;
  --color-neutral-4: #c7cdd8;
  --color-neutral-5: #a7b0c0;
  --color-neutral-6: #8590a4;
  --color-neutral-7: #6b778e;
  --color-neutral-8: #4e5b74;
  --color-neutral-9: #27334b;
  --color-neutral-10: #131d30;
  
  /* Primary - 6 step, Level 5 default */
  --color-primary-1: #E5F0FF;
  --color-primary-2: #B8D4FF;
  --color-primary-3: #7AADFF;
  --color-primary-4: #3B82FF;
  --color-primary-5: #005AFF;
  --color-primary-6: #003FCC;
  
  /* Functional colors follow same 6-step pattern */
}


### 2.Typography

### Font System
**Description**: A cross-platform font stack that prioritizes system-native typefaces with graceful fallbacks. Supports Chinese/English mixed layout, tabular numbers, and monospace code blocks.

---
### Global Font Family
The primary font family covers both Chinese and English text, with emoji support at the end.
css

body {
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
               "PingFang SC", "Microsoft YaHei", "Noto Sans",
               "Helvetica Neue", Arial, sans-serif,
               "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  font-variant-numeric: tabular-nums;
}

### Font scale & line height

| Usage | Size | Line Height | 
|------ |------|-------------|
| Hints and helper text | 12px (0.75rem) | 18px | 
| Body & descriptive text | 14px (0.88rem) | 22px | 
| Card heading & container heading | 16px (1.00rem) | 24px | 
| Container subheading | 20px (1.25rem) | 28px | 
| Container main heading | 24px (1.50rem) | 36px | 
| Welcome page main title | 28px (1.75rem) | 40px  | 

### Font weight

| Usage | Font weight | Type | 
|------ |-------------|------|
| Body & helper text | 400 | Regular | 
| Headings & emphasized text | 500 | Medium | 
| Index numerals | 600 | Semiblod |  

### Principles
- **Font-weight range**:  400 (standard) → 500 (UI/nav) → 600 (bold CTA) — a wider range than most systems, enabling fine-grained hierarchy.


### 3. Radius

###  Visual Theme & Atmosphere

**Design Principles**:
- **Design Philosophy**: Centered on rigor, order, and efficiency, the consistent rounded corner specification reduces visual abruptness, delivering a professional and user-friendly interactive tone
- **Density**:A medium-to-high density level that adapts to complex information display scenarios in the background, balancing information carrying efficiency and visual comfort
- **Keywords**:Professional, Efficient, Structured, Consistent, User-friendly

### Core Definition
- Taking 4px as the baseline unit, corner radius values are defined according to component height. Three standard sizes (4px, 6px, 8px) are supported to fit components at different hierarchical levels.
- Core Principles: Maintain visual consistency. For nested components, the outer corner radius must be larger than the inner radius to avoid visual fragmentation

### Size Table
| Radius | Token         | Component Height     | Use Cases                           |
|------- |---------------|----------------------|------------------------------------ |
| 4px    | `--radius-sm` | < 28px               | Tag, small selector, mini button    | 
| 6px    | `--radius-md` | 28px ≤ height < 48px | Input, select, standard button      | 
| 8px    | `--radius-lg` | ≥ 48                 | Card, table, modal, large container | 

### Scenario Application Rules
- **Nesting** Adopt the baseline component radius as the outermost rounded corner radius. Radius values follow progressive decrement across the 8px → 6px → 4px hierarchical levels, to assign matched corner size for each layer
- **Alignment** When identical components are reused, or multiple components are aligned at the same hierarchical level, their corner radius values must remain fully consistent


### 4. Shadows

### Visual Theme & Atmosphere
- **Design Philosophy** Shadows originate from physical distances between objects in the real world. In interfaces, simulated drop shadows intuitively convey the height difference and hierarchical relationship between elements. Core principles: unified, restrained, and efficient visual stratification. Each level matches dedicated shadow parameters and light direction, ensuring clear hierarchical logic that conforms to natural visual perception.
- **Density** Medium-high density, adapted to complex backend information architecture, balancing layered visual expression with interface information efficiency
- **Keywords** Stratification, Visual Consistency, Natural Light Logic, Depth Order, Standardized Parameters

### Core Definition
- Shadows are generated by the height difference between two interface layers. Shadow intensity depends on vertical spacing: the higher an element is above the baseline interface, the larger its shadow blur radius
-The system is divided into **5 UI elevation levels (0 to 4)**, each with its own shadow property specifications.

### Hierarchy Application Matrix
| Level   | Shadow Type       | Application Scenarios                        | 
|------   |-------------------|----------------------------------------------|
| Level 0 | No Shadow         | Basic containers, tables, input fields       | 
| Level 1 | Low-level Shadow  | Hover state, mouse hover interaction         |
| Level 2 | Mid-level Shadow  | Pop-up drawers, dropdown panels              |
| Level 3 | High-level Shadow | Dialog modals, notification alerts           |
| Level 4 | Top-level Shadow  | Global special prompts, guided tour overlays |

### Usage Rules
- No Shadow : Elements are flush with the baseline interface, fully coplanar with the ground, no shadow rendered
- Low-level Shadow : Triggered interactive floating state; shadow disappears and element returns to original level after interaction ends
- Mid-level Shadow : Temporarily expanded relative to baseline, visually prominent against background content
- High-level Shadow : Overlays background content, acting as an independent top-level interactive interrupt layer
- Top-level Shadow : Rarely used, highest visual priority across the entire system

### Shadow Element Parameters
- **Color**：Unified base shadow color `#131D30`, adjusted via rgba transparency per level
- **Offset (X, Y)**：Horizontal and vertical displacement of the shadow relative to the element
- **Blur Radius**：Controls sharpness or softness of shadow edges
- **Spread Radius**：Controls outward expansion of the shadow in all directions

### Color Specification
- The system adopts a unified base shadow color `#131D30`. Different levels use differentiated rgba transparency values to achieve natural, soft layered shadow effects, avoiding color chaos and maintaining visual unity

### Light Direction Rules
- Default shadow direction strictly follows real-world lighting logic and user cognitive habits, ensuring a consistent perceptual experience:

| Direction | Application Scenarios | Usage Notes |
| --------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Downward  | Default mainstream usage, internal components, conventional floating modules | Most common direction, ensures stable visual perception    |
| Upward    | Bottom navigation bars, bottom action bars                                   | Compensates for the visual weight of bottom elements       |
| Leftward  | Right-side navigation bars, drawer components, fixed table columns           | Enhances hierarchical separation of side elements          |
| Rightward | Left-side navigation bars, drawer components, fixed table columns            | Consistent with left-side layout visual logic              |
| Centered  | Input fields, buttons triggered by keyboard focus                            | Highlights interactive focus state without breaking layout |

### Engineering Implementation (CSS Variables)
css
:root {
   /* Level 1 - Down */
  --shadow-1-down: 0px 1px 2px -2px rgba(19, 29, 48, 0.06),
                   0px 2px 4px 0px rgba(19, 29, 48, 0.04),
                   0px 4px 8px 3px rgba(19, 29, 48, 0.02);

  /* Level 1 - Up */
  --shadow-1-up: 0px -1px 2px -2px rgba(19, 29, 48, 0.06),
                 0px -2px 4px 0px rgba(19, 29, 48, 0.04),
                 0px -4px 8px 3px rgba(19, 29, 48, 0.02);

  /* Level 1 - Left */
  --shadow-1-left: -1px 0px 2px -2px rgba(19, 29, 48, 0.06),
                   -2px 0px 4px 0px rgba(19, 29, 48, 0.04),
                   -4px 0px 8px 3px rgba(19, 29, 48, 0.02);

  /* Level 1 - Right */
  --shadow-1-right: 1px 0px 2px -2px rgba(19, 29, 48, 0.06),
                    2px 0px 4px 0px rgba(19, 29, 48, 0.04),
                    4px 0px 8px 3px rgba(19, 29, 48, 0.02);

  /* Level 1 - Center */
  --shadow-1-center: 0px 0px 2px -2px rgba(19, 29, 48, 0.06),
                     0px 0px 4px 0px rgba(19, 29, 48, 0.04),
                     0px 0px 8px 3px rgba(19, 29, 48, 0.02);
}

:root {
  /* Level 2 - Down */
  --shadow-2-down: 0px 3px 6px -4px rgba(19, 29, 48, 0.09),
                   0px 5px 12px 0px rgba(19, 29, 48, 0.07),
                   0px 7px 20px 3px rgba(19, 29, 48, 0.05);

  /* Level 2 - Up */
  --shadow-2-up: 0px -3px 6px -4px rgba(19, 29, 48, 0.09),
                 0px -5px 12px 0px rgba(19, 29, 48, 0.07),
                 0px -7px 20px 3px rgba(19, 29, 48, 0.05);

  /* Level 2 - Left */
  --shadow-2-left: -3px 0px 6px -4px rgba(19, 29, 48, 0.09),
                   -5px 0px 12px 0px rgba(19, 29, 48, 0.07),
                   -7px 0px 20px 3px rgba(19, 29, 48, 0.05);

  /* Level 2 - Right */
  --shadow-2-right: 3px 0px 6px -4px rgba(19, 29, 48, 0.09),
                    5px 0px 12px 0px rgba(19, 29, 48, 0.07),
                    7px 0px 20px 3px rgba(19, 29, 48, 0.05);

  /* Level 2 - Center */
  --shadow-2-center: 0px 0px 6px -4px rgba(19, 29, 48, 0.09),
                     0px 0px 12px 0px rgba(19, 29, 48, 0.07),
                     0px 0px 20px 3px rgba(19, 29, 48, 0.05);
}

:root {
  /* Level 3 - Down */
  --shadow-3-down: 0px 6px 16px -8px rgba(19, 29, 48, 0.12),
                   0px 9px 28px 0px rgba(19, 29, 48, 0.09),
                   0px 12px 48px 16px rgba(19, 29, 48, 0.06);

  /* Level 3 - Up */
  --shadow-3-up: 0px -6px 16px -8px rgba(19, 29, 48, 0.12),
                 0px -9px 28px 0px rgba(19, 29, 48, 0.09),
                 0px -12px 48px 16px rgba(19, 29, 48, 0.06);

  /* Level 3 - Left */
  --shadow-3-left: -6px 0px 16px -8px rgba(19, 29, 48, 0.12),
                   -9px 0px 28px 0px rgba(19, 29, 48, 0.09),
                   -12px 0px 48px 16px rgba(19, 29, 48, 0.06);

  /* Level 3 - Right */
  --shadow-3-right: 6px 0px 16px -8px rgba(19, 29, 48, 0.12),
                    9px 0px 28px 0px rgba(19, 29, 48, 0.09),
                    12px 0px 48px 16px rgba(19, 29, 48, 0.06);

  /* Level 3 - Center */
  --shadow-3-center: 0px 0px 16px -8px rgba(19, 29, 48, 0.12),
                     0px 0px 28px 0px rgba(19, 29, 48, 0.09),
                     0px 0px 48px 16px rgba(19, 29, 48, 0.06);
}

#### Do's & Don'ts for shadow

**Do**
- Strictly match shadow level with the element's vertical hierarchy: in nested scenarios, outer high-level shadow > inner low-level shadow
- Unify shadow direction under the same page lighting logic, avoid mixing conflicting light directions
- Reuse the unified base shadow color #131D30 across all levels, maintain consistent color temperature
- Use shadow levels moderately, aligned with interface hierarchy, avoid redundant visual expression

**Don't**
- Mismatch shadow levels: apply high-level shadow to low-elevation elements
- Arbitrarily customize shadow colors that deviate from the system's #131D30 standard
- Use inconsistent shadow parameters for same-level elements, breaking visual unity
- Overly heavy shadows that damage the clean, restrained backend interface style
- Mix multiple light directions within the same interface, confusing user visual perception





# 设计系统：Woqu Design

## 2. 布局规范

布局规范用于建立稳定的页面骨架，保证复杂后台产品在导航、内容承载、响应式和操作区域上的一致性。

Woqu Design 面向数据库、云平台、监控运维、管理后台等企业级产品。此类产品通常包含多级导航、大量表格、复杂筛选、详情信息和跨页面操作，因此需要通过统一布局规则降低用户理解成本，也降低设计和开发协作成本。

### 2.1 布局设计目标

布局规范需要解决四类问题：

1. **结构稳定**：让用户在不同模块中保持清晰的位置感。
2. **信息有序**：通过栅格、间距和容器组织复杂内容。
3. **操作明确**：区分页面级操作、模块级操作和行内操作。
4. **响应式可控**：在不同屏幕宽度下保持可用性和信息阅读效率。

开发实现时，应优先使用 PageContainer、Grid、Space 等稳定模式，不建议在业务页面中手写大量零散布局样式。

### 2.2 模式：T 型布局

T 型布局是企业级后台产品的经典布局模式，由顶部 Header 和左侧 Sidebar 组成，整体形成“T”字结构。它适合多级导航、长周期使用、高信息密度的管理系统。

#### 适用场景

适用于：

- 数据库管理平台
- 云资源管理平台
- 监控运维系统
- 权限与租户管理系统
- 多模块、多层级的企业级管理后台

不适用于：

- 单页轻工具
- 沉浸式数据大屏
- 编辑器类全屏工作台
- 营销展示页
- 无多级导航需求的简单页面

#### 结构组成

T 型布局包含三个核心区域：

- **Header 顶部导航**：承载 Logo、产品名称、一级导航、全局操作和用户信息。
- **Sidebar 侧边导航**：承载二级及以下功能导航。
- **PageContainer 内容区**：承载页面标题、筛选、表格、卡片、表单和页面级操作。

#### 核心尺寸

| 区域 | 尺寸 | 说明 |
| --- | --- | --- |
| Header 高度 | 48px | 固定高度 |
| Sidebar 展开宽度 | 208px | 完整菜单展示 |
| Sidebar 收起宽度 | 52px | 图标模式 |
| 内容区内边距 | 24px | 页面内容与容器边界间距 |
| 默认 Gutter | 16px | 栅格列间距 |

这些尺寸均遵循 8px 基准栅格，目的是保证导航、内容和卡片之间具有稳定节奏。

#### 响应式规则

| 断点 | 行为 |
| --- | --- |
| `>=1200px` | Sidebar 展开，内容区自适应 |
| `>=992px` 且 `<1200px` | Sidebar 可折叠为图标模式 |
| `<992px` | Sidebar 折叠为浮层抽屉，Header 保留 |
| `<768px` | 顶部导航收起为菜单入口，搜索等全局工具折叠为图标 |

#### 导航层级

- 一级导航放在 Header 中，建议 2-7 个。
- 二级及以下导航放在 Sidebar 中。
- 侧边菜单支持展开、收起和分组。
- 当侧边菜单项超过 6 个时，建议使用分组或滚动。
- 用户应尽量在 3 步内到达目标页面。

### 2.3 Header 顶部导航

Header 是页面最顶层的全局导航区域，用于提供品牌识别、一级导航和全局工具入口。

#### 高度与结构

Header 默认高度为 `48px`。如需扩展，应遵循 `48 + 8n` 的高度规律。

结构通常分为左、中、右三部分：

- **左侧**：Logo + 产品名称。
- **中间**：一级导航，建议与产品名称保持 60px 间距。
- **右侧**：搜索、通知、设置、主题切换、用户头像等全局工具。

#### 内容规范

| 元素 | 属性 | 推荐值 |
| --- | --- | --- |
| Logo | 高度 | 26px |
| 导航项 | 字号 | 14px |
| 导航项 | 水平内边距 | `0 24px` |
| 导航项之间间距 | Margin | `0 12px`，合计 24px |
| 一级导航数量 | 推荐 | 2-7 个 |
| 头像 | 宽 / 高 | 16px × 16px |

#### 视觉状态

Header 导航项应包含以下状态：

- **default**：默认文字色。
- **hover**：背景或文字颜色变化，带平滑过渡。
- **active**：主色文字 + 底部 2px 指示条。
- **disabled**：降低透明度或使用禁用色。

#### 固定定位与内容补偿

Header 可使用 `fixed` 或 `sticky` 固定在页面顶部。

```css
.header {
  position: fixed;
  top: 0;
  z-index: 1000;
  height: 48px;
}
```

如果 Header 使用固定定位，内容区需要补偿 Header 高度。

默认补偿为 `48px`。如果页面需要额外顶部安全间距，可使用 `64px`，其中包含 `48px Header + 16px 内容起始间距`。

```css
main {
  padding-top: 48px;
}

main.with-start-gap {
  padding-top: 64px;
}
```

### 2.4 PageContainer

PageContainer 是框架内唯一承载页面内容的容器，它和 Header、Sidebar 共同组成完整应用结构。

PageContainer 的目标是标准化页面标题、内容区和底部操作区域，让不同页面具备一致的信息架构和操作体验。

#### 布局组成

PageContainer 包含三个核心模块：

- **PageHeader**：页面级导航、标题、概览信息和页面级操作。
- **Content Area**：页面主要内容区域，通过卡片、表格、表单、栅格等方式组织。
- **FooterToolbar**：固定在视口底部，用于页面级保存、提交、批量确认等操作。

#### PageHeader

PageHeader 通常包含 Breadcrumb、页面标题、页面 Tabs 和 Action Area。

| 元素 | 说明 | 使用规则 |
| --- | --- | --- |
| Breadcrumb | 表示信息层级关系 | 3 级及以上时使用。L1/L2 页面默认隐藏。同一产品内展示规则必须一致 |
| 页面标题 | 展示页面名称、返回入口和辅助信息 | 除编辑器、大屏等极端空间场景外，建议始终保留 |
| 页面 Tabs | 区分多个同层级子页面 | 当多个子页面具有独立内容时使用 |
| Action Area | 页面级筛选和操作 | 页面级操作和模块级操作不要混放 |

PageHeader 使用原则：

- 保留页面标题，保证用户明确当前位置。
- **页面标题与选中菜单一致（全局规则）**：页面标题（`page-title`）文案必须与左侧 Sidebar 当前选中（`active`）的 `menu-item` 名称保持一致，作为"当前所在位置"的标识。页面初始加载时即同步，切换菜单时标题随之更新。例如选中「OB 集群」菜单时页面标题为「OB 集群」。页面标题对应模块/菜单位置，其下方的 Tab 与筛选区标题（`.filter-bar-title`）再对应具体子页面（见 [05-Data Input Components.md § 9.2](./05-Data%20Input%20Components.md#92-filter-筛选器)）。
- 浅层页面优先使用返回按钮或页面标题，不强制展示面包屑。
- 一个 PageHeader 中只保留一组页面级操作区。
- 不要同时混用页面级操作和子模块操作。

#### 内容区规范

| 位置 | 间距 | 说明 |
| --- | --- | --- |
| 内容区到 PageHeader | 16px | 页面 Header 与内容区顶部的垂直间距 |
| 内容卡片到容器边缘 | 24px | 卡片与容器边界之间的外边距 |
| 内容卡片之间 | 16px | 相邻卡片之间的 gutter |

内容区规则：

- 内容应通过卡片、表格、栅格、表单等稳定组件组织。
- 内容卡片默认使用 Level 1 阴影。
- 同一页面内卡片间距应保持一致。
- 复杂信息应优先通过分组、Tabs、Collapse 或 Descriptions 组织，而不是堆叠长页面。

#### FooterToolbar

FooterToolbar 用于跨整个页面的全局操作，例如保存、提交、批量确认、下一步等。

适合使用：

- 多步骤表单的“上一步 / 下一步 / 提交”
- 编辑页面的“取消 / 保存”
- 批量配置页面的“确认 / 重置”
- 页面级数据汇总与提交操作

不适合使用：

- 普通卡片内部局部操作
- 表格行内操作
- 简单详情页的单个按钮

FooterToolbar 规范：

- 固定在视口底部。
- 左右与内容容器保持 24px 间距。
- 阴影固定使用 Level 2。
- 操作按钮建议右对齐，辅助说明或汇总信息可放左侧。

### 2.5 Space 间距

Space 用于管理简单的一维间距，避免多个组件过近，形成统一节奏。

复杂布局、两端对齐、自动换行和响应式排列，应优先使用 Flex 或 Grid。

#### 设计目标

- 建立清晰的信息层级。
- 通过不同间距表达信息相关性。
- 保持跨页面视觉节奏一致。
- 减少开发手写 margin / padding 的成本。

#### 间距 Token

8px 是基础间距单位。设计系统中的 margin、padding、gutter 等间距值优先以 8px 为步进。

| Token | 值 | Space 预设 | 使用场景 |
| --- | --- | --- | --- |
| `spacing.xxs` | 4px | - | 最小间距，例如极紧凑图标间距 |
| `spacing.xs` | 8px | `small` | 强相关元素之间，例如图标与文字 |
| `spacing.sm` | 12px | - | 小中间距，用于精细控制 |
| `spacing.md` | 16px | `middle` | 标准间距，推荐使用 |
| `spacing.lg` | 20px | - | 宽松间距，用于区分不同模块 |
| `spacing.xl` | 24px | `large` | 页面级大区块分隔 |
| `spacing.xxl` | 28px | - | 页面级最大分区 |

语义 token：

| Token | 映射 | 用途 |
| --- | --- | --- |
| `marginXs` / `paddingXs` | `spacing.xs` | 超小外边距 / 内边距 |
| `marginSm` / `paddingSm` | `spacing.sm` | 小外边距 / 内边距 |
| `marginMd` / `paddingMd` | `spacing.md` | 标准外边距 / 内边距 |
| `marginLg` / `paddingLg` | `spacing.lg` | 大外边距 / 内边距 |
| `marginXl` / `paddingXl` | `spacing.xl` | 超大外边距 / 内边距 |
| `marginXxl` / `paddingXxl` | `spacing.xxl` | 最大外边距 / 内边距 |

#### Space 组件

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `direction` | 间距方向 | `horizontal` / `vertical` | `horizontal` |
| `size` | 间距大小 | `small` / `middle` / `large` / number / [number, number] | `small` |
| `align` | 对齐方式 | `start` / `end` / `center` / `baseline` | `start` |
| `wrap` | 是否自动换行 | boolean | `false` |
| `separator` | 分隔符 | ReactNode | - |

预设映射：

```md
small = 8px
middle = 16px
large = 24px
```

#### Space.Compact

`Space.Compact` 用于将相邻表单控件和按钮组合为视觉连续的单元。

适用组件：

- Button
- Input
- Select
- DatePicker
- Cascader
- InputNumber
- TimePicker
- TreeSelect
- AutoComplete

示例：

```tsx
<Space.Compact style={{ width: '100%' }}>
  <Input placeholder="请输入" />
  <Button type="primary">搜索</Button>
</Space.Compact>
```

#### 应用指南

| 场景 | 推荐间距 | 实现 |
| --- | --- | --- |
| 图标和文字 | 8px | `spacing.xs` / `Space size="small"` |
| 页面 Header 操作按钮 | 8px | `Space size="small"` |
| 筛选表单组件 | 16px | `Space size="middle"` |
| 表单底部按钮组 | 24px | `Space size="large"` |
| 表格行内操作按钮 | 8px | `Space size="small"` |
| 行内操作组之间 | 16px | `spacing.md` 或 Divider |
| 不同模块之间 | 24px | `spacing.xl` |

#### 最佳实践

推荐：

```tsx
<Space size="small">
  <Button>编辑</Button>
  <Button>删除</Button>
</Space>
```

```tsx
<Space size="middle">
  <Input />
  <Button type="primary">提交</Button>
</Space>
```

避免：

```tsx
<Space size="middle">
  <Button style={{ marginRight: 8 }}>按钮 1</Button>
</Space>
```

不要混用 Space 和手写 margin。不要使用非规范间距值，例如 10px、14px、18px。

### 2.6 Grid 栅格

Grid 用于在有限区域内高效组织内容，适合页面主结构、卡片矩阵、详情分栏和响应式布局。

#### 设计目标

- 高效组织信息。
- 使用 Row 和 Col 建立稳定信息块框架。
- 支持不同屏幕宽度下的响应式适配。

#### 24 栅格原则

设计区域被划分为 24 等分。常见横向布局建议最多四个信息块，最少一个信息块。

所有 grid 相关数值应尽量使用 8px 的倍数。

在复杂数据表、图表大屏、编辑器等特殊场景中，可以打破栅格，但必须优先保证可用性和信息阅读效率。

#### Row / Col API

Row：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `gutter` | 栅格间距 | number / [number, number] / object | 0 |
| `align` | 垂直对齐 | `top` / `middle` / `bottom` / `stretch` | `top` |
| `justify` | 水平对齐 | `start` / `end` / `center` / `space-around` / `space-between` / `space-evenly` | `start` |
| `wrap` | 自动换行 | boolean | `true` |

Col：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 占据列数，1-24 | number | - |
| `offset` | 左侧偏移列数 | number | 0 |
| `order` | 栅格排序 | number | 0 |
| `flex` | Flex 布局属性 | string / number | - |

#### 响应式断点

| 属性 | 断点 | 典型设备 |
| --- | --- | --- |
| `xs` | `<576px` | 手机竖屏 |
| `sm` | `≥576px` | 手机横屏 |
| `md` | `≥768px` | 平板 |
| `lg` | `≥992px` | 笔记本 |
| `xl` | `≥1200px` | 桌面端 |
| `xxl` | `≥1600px` | 大屏 |

#### Gutter

Gutter 设置栅格列之间的间距，应使用 8 的倍数。

| 格式 | 示例 | 说明 |
| --- | --- | --- |
| Number | `gutter={16}` | 四周 16px |
| Array | `gutter={[8, 24]}` | [水平, 垂直] |
| Object | `gutter={{ xs: 8, sm: 16 }}` | 响应式 |

#### 布局模式速查

| 模式 | 示例 | 使用场景 |
| --- | --- | --- |
| 三等分列 | `<Col span={8}>` × 3 | 卡片总览 |
| 侧栏 + 内容 | `<Col span={6}>` + `<Col span={18}>` | 筛选 + 列表 |
| 双列对比 | `<Col span={12}>` + `<Col span={12}>` | 数据对比 |
| 四个指标卡 | `<Col xs={24} sm={12} lg={6}>` | Dashboard |
| 固定 + 自适应 | `<Col flex="200px">` + `<Col flex="auto">` | 复杂工具栏 |

#### 产品场景

| 场景 | 布局建议 |
| --- | --- |
| Dashboard 指标卡 | 4 等分列 `span={6}`，响应式降级 |
| 集群 / 租户详情 | 双列 `span={8} + span={16}` |
| 筛选区域 | Space 管理局部间距，Grid 管理整体布局 |
| 表单页面 | 垂直布局，表单项自适应宽度 |
| 监控看板 | 响应式栅格，图表自动排列 |

### 2.7 Divider 分割线

Divider 用于轻量分隔内容结构。它可以帮助用户快速识别内容边界，但不应替代间距。

优先通过间距表达层级，只有当信息区块确实需要视觉分割时再使用 Divider。

#### 设计目标

- 清晰分隔不同章节或模块。
- 提升内容阅读性。
- 为行内链接或操作提供轻量分隔。

#### 使用场景

| 场景 | 类型 | 说明 |
| --- | --- | --- |
| 页面内容区块分隔 | `horizontal` | 分隔不同模块 |
| 卡片内信息分组 | `horizontal` | 分隔卡片内不同内容块 |
| 表格操作列分隔 | `vertical` | 分隔行内操作 |

#### 视觉规范

- 颜色使用次级边框色 `semantic.color.borderSecondary`。
- 默认厚度为 1px。
- 距离内容 8px-16px。
- 行内垂直 Divider 左右间距为 8px。
- 文本 Divider 文案使用次级文字色。

#### 组件 API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 方向类型 | `horizontal` / `vertical` | `horizontal` |
| `orientation` | 标题位置 | `left` / `right` / `center` | `center` |
| `orientationMargin` | 标题与分割线间距 | string / number | - |
| `plain` | 是否为普通文本样式 | boolean | `false` |
| `dashed` | 是否虚线 | boolean | `false` |

#### 代码示例

组件包名应根据公司内部工程实际统一。以下示例使用占位包名：

```tsx
import { Divider } from '@woqu/design';

<Divider />

<Divider>文本</Divider>

<Divider orientation="left">集群信息</Divider>

<div>
  文本 <Divider type="vertical" /> 链接
</div>
```

#### 最佳实践

推荐：

- 同一页面中 Divider 的类型、颜色和粗细保持一致。
- 卡片内内容较复杂时，用 Divider 辅助信息分组。
- 行内操作较多时，使用垂直 Divider 或“更多”收纳。

避免：

- 用 Divider 替代所有模块间距。
- 在同一区域连续堆叠多个 Divider。
- 用过重颜色或过粗线条破坏页面克制感。

### 2.8 开发落地建议

1. 页面布局优先使用 PageContainer 模式。
2. 间距优先使用 `spacing.*` token，不手写零散 margin。
3. 复杂页面用 Grid 组织主要内容，用 Space 管理局部一维间距。
4. 面包屑、页头操作、底部工具栏的使用规则在同一产品内必须统一。
5. Divider 不应替代间距，优先使用间距表达层级。
6. 响应式断点应遵循 `xs / sm / md / lg / xl / xxl`，不在业务页面中随意定义。
7. Header 固定定位时，明确内容补偿是 48px 还是 64px，避免重复留白。
8. 组件示例中的包名必须在正式文档中统一为公司内部实际使用的组件包。

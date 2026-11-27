# 06 数据展示组件规范

> 适用范围：公司内部数据库类产品、管理后台、运维平台、控制台、资源详情页、监控告警页和任务列表页。  
> 整合原则：以 B 文档的中文结构为主，结合 A 文档中的类型说明、扩展能力、代码示例和参考来源；统一为公司内部产品可直接使用的中文规范。

## 1. 文档目的

数据展示组件用于承载、组织和解释系统中的对象、状态、指标、关系和操作结果。内部产品通常信息密度高、数据量大、状态复杂，因此数据展示组件应优先保证清晰、稳定、可扫描和可操作。

本规范覆盖 7 个组件：

- Card 卡片
- Table 表格
- Tabs 标签页
- Tag 标签
- Tooltip 文字气泡
- Tree 树形控件
- Badge 徽标

## 2. 通用展示原则

### 2.1 信息优先

展示组件应优先呈现用户完成任务所需的信息。视觉装饰不能压过数据本身，卡片、表格、标签、徽标等组件都应服务于信息理解。

### 2.2 层级清晰

标题、内容、状态、操作应有明确层级：

- 标题用于说明对象或模块。
- 内容用于承载核心数据。
- 状态用于表达当前结果或风险。
- 操作用于支持后续任务。

### 2.3 密度可控

后台产品允许较高信息密度，但不能牺牲可读性。表格、列表、标签、树节点应保持稳定行高和间距，避免因内容变化造成布局跳动。

### 2.4 状态明确

数据展示组件必须明确处理以下状态：

| 状态 | 说明 |
|---|---|
| Loading | 数据加载中 |
| Empty | 无数据、无搜索结果、无权限数据 |
| Error | 加载失败或数据异常 |
| Disabled | 当前项不可操作 |
| Selected | 当前项已选中 |
| Expanded | 当前项已展开 |
| Collapsed | 当前项已收起 |

### 2.5 操作克制

表格、树、卡片中的操作不宜过多。行内操作建议最多展示 3 个，超出后收纳到 Dropdown 或更多菜单。

### 2.6 一致表达

同一产品内，相同状态、标签、徽标、表格行操作和树节点表现应保持一致。例如“严重告警”始终使用 `critical` 状态，不应在不同页面混用多个颜色或文案。

## 3. Card 卡片规范

### 3.1 设计目标

Card 是信息容器，用标题、内容和操作组织信息，适用于模块划分、内容分组、指标展示和详情展示。

适用场景：

- 集群概览
- 资源统计
- 详情分组
- 配置分组
- 仪表盘模块
- 多维内容切换

### 3.2 结构组成

| 区域 | 说明 |
|---|---|
| Header | 标题、说明、操作入口 |
| Body | 主要内容区 |
| Actions | 底部或右上角操作区 |
| Extra | Header 右侧扩展操作 |

### 3.3 尺寸规范

| 项目 | 建议值 |
|---|---:|
| 外层圆角 | 8px |
| 默认内边距 | 24px |
| 紧凑内边距 | 16px |
| 标题字号 | 14px - 16px |
| 标题字重 | 500 |
| 卡片间距 | 16px - 24px |
| 默认阴影 | Level-1 |
| Hover 阴影 | Level-2 |

区块标题（section-title）标准（2026-11-03 定稿）：

| 卡片类型 | 标题距卡顶 | 标题下分割线 |
|---|---:|---|
| 字段展示型卡片（标题 + Descriptions 描述网格，见 §3.5 基础信息卡片） | 20px | ❌ 无 |
| 其他类型（表格 / 嵌套子块 / 开关等） | **16px** | ✅ 通栏 1px `--color-neutral-3` |

> 标题字号 16px / 24px / 600 / N10，左右 24px、标题下 16px（两型一致）。

### 3.4 类型

| 类型 | 说明 | 使用场景 |
|---|---|---|
| 默认卡片 | 有边框或阴影的基础容器 | 常规模块分组 |
| 无边框卡片 | `borderless`，无边框、弱容器感 | 页面已有明显分区时 |
| 灰底卡片 | 灰色背景，用于弱分组 | 信息块或说明区 |
| 内嵌卡片 | 嵌套在另一个容器中 | 少量子信息分组，谨慎使用 |
| 可折叠卡片 | 支持展开 / 收起内容 | 次要配置、详情补充信息 |
| Tab 卡片 | Header 中带 Tabs | 同一对象的多维内容切换 |
| Hover 卡片 | Hover 时浮起 | 可点击入口、仪表盘模块 |

使用注意：

- 不建议大量卡片套卡片。
- 卡片内信息应围绕同一对象或同一任务。
- 可点击卡片必须有明确 Hover 状态。
- 可折叠卡片标题必须能概括折叠内容。

### 3.5 基础信息卡片（Basic Info Card）

标题 + Descriptions 描述网格的信息展示卡，用于对象概览、详情页与确认页的基本信息区。2026-11-03 定稿，实例：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html`「基本信息」（Figma 414-16114）。

结构：

```
.card  （radius 8 / shadow-1 / overflow hidden）
├─ .section-title   16px/24px，600，N10，padding 20px 24px 16px
└─ .section-body    padding 0 24px 24px（顶 0——标题距内容由标题 padding-bottom 承担）
   └─ .desc-grid    repeat(4, 1fr)，column-gap 32px，row-gap 16px
      └─ .desc-item   label（N6）+ 8px + value（N10），14px/22px
```

间距标准（全局）：

| 项目 | 值 |
|---|---:|
| 标题距卡顶 | 20px（区别于通用卡标题 24px，见 §3.3） |
| 标题左右 / 下 | 24px / 16px |
| 描述网格列间距 | 32px |
| 描述网格行间距 | 16px |
| 内容区 padding | 0 24px 24px（顶 0） |

规则：

- 网格列数可按字段长度取 2/3/4 列（`repeat(N, 1fr)`），列间距保持 32px；每个子项必须 `min-width: 0`，保证等宽不溢出（全局多列栅格规则）。
- label 用 N6 并带全角冒号，value 用 N10。
- 20px 标题距顶为本卡型专属；通用卡片（标题 + 表格 / 表单等）标题距顶仍为 24px。

### 3.6 核心 API

| 参数 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `title` | 卡片标题 | `ReactNode` | - |
| `extra` | 右上角扩展操作 | `ReactNode` | - |
| `size` | 卡片尺寸 | `default` / `small` | `default` |
| `bordered` | 是否显示边框 | `boolean` | `true` |
| `hoverable` | 是否启用 Hover 浮起 | `boolean` | `false` |
| `actions` | 底部操作组 | `ReactNode[]` | - |
| `tabList` | Tab 列表 | `TabItemType[]` | - |
| `activeTabKey` | 当前激活 Tab | `string` | - |
| `collapsible` | 是否可折叠 | `boolean` | - |

### 3.7 内部产品场景

| 场景 | 推荐方式 |
|---|---|
| 集群概览 | Card + 指标 |
| 资源统计 | Card + 数字 / 趋势 |
| 实例详情 | Card + Descriptions / Table |
| 配置分组 | Card + Form |
| 多维信息 | Card + Tabs |
| 次要信息 | 可折叠 Card |

## 4. Table 表格规范

### 4.1 设计目标

Table 用于以二维表格形式展示数据。每行表示一个对象，每列表示对象属性。表格是内部产品中最重要的数据展示组件，常用于资源列表、任务列表、告警列表、日志列表等场景。

### 4.2 区域组成

| 区域 | 说明 |
|---|---|
| 标题区 | 表格标题、说明、筛选、搜索、批量操作 |
| 内容区 | 表头、数据行、单元格、行操作 |
| 分页区 | 分页、总数、每页条数、快速跳转 |

### 4.3 标题区规范

- 标题字号建议 14px，字重 500。
- 多张表格在同一卡片中出现时，应保留标题。
- 表格带筛选、搜索或说明时，应保留标题。
- 单张表格且无额外控件时，可省略标题。
- 标题说明使用 Tooltip，不直接堆长说明文字。

标题区常见内容：

| 内容 | 说明 |
|---|---|
| 标题 | 当前表格对象 |
| 说明 Tooltip | 字段或统计口径说明 |
| 搜索 | 关键词查找 |
| 筛选 | 状态、类型、时间范围等条件 |
| 刷新 | 重新拉取数据 |
| 列设置 | 控制字段展示 |
| 批量操作 | 对已选数据执行操作 |

### 4.4 内容区规范

| 项目 | 建议值 |
|---|---:|
| 单元格水平内边距 | 16px |
| 默认行高 | 46px（纯内容高，不含 1px 分割线，行距 47px） |
| 紧凑行高 | 38px（纯内容高，行距 39px） |
| 表头高度 | 46px（同默认行高口径，实际占位 47px） |

> **行高为定稿强制值（2026-11-03）**：所有 Table——新建与存量改造——内容高度一律 **46px（默认）/ 38px（紧凑）** 纯内容口径，行距 = 行高 + 1px，**不得按内容或页面自定行高**。唯一例外是内容本身超出行高（如名称单元格双行）按内容自然撑高，但单行内容的行盒必须精确落在 46/38 上（含下一条 inline-flex 对齐细则）。
| 表头文字色 | N8 `#4e5b74`（`--color-neutral-8`） |
| 表头字号 / 字重 | 14px / 400 |
| 表格卡片圆角 | 8px |
| 表格与筛选区间距 | 16px |

表头文字色说明：

- 表头属于"标签 / 辅助信息"层级，应使用 N8 次级文字色（`--color-neutral-8`），而非 N10 主文字色。
- 这样可以让数据行（N10）在视觉上更突出，让表头起到"指引列含义"的作用，而不是抢夺用户注意力。
- 此规则适用于所有表格，包括数据表、配置表、查询结果表等。
- 2026-10 按线上参考页实测校准：字重 500→400（非粗体表头更贴近参考页表格风格）；文字色保持 N8 不变。
- 列标题若为可点击的排序按钮，hover 时颜色应切换为主色（`--color-primary-5`），不要直接跳到 N10。

行操作规则：

- 行内操作最多展示 3 个。
- 超过 3 个操作时收纳到更多菜单。
- 不可用操作可置灰或隐藏，但同一产品内需统一。
- 删除、释放、停用等危险操作应使用危险色，并配合确认。

表格编辑规则：

- 支持单字段编辑、单行编辑和多行编辑。
- 单行编辑需要提供保存 / 取消。
- 多行编辑建议统一保存，避免每行重复提交。
- 编辑失败时应定位到具体字段或行。
- 名称单元格（`.cell-cluster`）行内快捷图标：name 行与 meta 行各一个，统一**钉在单元格区域最右缘**，`margin-left: 8px`（14×14，`--color-primary-5`，hover 主色 L4）；文字 `flex: 1` 撑满该行，图标不随文字长度移动（短文字时仍在区域右端）。
  - **name 行 · 修改图标**：IconPark `1263570`，重命名入口；**仅集群参数模板列表**（模板名称行）展示。集群主列表不展示修改图标（2026-10 调整：集群名称的修改不经列表行内入口）。
  - **meta 行 · 复制图标**：IconPark `1263572`，复制入口；仅平铺行有（树形父行无 meta 行）。
  - 复制图标适用于所有使用名称单元格的列表（树形父行 / 平铺行 / 模板列表）；修改图标仅模板列表（见上）。

视觉规则：

- 可使用斑马纹：偶数行 `#f5f8fc`，奇数行 `#ffffff`。
- **行下划线标准**：`1px solid var(--color-neutral-3)`（#e3e7ed），代码端一律用 `border-bottom` 实现。设计稿中该线常以投影（drop-shadow 0 1px 0）表达——那只是设计端画法，开发按 1px border 还原，不加模糊。
- **行高与分割线的关系（所有 Table 组件通用，含表头行）**：设计稿标注的行高（如 38px / 46px）= **纯内容高度，不含分割线**。分割线 1px 画在该高度**之外**（紧贴其下）→ 行距 = 行高 + 1px（如 38 + 1 = 39，对应设计稿行节奏 y435/474/513）。表头行同样适用：表头底边即表头与表体的分割线（如 thead 46 → 实际占位 47）。
  - 实现：td `box-sizing: content-box` + `height: <行高>` + `border-bottom: 1px`，保证边框不侵占内容高度（横向无边框时列宽与内嵌控件宽度不受影响）。
  - **td 内 inline-flex 内容必须 `vertical-align: top`**：行内操作（row-actions）、状态点（status-plain）、IP 描边值（ip-tag）等 inline-level 盒，当盒高 = 行高（如 22px）时，默认 baseline / middle 对齐会因内部文字 metrics 与 td strut 的基线差把行盒撑高 1–2px（22 → 23/24），破坏「行距 = 行高 + 1」语义（曾致 46 标准行实渲染 47/48）。`vertical-align: top` 时盒高与 strut 相同、不撑行盒；单元格整体垂直居中仍由 td 的 `vertical-align: middle` 负责（cell 级属性，与内部元素的 display/vertical-align 无关）。盒高 > 行高的内容（如双行名称单元格）不受此规则约束，按内容自然撑高。
  - 存量说明：树形主表 `.data-table` 行高由双行名称内容自然撑出、分割线为 collapse 共享边（行距 = 行高），属历史实现；**新建表格及对齐新稿的表格一律按本规则执行**。
- 宽度溢出时使用横向滚动。
- 高度溢出时可固定表头。
- 重要状态使用 Tag 或 Badge 表达。
- **集群健康状态（Healthy / Unhealthy）采用无背景状态点**（完整规格见 **§9.5 状态点组件**）；过程类状态（创建中/删除中）仍用 Tag。

行下划线适用类型：

| 表格类型 | 行间下划线 | 最后一行下划线 | 行区分手段 | 实例 |
|---|---|---|---|---|
| 表单/配置矩阵表（向导、参数设置内嵌表格） | ✅ 每行 1px | ✅ 有 | 行下划线 | ONM 可用性测试表（onm-table）、集群参数表（cf-param-table） |
| 树形主列表（含展开子表的父行） | ✅ 每行 1px | ✅ 有 | 白底 + 行下划线（父行**不参与斑马纹**，一律白底；hover/selected 主色不变；展开的子表 detail 行样式独立） | 集群列表主表父行（tree-table 的 tree-parent，2026-11-03） |
| 斑马纹数据列表（主业务列表） | ❌ 无 | ✅ 仅表格底线 1px | 斑马纹 | 集群参数模板列表（param-table） |
| 只读明细表（卡片内嵌） | ❌ 无 | ✅ 仅表格底线 1px | 斑马纹 | 一体机主机表（appliance-table） |

> 斑马纹与行间下划线不叠加使用：有斑马纹的表格靠底色区分行，不再画行间线，仅保留表格底部收尾线。
> 树形主列表例外：父行用「白底 + 每行 1px 分割线」而非斑马纹——父行是可展开的操作入口，白底 + 通栏分割线的层级感更清晰；斑马纹仍适用于其平铺/参数模板变体。

### 4.5 分页区规范

| 项目 | 建议值 |
|---|---:|
| 与表格内容间距 | 16px |
| 分页按钮尺寸 | 32px x 32px |
| 分页区对齐 | 默认右对齐 |

分页使用建议：

- 超过 20 条数据建议分页。
- 大数据量场景展示总数。
- 超过 100 条建议支持每页条数选择。
- 超过 500 条建议支持快速跳转。

### 4.6 状态规范

| 状态 | 表现 |
|---|---|
| Loading | 表格骨架屏或加载态 |
| Empty | 居中展示“暂无数据”，可带操作引导 |
| Error | 展示错误说明和重试入口 |
| Selected | 展示已选数量和批量操作 |
| Expanded | 展示展开行内容 |
| Disabled | 操作不可用或行不可操作 |

### 4.7 横向滚动与固定列（sticky columns）

当表格列数多、宽度超出容器时，必须采用「双层包裹 + sticky 固定列 + 方向感知阴影」的方案，保证关键列（复选框、名称、行操作）始终可见，同时用阴影提示用户「还有内容被遮挡」。

#### 4.7.1 DOM 结构

工具栏（toolbar）与滚动区域是**兄弟节点**，不嵌套。滚动区域用双层包裹：

```
.table-toolbar              ← 兄弟,独立块,不参与横向滚动
.table-wrap-outer           ← position: relative; overflow: clip
  .table-wrap               ← overflow-x: auto（真正的滚动容器）
    .data-table
```

规则：

- **toolbar 必须是 `.table-wrap-outer` 的兄弟**，不能是子节点。否则阴影会画到工具栏上，暗示工具栏属于滚动区（实际不是）。
- **`.table-wrap-outer` 用 `overflow: clip`**，不是 `hidden`。`hidden` 会创建滚动容器并改变 sticky 的参照系；`clip` 只裁切溢出，不创建滚动容器，sticky 列仍以 `.table-wrap` 为参照。
- **阴影画在 outer 上**（`.table-wrap-outer::before / ::after`），不能画在 `.table-wrap` 上 —— 后者会随内容滚动，无法固定在视口边缘。

#### 4.7.2 固定列（sticky columns）

| 固定位置 | 典型列 | 定位 |
|---|---|---|
| 左侧 | 复选框列 | `position: sticky; left: 0` |
| 左侧 | 名称列 | `position: sticky; left: <复选框列宽>` |
| 右侧 | 行操作列 | `position: sticky; right: 0` |

z-index 层级（保证表头遮挡滚动的表体、阴影遮挡一切）：

| 元素 | z-index |
|---|---|
| `thead` 的 sticky 单元格 | 2 |
| `tbody` 的 sticky 单元格 | 1 |
| 阴影伪元素（`::before` / `::after`） | 3 |

左阴影定位变量 `--sticky-left-width`（= sticky 左区合计宽，阴影 `::before` 的 `left` 基准）：

- 列宽**固定**的表可写常量（如树形表 展开列 40 + OB集群列 = 240）。
- 列宽**随容器比例变化**的表（colgroup 用 `calc(... * n / 分母)` 分配剩余宽）**必须 JS 实测**（首两列 `getBoundingClientRect()` 合计，渲染 / resize 后更新）——写常量会在窗口化时阴影错位，名称列的行内操作图标（06 §4.4）视觉上落到阴影右侧，看似不属于 sticky 区。

> thead 的 sticky 单元格必须比 tbody 高一级，否则横向滚动时表体内容会从表头单元格下方漏出来。

#### 4.7.3 固定列背景规则

sticky 单元格必须为**每一种行状态显式设置背景色**，否则横向滚动时下方内容会透过来：

| 行状态 | sticky 单元格背景 |
|---|---|
| 默认（奇数行） | `#fff` |
| 斑马纹（偶数行） | `--color-neutral-1` |
| hover | `--color-primary-1`（L1） |
| selected | `--color-primary-1`（L1） |
| 表头 | `--color-neutral-1` |

> hover 与 selected 用同一个 `--color-primary-1`。每个 sticky 列（左 1、左 2、右末列）都要单独写一遍这四态背景，不能依赖 `tr` 的背景继承 —— sticky 单元格脱离了正常流，`tr` 背景透不过来。

#### 4.7.4 方向感知的滚动阴影

阴影的核心规则：**只在该方向确实有被遮挡内容时才出现**。

| 滚动位置 | 左阴影（`::before`） | 右阴影（`::after`） |
|---|---|---|
| 未溢出（内容全显示） | 不显示 | 不显示 |
| 溢出 + 滚到最左（`scrollLeft = 0`） | 不显示 | 显示 |
| 溢出 + 中间位置 | 显示 | 显示 |
| 溢出 + 滚到最右（`scrollLeft = max`） | 显示 | 不显示 |

JS 在 `scroll` / `resize` / `ResizeObserver` 回调中切换三个类：

```js
const maxScroll = wrap.scrollWidth - wrap.clientWidth;
const hasOverflow = maxScroll > 1;
outer.classList.toggle('has-overflow', hasOverflow);
outer.classList.toggle('has-left-shadow', hasOverflow && wrap.scrollLeft > 1);
outer.classList.toggle('has-right-shadow', hasOverflow && wrap.scrollLeft < maxScroll - 1);
```

阴影实现要点：

- **用 `linear-gradient` 而非 `box-shadow`**。`box-shadow` 的 blur 会让最深色位置偏移，难以精确对齐 sticky 列边缘；渐变可以像素级控制最深色落在 sticky 列边界上。
- **右阴影**：渐变从左（透明）到右（最深 `rgba(19,29,48,.09)`），最深色精确对齐右侧 sticky 列的 left edge。
- **左阴影**：方向相反，渐变从左（最深）到右（透明），最深色对齐左侧 sticky 列的 right edge。
- **阴影位置变量化**：右阴影 `right: var(--action-col-width)`，左阴影 `left: var(--sticky-left-width)`，由 JS 按实际列宽更新。
- **不遮挡横向滚动条**：阴影 `bottom: 12px`（预留滚动条高度），配合 `.table-wrap` 的 12px 滚动条。

**滚动条全局标准**（适用所有滚动容器：表格、侧边栏、下拉选项区、子表、抽屉表格滚动区、文档级滚动条；2026-10 定稿）：

- 粗细：**12px**（横向 `height: 12px` / 纵向 `width: 12px`）。
- thumb：默认 `--color-neutral-3`，**hover 与 active（按住拖动）均加深为 `--color-neutral-5`**；圆角 `6px`。
- track：透明。
- Firefox：`scrollbar-width: thin` + `scrollbar-color: var(--color-neutral-3) transparent`（Firefox 不支持 thumb hover 变色，取默认色即可）。
- **实现方式：全局通配选择器**（`*::-webkit-scrollbar*` + `* { scrollbar-width/color }`），写在页面样式区最前——任何 `overflow` 滚动容器（含未来新增的下拉、弹窗、面板）零配置自动统一，禁止再按容器单独挂滚动条样式。

#### 4.7.5 操作列宽度自适应

行操作列宽度不写死，由内容动态撑开，避免操作文字变化时列宽不变：

- CSS 变量 `--action-col-width`，colgroup 最后一列 `<col style="width: var(--action-col-width)">`。
- JS `updateActionColWidth()`：测首行 `.row-actions` 的 `offsetWidth`，加上左 padding（16）和右间距（24），写入 CSS 变量。
- 在 IconPark 图标渲染完后再测（`requestAnimationFrame(updateActionColWidth)`），否则宽度不准。
- 左侧 sticky 列的总宽度用 `--sticky-left-width`，供左阴影定位。

#### 4.7.6 行 hover 过渡同步

整行 hover 背景过渡时，**sticky 列必须和中间列同步变色**，不能出现「中间渐变、左右瞬间跳变」：

- `.data-table tbody tr { transition: background .15s ease; }`
- `.data-table tbody td { transition: background .15s ease; }`

> 必须同时给 `tr` 和 `td` 加同一个 transition。sticky 列有自己的 background 规则（见 4.7.3），如果只有 `tr` 有 transition，sticky 的 `td` 会瞬间跳变，视觉不同步。

DOM 结构参考：

```html
<div class="table-toolbar">…</div>
<div class="table-wrap-outer">
  <div class="table-wrap">
    <table class="data-table">
      <colgroup>
        <col style="width: 40px" />                       <!-- 复选框,sticky 左 -->
        <col style="width: 240px" />                      <!-- 名称,sticky 左 -->
        …
        <col style="width: var(--action-col-width)" />    <!-- 行操作,sticky 右 -->
      </colgroup>
      <thead>…</thead>
      <tbody>…</tbody>
    </table>
  </div>
</div>
```

### 4.8 内部产品场景

| 场景 | 推荐方式 |
|---|---|
| 集群列表 | Table + Filter + Pagination |
| 实例列表 | Table + 状态 Tag + 行操作 |
| 告警列表 | Table + 告警级别 Tag + 时间排序 |
| 任务列表 | Table + 进度 / 状态 / 操作 |
| 审计日志 | 高密度 Table + 时间筛选 |
| 批量操作 | 勾选后出现批量操作区 |

### 4.9 嵌套子表格（Nested Table）

展开父表行后,在跨整行的 detail 单元格内渲染一张**独立的子表**(自己的列、滚动、固定列、表头),展示该行的从属数据(如集群下的 OBServer 实例)。遵循 Ant Design「嵌套子表格」模型——子表是独立 Table 实例,不与父表共用滚动/固定列。

#### 4.9.1 DOM 结构

```
<tr class="tree-parent">…父行各列…</tr>
<tr class="tree-detail">                          ← 展开行
  <td colspan="N">                                ← 跨整行单格,必须 position:static(见 4.9.3)
    <div class="tree-subtable-pin">               ← 外层:钉视口(解耦),非滚动
      <div class="tree-subtable">                 ← 内层:独立横向滚动容器(overflow-x:auto)
        <table>…子表列头 + 行…</table>
      </div>
    </div>
  </td>
</tr>
```

外层 `.tree-subtable-pin` 与内层 `.tree-subtable` **必须分离**:定位/transform 放外层、滚动放内层。若把 transform 直接设在滚动容器上,会破坏其内部 `position: sticky`(实测)。

#### 4.9.2 解耦:子表钉视口

父表横向滚动时,子表**原地不动、铺满可视区**,仅由自己的滚动条控制(不随父表横滚带走)。实现二选一:

- **CSS sticky(推荐,零抖动)**:`.tree-subtable-pin { position: sticky; left: 0; width: var(--table-vw) }`;`--table-vw` 由 JS 在渲染/resize 时更新为 `.table-wrap` 可视宽。
- **JS transform(备选)**:外层 `width = clientWidth` + `transform: translateX(+scrollLeft)` 反向抵消父表横滚,需在主表 scroll/resize 时同步。

#### 4.9.3 detail 单元格规则(关键)

detail 行的唯一 colspan `<td>` 同时是 `:first-child` 与 `:last-child`,会被主表 sticky 首/末列规则误伤。**必须复位为普通单元格**:

```css
.data-table .tree-detail > td {
  position: static !important;
  z-index: auto !important;
  padding: 0 !important;
  background: var(--color-neutral-1) !important; /* 展开行底色 */
}
```

> 不复位的后果:sticky left+right 双钉 + 操作列 padding 会与解耦机制双重补偿,子表反被父表横滚带偏。

#### 4.9.4 子表独立滚动与固定列

- `.tree-subtable { overflow-x: auto; overscroll-behavior: contain }`,有自己的横向滚动条;子表上的 wheel/scroll 事件 `stopPropagation`,避免链式冒泡到主表。
- 子表内部固定列(首列 `left:0`、操作列 `right:0`)sticky 相对**子表自身**滚动容器,独立于主表;背景随条纹/hover 同步(用 `!important` 压过主表后代选择器的泄漏)。

#### 4.9.5 子表滚动阴影(挂非滚动外层)

阴影 `::before`/`::after` 挂在**非滚动的外层 `.tree-subtable-pin`** 上(不是滚动容器 `.tree-subtable`),否则会随子表内容横移、贴不住列边缘。

- 位置:`left: var(--sub-first-w)`、`right: var(--sub-last-w)`,由 JS `setupSubShadows` 实测子表首/末列宽写入(列宽变化时也准)。
- 方向感知:左阴影 = 已向右滚(`scrollLeft > 1`)、右阴影 = 未到右(`scrollLeft < max - 1`),滚到尽头对应侧消失。
- `z-index: 5`(高于子表卡片 4)确保可见。

#### 4.9.6 层叠与遮盖

| 层 | z-index | 作用 |
|---|---|---|
| 子表阴影(`.tree-subtable-pin::before/::after`) | 5 | 贴子表首/末列边缘 |
| 子表卡片(`.tree-subtable-pin` / `.tree-subtable`) | 4 | 遮盖主表在 detail 行的投影 |
| 主表 sticky 列阴影(`.table-wrap-outer::before/::after`) | 3 | 主表首/末列边缘 |
| sticky 列(thead / tbody) | 2 / 1 | 固定列遮挡滚动内容 |

子表卡片 z-index 4 > 主表阴影 3,故主表首/末列阴影**不延伸进子表区域**。

#### 4.9.7 子表视觉规格

- 表头高 46px、背景 `--color-neutral-1`;数据行高 46px。
- 斑马纹:奇数行白底、偶数行 `--color-neutral-1`(规则置于 hover 之前,保证 hover 的 primary-1 优先)。
- 横向滚动条样式按**滚动条全局标准**(§4.7.4:12px、neutral-3 拇指、hover/active neutral-5、透明轨道、radius 6px)。
- 卡片视觉:**直角(无圆角)** + `box-shadow: var(--shadow-1-down)`(2026-10 由 radius-md 调整为 0,子表与主表上下缘齐平);容器无 padding(表格铺满卡片)。

#### 4.9.8 展开列(独立列)

父表最前设**独立的展开列**(Ant Design 风格),± 展开按钮单独成列、不与数据首列混排。

**展开按钮规格(2026-10 对齐 OCP 参考页交互,颜色按 Woqu 标准;适用于**所有表格行展开按钮**——嵌套子表格父行、树形表格、可展开列表通用)**:

| 项 | 标准 |
|---|---|
| 容器 | 16×16 白底方块,边框 1px `--color-neutral-3`,圆角 4px(`--radius-sm`) |
| 「+/−」图形 | CSS 伪元素绘制,**grid 重叠上下左右居中**:横线 9×1px + 竖线 1×9px,`--color-neutral-9` |
| 交互动效 | 点击展开 = **竖线 rotate 90° 收合为「−」**(transform 0.3s 过渡,不做弹性回摆);收起反向 |
| hover / 展开态 | 边框与线条转主色 `--color-primary-5` |
| 热区 | 16×16 即可点区域,整块响应 |

- 展开列列宽固定 = `padding-left(24) + 按钮(16)`;按钮用 `vertical-align: middle` 垂直居中(勿用 `display:flex`——会破坏 td 的 table-cell 行为、使 td 不随行高拉伸,按钮贴顶)。
- 第 2 列(数据首列)sticky `left: var(--first-col-width)` 紧随其后;`--first-col-width` 由 JS **在设完 `--data-cols` / `--action-col-width` 之后**实测(读取 `getBoundingClientRect` 会强制 reflow,拿到稳定值,避免首帧旧值残留致与展开列错位出现空隙)。

## 5. Tabs 标签页规范

### 5.1 设计目标

Tabs 用于收纳同一层级的不同内容，支持用户在并列内容之间快速切换。

### 5.2 类型

| 类型 | 说明 | 使用场景 |
|---|---|---|
| 线型 Tabs | 默认样式，层级轻 | 页面主内容切换 |
| 卡片型 Tabs | 容器感更强 | Card 内部或模块内部切换 |
| 可编辑 Tabs | 支持新增、关闭 | 动态对象编辑 |
| 胶囊 / 圆角 Tabs | 视觉更突出 | 轻量筛选或特殊场景，谨慎使用 |

### 5.3 使用规则

- 同一组 Tabs 表示同一层级内容。
- 一级 Tabs 和二级 Tabs 应有视觉区分。
- Tabs 数量建议不超过 7 个。
- 超过 7 个时考虑滚动、下拉或侧边导航。
- Tabs 不用于流程步骤，流程应使用 Steps。
- Tab 文案应简短，避免长句。

### 5.4 内部产品场景

| 场景 | 推荐 |
|---|---|
| 集群详情 | 概览 / 节点 / 租户 / 监控 / 日志 |
| 告警中心 | 当前告警 / 历史告警 / 告警规则 |
| 任务中心 | 运行中 / 已完成 / 失败 |
| 配置页 | 基础配置 / 高级配置 / 访问控制 |

## 6. Tag 标签规范

### 6.1 设计目标

Tag 用于标记对象属性、状态、分类和筛选条件。内部产品中，Tag 常用于状态表达、告警等级、资源类型和筛选条件回显。

### 6.2 类型

| 类型 | 说明 |
|---|---|
| 默认标签 | 普通属性标记 |
| 状态标签 | 表示运行状态、任务状态、告警级别 |
| 多彩标签 | 表示分类或分组 |
| 可关闭标签 | 筛选条件、临时标签 |
| 可选中标签 | 轻量筛选 |
| 胶囊标签 | 特殊展示场景，谨慎使用 |

### 6.3 状态色

| 状态 | 使用场景 |
|---|---|
| `default` | 普通、未知、未开始 |
| `processing` | 运行中、处理中 |
| `success` | 成功、健康、已完成 |
| `warning` | 警告、需关注 |
| `error` | 错误、失败 |
| `critical` | 严重告警、致命风险 |

规则：

- `critical` 用于严重告警或致命风险，应保留为内部产品状态。
- 状态 Tag 不应随意使用多彩色。
- 业务分类 Tag 和状态 Tag 要区分。
- 长标签使用省略 + Tooltip。
- 可关闭标签用于筛选条件，不用于状态展示。

### 6.4 内部产品场景

| 场景 | 推荐状态 |
|---|---|
| 集群运行中 | `processing` |
| 健康 / 成功 | `success` |
| 有风险 | `warning` |
| 失败 / 异常 | `error` |
| 严重告警 | `critical` |
| 未知状态 | `default` |

## 7. Tooltip 文字气泡规范

### 7.1 设计目标

Tooltip 用于承载简短补充说明。它通常在鼠标悬停、聚焦或点击时出现，只展示纯文本，不承载复杂操作。

### 7.2 使用规则

- 用于解释图标含义、字段口径、操作说明。
- 不承载按钮、链接、表单等复杂内容。
- 复杂说明应使用 Popover 或 Modal。
- 图标按钮必须提供 Tooltip。
- Tooltip 层级须高于页面 sticky 页头等悬浮元素（`z-index: 1200`，09 §3.2 登记），避免被页头遮挡。
- 表格列标题说明可使用 Tooltip。
- 移动端谨慎使用 Hover，优先点击触发。
- **触发与显隐**：图标类 Tooltip 由 hover（mouseenter）触发显示、移开（mouseleave）隐藏；点击宿主执行动作时立即隐藏（含宿主播放动画期间）。
- **定位与实现（全局标准，2026-10 定稿）**：气泡位于触发元素**上方 8px、水平居中**；浮层**挂 body 根层**（`position: fixed` + JS 视口坐标定位、`z-index: 1200`（09 §3.2 登记）），**禁止以宿主伪元素（`::before`/`::after`）承载气泡**——宿主的 transform 动画（如刷新图标旋转）会连带气泡旋转，层级亦受宿主 stacking context 封装而被 sticky 页头遮挡（实现样例：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html` 标题刷新图标 `.page-title-tip`）。

### 7.3 尺寸规范

| 项目 | 建议值 |
|---|---:|
| 最大宽度 | 250px |
| 字号 | 14px |
| 行高 | 22px |
| 内边距 | **6px 12px**(垂直 6 / 水平 12;2026-10 由 6px 8px 调整) |
| 圆角 | 6px |
| 背景 | 白色 `#ffffff` |
| 文字色 | `--color-neutral-10` |
| 阴影 | `0 6px 16px rgba(54,69,99,.08), 0 3px 6px -4px rgba(54,69,99,.12)` |
| 箭头 | 8×8 白色方块 rotate 45°,置于气泡底部(贴目标方向) |
| 与触发元素间距 | **8px**(气泡底缘距触发元素顶缘;下方触发时对称) |
| 箭头水平位置 | **随触发元素居中**(JS 计算,钳制在气泡内边距 8px;单点场景即气泡左下) |

> 2026-10 按线上参考页实测校准:字号 12→14、行高 20→22、圆角 4→6,并补全背景 / 文字色 / 阴影 / 箭头(白底主题,非黑底)。

> **图表内 tooltip(ECharts)互引(2026-11-26)**:图表悬浮气泡(ECharts `tooltip`,axis/item 触发)**气泡皮肤沿用本节规格**(白底 / 圆角 6 / 两级阴影 / padding 6px 12px / 12px-18px 文字);其专有内容结构(时间首行 N8 / 标记点 6×6 / 数值右对齐 / 宽 260px)、数据绑定与触发粒度等**图表绑定行为不在本节**,统一记录于 **08-Chart Specifications.md**(折线图 §2.3 / 环形图 §3)。

### 7.4 使用场景

| 场景 | 建议 |
|---|---|
| 图标含义说明 | 使用 Tooltip 补充语义 |
| 表格字段说明 | 列标题旁放说明图标 |
| 操作文案解释 | 替代原生 `title` |
| 复杂信息展示 | 改用 Popover 或 Modal |
| 移动端 | 点击触发，避免误触 |

## 8. Tree 树形控件规范

### 8.1 设计目标

Tree 用于展示具有层级关系的数据结构，支持展开、折叠、选择、搜索等交互。

### 8.2 尺寸规范

| 项目 | 建议值 |
|---|---:|
| 节点高度 | 32px |
| 紧凑节点高度 | 28px |
| 节点缩进 | 24px |
| 展开图标宽度 | 24px |
| 复选框尺寸 | 16px |
| 图标与文字间距 | 8px |

### 8.3 使用规则

- 默认展开层级不宜过深。
- 超过 100 个节点必须支持搜索。
- 多选树需要明确父子联动关系。
- 禁用节点应说明原因。
- 节点文字过长时省略并使用 Tooltip。
- 节点操作不宜过多，复杂操作放入更多菜单。

### 8.4 内部产品场景

| 场景 | 推荐 |
|---|---|
| 资源树 | Tree |
| 集群树 | Tree |
| 租户树 | Tree |
| 权限树 | Tree + Checkbox |
| 文件目录 | Tree |
| 数据分类 | Tree |

## 9. Badge 徽标规范

### 9.1 设计目标

Badge 用于表达数量提醒、状态提示、新内容提醒和特殊标记。它通常依附在图标、头像、按钮、卡片或菜单项上。

### 9.2 类型

| 类型 | 说明 |
|---|---|
| 数字徽标 | 展示消息数、告警数、任务数 |
| 小红点 | 提示有新内容，不展示数量 |
| 状态点 | 表示在线、离线、运行状态 |
| Ribbon 缎带 | 特殊标记，例如 Beta、推荐 |
| 图标徽标 | 使用图标表达特殊状态 |
| 进度徽标 | 展示任务或处理进度 |

### 9.3 核心属性

| 属性 | 说明 |
|---|---|
| `count` | 数字 |
| `dot` | 小红点 |
| `status` | 状态点 |
| `size` | 大小 |
| `offset` | 偏移 |
| `overflowCount` | 封顶值，默认 99 |
| `showZero` | 零值时是否展示 |
| `color` | 自定义颜色 |
| `icon` | 图标模式 |
| `progressProps` | 进度信息 |

### 9.4 使用规则

- 消息数量使用 `count`。
- 仅提示有新内容时使用 `dot`。
- 在线 / 离线使用 `status`。
- 告警数量可结合 `warning` / `error` / `critical` 语义色。
- `overflowCount` 默认 99，避免数字过大。
- 0 值默认隐藏，必要时通过 `showZero` 显示。
- 常规尺寸使用 `default`，紧凑布局使用 `small`。

### 9.5 状态点组件（Status Dot，无背景健康状态，2026-10 定稿）

**结构**：`状态点 8×8 圆 + 状态文字`（14px，间距 8px，inline-flex 垂直居中）——**无 tag 底框**，裸 dot + 文字。适用于集群健康二态（Healthy / Unhealthy）等以健康状态呈现的列表列。

| 状态 | dot 颜色 | 文字 | 动画 |
|---|---|---|---|
| Healthy | `--color-success`（#0ac185） | Healthy | 无（静态） |
| Unhealthy | `--color-error`（#f53f3f） | Unhealthy | **波纹扩散**（见下） |
| 已启动（CGroup 等运行态） | `--color-success` | 已启动 | 无 |
| 部分启动（CGroup 部分运行态） | `--color-warning` | 部分启动 | 无 |
| 未启动（CGroup 停用态） | `--color-neutral-4` | 未启动 | 无 |

**波纹扩散动画（Unhealthy / 进行警示态专用）**：dot 的 `::after` 伪元素（absolute 覆盖 dot）绘制 **1px 同色圆环**，动画 `1.2s infinite ease-in-out`：

```css
@keyframes statusWave {
  0%   { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(2.4); opacity: 0; }
}
```

效果 = 圆环从 dot 向外扩散约 3 倍并淡出（雷达波纹感），对齐 OCP 参考页 processing 动效（`antStatusProcessing`）。Healthy / 已停止等稳定态**不加动画**。

**边界**：过程类状态（创建中 / 删除中 / 部分启动）仍用 **Tag 标签**（§6），不使用本组件。

### 9.6 内部产品场景

| 场景 | 推荐 |
|---|---|
| 集群 / 实例健康检查结果 | 状态点（Healthy / Unhealthy） |
| 未读消息 | count |
| 新内容提醒 | dot |
| 在线 / 离线 | status |
| 告警数量 | count + warning / error / critical |
| 任务进度 | progressProps |
| Beta / 推荐 | Ribbon |

## 10. 公司内部产品场景建议

| 场景 | 推荐组件 |
|---|---|
| 集群概览 | Card |
| 指标统计 | Card + Badge / Tag |
| 集群列表 | Table |
| 告警列表 | Table + Tag + Badge |
| 任务列表 | Table + Tag / Badge |
| 详情页内容分组 | Card + Tabs |
| 字段口径说明 | Tooltip |
| 资源层级展示 | Tree |
| 权限配置 | Tree + Checkbox |
| 状态展示 | Tag |
| 消息提醒 | Badge |

## 11. Token 参考

### 11.1 Card Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `card.padding.md` | 24px | 默认内边距 |
| `card.padding.sm` | 16px | 紧凑内边距 |
| `card.radius` | 8px | 外层圆角 |
| `card.shadow.default` | Level-1 | 默认阴影 |
| `card.shadow.hover` | Level-2 | Hover 阴影 |

### 11.2 Table Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `table.cell.padding.inline` | 16px | 单元格横向内边距 |
| `table.header.height` | 46px | 表头高度（纯内容高，不含分割线，实际占位 47px） |
| `table.header.color` | N8 `#4e5b74` | 表头文字色（次级文字色，非主文字色 N10） |
| `table.header.fontSize` | 14px | 表头字号 |
| `table.header.fontWeight` | 400 | 表头字重（2026-10 由 500 调整；色 N8 保持） |
| `table.row.height.md` | 46px | 默认行高（**纯内容高，不含分割线**，行距 47px，§4.4） |
| `table.row.height.sm` | 38px | 紧凑行高（纯内容高，行距 39px，同上） |
| `table.row.pitch` | 行高 + 1px | 行距 = 内容行高 + 1px 分割线（§4.4「行高与分割线的关系」，全组件通用） |
| `table.pagination.marginTop` | 16px | 分页与表格间距 |
| `table.row.hover.bg` | `--color-primary-1` | 行 hover 背景（L1） |
| `table.row.selected.bg` | `--color-primary-1` | 行选中背景（L1） |
| `table.sticky.outer.overflow` | `clip` | 外层裁切方式（不可用 hidden） |
| `table.sticky.shadow.color` | `rgba(19,29,48,.09)` | 滚动阴影最深色 |
| `table.sticky.shadow.width` | 24px | 阴影渐变宽度 |
| `table.scrollbar.size` | 12px | 滚动条粗细(横/纵通用,§4.7.4 全局标准) |
| `table.scrollbar.color` | `--color-neutral-3` | 滚动条 thumb 默认色 |
| `table.scrollbar.color-active` | `--color-neutral-5` | thumb hover / active 色 |

### 11.3 Tag Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `tag.height.md` | 24px | 默认标签高度 |
| `tag.height.sm` | 20px | 小标签高度 |
| `tag.radius` | 4px | 标签圆角 |
| `tag.padding.inline` | 8px | 横向内边距 |

### 11.4 Tooltip Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `tooltip.maxWidth` | 250px | 最大宽度 |
| `tooltip.padding` | 6px 12px | 内边距（垂直 6 / 水平 12，§7.3） |
| `tooltip.radius` | 6px | 圆角 |
| `tooltip.font.size` | 14px | 字号（行高 22px，§7.3） |

### 11.5 Tree Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `tree.node.height` | 32px | 默认节点高度 |
| `tree.node.height.compact` | 28px | 紧凑节点高度 |
| `tree.node.indent` | 24px | 层级缩进 |
| `tree.icon.width` | 16px | 展开按钮宽度（16×16 方块，含 24×24 语义热区由布局 padding 提供） |

### 11.6 Badge Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `badge.count.height` | 20px | 数字徽标高度 |
| `badge.dot.size` | 6px | 小红点尺寸 |
| `badge.status.size` | 6px | 状态点尺寸 |
| `badge.overflowCount` | 99 | 默认封顶值 |

## 12. 开发实现说明

### 12.1 组件来源表达

规范正文不直接绑定底层组件库。开发实现可基于公司内部组件库封装，例如：

```tsx
import {
  Card,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Tree,
  Badge,
} from '@woqu/design';
```

如果项目当前仍直接使用 Ant Design 或 OceanBase Design，应在项目开发说明中单独标注，不建议写入设计规范正文。

### 12.2 示例

Card 示例：

```tsx
<Card title="集群概览" extra={<Button type="link">查看详情</Button>}>
  <MetricGroup data={clusterMetrics} />
</Card>
```

Table 示例：

```tsx
<Table
  rowKey="id"
  columns={columns}
  dataSource={clusters}
  pagination={{
    total,
    showSizeChanger: true,
    showQuickJumper: true,
  }}
/>
```

Tag 示例：

```tsx
<Tag status="critical">严重告警</Tag>
```

Tooltip 示例：

```tsx
<Tooltip title="CPU 使用率为最近 5 分钟平均值">
  <InfoIcon />
</Tooltip>
```

Tree 示例：

```tsx
<Tree
  treeData={resourceTree}
  showSearch
  selectable
/>
```

Badge 示例：

```tsx
<Badge count={alarmCount} overflowCount={99}>
  <BellIcon />
</Badge>
```

## 13. 参考来源

A 文档中的外部参考资料统一收敛到文末，不逐组件重复展示：

- OceanBase Design
- Ant Design
- Arco Design

## 14. 总结

数据展示组件应帮助用户快速理解对象、状态、层级和操作结果。整合后的规范以 B 的中文结构为主，补充 A 中的类型说明、扩展能力和参考来源，并统一为公司内部产品可落地的表达。

落地时应遵循：

- 使用 B 的中文结构和连续编号。
- 不使用 A 的 `A1-A7` 编号。
- 统一组件来源为公司内部组件库表达。
- 保留 `critical` 严重告警状态。
- 表格行操作最多展示 3 个，超出折叠。
- Tooltip 只承载短文本，复杂信息使用 Popover 或 Modal。
- 外部参考资料统一放到文末。

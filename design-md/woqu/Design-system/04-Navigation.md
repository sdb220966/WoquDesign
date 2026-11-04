# 04 导航组件规范

> 适用范围：公司内部数据库类产品、管理后台、运维平台、控制台与多模块业务系统。  
> 整合原则：以 B 文档的中文结构和内部产品表达为主，补充 A 文档中的完整场景、实现细节和产品示例；统一 Token、色值和组件来源表达。

## 1. 文档目的

导航组件用于帮助用户理解当前位置、切换功能模块、完成页面下钻和流程推进。公司内部产品通常信息密度高、功能层级深，导航设计应优先保证清晰、稳定和高效。

本规范覆盖：

- Menu 导航
- Breadcrumb 面包屑
- Pagination 分页
- Dropdown 下拉菜单
- Steps 步骤条
- 导航组件 Token
- 内部产品使用建议
- 开发实现说明

设计与开发沟通时，应优先使用本规范中的尺寸、状态、Token 和组件行为。具体代码实现可基于公司内部组件库封装，不建议在规范正文中直接绑定底层库实现。

## 2. 通用原则

### 2.1 清晰定位

导航必须帮助用户明确回答三个问题：

- 我现在在哪里？
- 我可以去哪里？
- 我如何回到上一级或上一步？

### 2.2 三步可达

常用功能应尽量在 3 步内到达。若路径超过 3 步，应考虑：

- 调整信息架构。
- 增加快捷入口。
- 使用搜索或筛选。
- 使用面包屑、返回按钮或最近访问。

### 2.3 层级克制

内部产品导航层级建议控制在 3 层以内。超过 3 层时，应优先通过页面分组、Tabs、分步流程或搜索来降低导航复杂度。

### 2.4 一致性

同一产品内应统一：

- 导航展开和收起方式。
- 菜单选中态。
- 面包屑展示规则。
- 分页展示方式。
- 下拉菜单触发方式。
- Steps 是否允许点击跳转。

### 2.5 栅格系统

导航组件尺寸和间距遵循 8px 基础栅格。特殊紧凑场景可使用 4px 作为辅助单位，但不应破坏整体节奏。

## 3. Menu 导航规范

### 3.1 设计目标

Menu 用于承载产品主导航、模块导航和功能入口。它应让用户快速理解系统结构，并在不同模块之间稳定切换。

目标：

- 清晰展示产品信息架构。
- 支持多模块、多层级导航。
- 支持顶部导航、侧边导航和下钻导航。
- 保证选中态、展开态和收起态可识别。

### 3.2 导航组成

| 元素 | 说明 |
|---|---|
| 产品品牌 | Logo、产品名称或产品切换入口 |
| 一级菜单 | 产品核心模块，通常配合图标展示 |
| 二级菜单 | 当前模块下的功能项 |
| 分组分隔 | 用于分隔不同功能组，每组不宜超过 7 项 |
| 文本标签 | 简洁明确，避免长句和重复词 |
| 图标 | 一级导航建议使用，二级导航默认不使用 |
| 状态反馈 | 默认、Hover、Selected、Disabled、展开 / 收起 |

### 3.3 导航类型

| 类型 | 说明 | 使用场景 |
|---|---|---|
| 顶部导航 | 横向展示一级模块 | 产品模块较少、全局切换频繁 |
| 侧边导航 | 纵向展示模块和功能树 | 管理后台、运维平台、数据库控制台 |
| 子站下钻导航 | 进入子站后使用侧边图标导航，Hover 展开完整菜单 | 产品内存在独立子模块或子系统 |
| 页面下钻导航 | 页面标题前提供返回按钮，并配合面包屑 | 详情页、编辑页、创建页、流程页 |

### 3.4 尺寸规范

菜单项高度：

| 菜单类型 | 高度 | 说明 |
|---|---:|---|
| 顶部导航一级菜单 | 48px | 大多数系统中的一级顶部导航 |
| 侧边导航菜单项 | 40px | Sidebar 中的垂直菜单项 |

侧边导航宽度：

| 状态 | 宽度 | 说明 |
|---|---:|---|
| 展开 | 208px | 侧边导航完整展开 |
| 收起 | 52px | 仅展示一级图标 |

扩展规则：

- 顶部导航高度可按 `48 + 8n` 扩展。
- 侧边导航宽度可按 `200 + 8n` 扩展。
- 常规后台产品默认使用 208px 展开宽度。
- 收起状态下应通过 Tooltip 展示完整菜单名称。

### 3.5 导航场景

#### 3.5.1 全局组合导航

适用于大型产品或平台型产品。

使用方式：

- 顶部导航承载产品级模块。
- 侧边导航承载当前模块下的功能树。
- 当前模块和当前页面必须有明确选中态。

#### 3.5.2 子站下钻导航

适用于进入某个子产品、子模块或资源详情后的独立导航。

使用方式：

- 侧边导航默认可收起为图标模式。
- Hover 时自动展开完整菜单。
- 收起状态下必须提供 Tooltip。
- 当前子站名称或关键资源名称应在页面标题区域明确展示。

#### 3.5.3 页面下钻导航

适用于详情页、编辑页、创建页和流程页。

使用方式：

- 页面标题前提供返回按钮。
- 页面标题下方或上方展示面包屑。
- 返回按钮用于回到上一级页面。
- 面包屑用于说明当前位置，不替代主导航。

### 3.6 侧边导航视觉规范

所有数值基于 8px 栅格系统，适用于 `inline` 侧边导航。默认使用浅色主题；深色主题在需要时单独定义。

| 视觉维度 | 一级菜单项 | 二级菜单项 |
|---|---|---|
| 容器背景 | N1 `#f5f8fc` | 同左 |
| 高度 | 40px | 40px |
| 垂直内边距 | 0，由 line-height 控制 | 0 |
| Line-height | 40px，垂直居中 | 40px，垂直居中 |
| 左内边距 | 24px，图标左边缘对齐 | 44px，缩进 20px |
| 图标尺寸 | 18px x 18px | 无图标 |
| 图标右间距 | 12px | - |
| 字号 | 14px | 14px |
| 字重 | 400 | 400 |
| 默认文字色 | N10 `#131d30` | N10 `#131d30` |
| Hover 背景 | `rgba(0,0,0,0.04)` | 同左 |
| Hover 圆角 | 8px | 8px |
| 选中文字色 | `color.primary`，默认 `#005aff` | 同左 |
| 选中背景 | 浅色渐变背景 + 半透明边框 | 同左 |
| 选中圆角 | `8px 0 0 8px`，仅左侧 | 同左 |
| 菜单项外边距 | left: 16px，right: 0 | 同左 |
| 分组间距 | 组间使用 1px 分割线 `#e7e9ed` | - |

选中背景建议：

```css
linear-gradient(to right, #e5eeff, #f4f8ff),
linear-gradient(90deg, #b3ccff, #f3f6fc)
```

实现时配合：

- `background-clip: padding-box, border-box`
- `background-origin: padding-box, border-box`
- `border: 0.5px solid transparent`

深色主题中不建议使用浅色渐变选中态，建议使用纯色 `#1668dc` 或对应深色主题 Token。

### 3.7 Header 顶部导航图标规范

Header 操作图标用于全局工具入口，例如搜索、通知、帮助、设置、用户信息。

| 元素 | 尺寸 | 说明 |
|---|---:|---|
| 操作图标按钮 | 32px x 32px | Header 工具图标的可点击容器 |
| 操作图标 | 14px x 14px | 按钮内部图标尺寸 |
| 用户头像 | 28px x 28px | 用户头像圆形容器 |
| 按钮圆角 | 6px | 对应 `radius.md` |

色彩状态：

| 状态 | 图标颜色 | 背景 |
|---|---|---|
| Default | N7 `#6b778e` | Transparent |
| Hover | N10 `#131d30` | N2 `#f0f3f7` |
| Active | `color.primary` | N2 `#f0f3f7` |
| Disabled | `color.icon.disabled` | Transparent |

### 3.8 Menu 组件 API

| 属性 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `mode` | 菜单类型 | `vertical` / `horizontal` / `inline` | `vertical` |
| `theme` | 主题 | `light` / `dark` | `light` |
| `selectedKeys` | 当前选中 key | `string[]` | - |
| `openKeys` | 展开的 SubMenu key | `string[]` | - |
| `inlineCollapsed` | 是否收起 | `boolean` | - |
| `items` | 菜单内容 | `ItemType[]` | - |
| `onClick` | 点击回调 | `function` | - |

### 3.9 Menu 使用原则

- 全局导航承载产品一级模块。
- 侧边导航承载当前模块下的功能树。
- 页面下钻导航用于详情页、编辑页、创建页和流程页。
- 导航层级原则上不超过 3 层。
- 一级菜单建议配图标，二级菜单默认不配图标。
- 每组菜单项不宜超过 7 项。
- 菜单文案应互斥，不使用相近含义重复命名。

## 4. Breadcrumb 面包屑规范

### 4.1 设计目标

Breadcrumb 用于说明当前页面在系统层级中的位置，并帮助用户向上返回。它是辅助定位组件，不替代主导航。

### 4.2 适用场景

适合使用：

- 页面层级超过 2 级。
- 详情页、编辑页、创建页需要展示来源路径。
- 用户需要返回上级列表或上级模块。
- 多模块产品中页面路径容易混淆。

不建议使用：

- 一级页面或首页。
- 层级极浅且主导航已经能清晰表达位置。
- 弹窗内的临时流程。

### 4.3 尺寸规范

| 项目 | 值 | 说明 |
|---|---:|---|
| 标准字号 | 14px | 默认尺寸 |
| 紧凑字号 | 12px | 空间有限时 |
| 分隔符左右间距 | 8px | 对应 `spacing.xs` |
| 图标尺寸 | 14px | 面包屑项包含图标时 |
| 文本行高 | 18px | 保持可读性 |
| 组件总高度 | 24px - 32px | 紧凑 / 标准状态 |

### 4.4 视觉规范

| 元素 | 字号 | 字重 | 颜色 | 交互 |
|---|---:|---:|---|---|
| 父级页面 | 14px / 12px | 400 | 链接色 | 可点击，Hover 时可显示下划线 |
| 当前页面 | 14px / 12px | 500 | 次级文字色 | 不可点击 |
| 分隔符 | 14px / 12px | - | 次级文字色 | 不可点击 |

### 4.5 层级和内容

- 展示层级建议控制在 3 级以内。
- 最多展示 5 级。
- 层级过深时，中间层级使用省略号折叠，并通过下拉菜单展示。
- 当前页面必须作为最后一级展示。
- 当前页面不可点击。
- 文案保持简短，长文本截断并通过 Tooltip 展示完整内容。

### 4.6 布局规范

- 位置：页面或模块左上角，位于顶部导航和页面标题之间。
- 与页面标题的间距建议为 8px - 16px。
- 与周边内容保持 8px 栅格关系。
- 在详情页中，返回按钮和面包屑可以同时出现，但职责应区分清楚。

### 4.7 Breadcrumb 组件 API

| 参数 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `items` | 路由栈信息 | `ItemType[]` | - |
| `separator` | 分隔符 | `ReactNode` | `/` |
| `itemRender` | 自定义渲染函数 | `function` | - |
| `params` | 路由参数 | `object` | - |

ItemType 建议字段：

| 字段 | 说明 |
|---|---|
| `title` | 页面名称 |
| `href` | 页面链接 |
| `menu` | 折叠层级下拉菜单 |
| `onClick` | 自定义点击行为 |

### 4.8 Breadcrumb 使用原则

- 只用于多级结构。
- 不替代主导航。
- 同一产品内分隔符和层级规则保持一致。
- 首页是否展示应在产品内统一。
- 详情页、编辑页、创建页应能明确回到上级。

## 5. Pagination 分页规范

### 5.1 设计目标

Pagination 用于将长列表拆分为多个页面，一次只加载一页。它帮助用户理解数据总量、当前位置和可浏览范围。

内部产品中，分页常用于：

- 数据库实例列表。
- 集群列表。
- 租户列表。
- 任务列表。
- 审计日志。
- 告警和事件列表。

### 5.2 尺寸规范

| 尺寸 | 整体高度 | 使用场景 |
|---|---:|---|
| Default | 32px | 大多数后台系统默认尺寸 |
| Large | 40px | 分页需要突出展示的场景，例如触屏或大屏 |
| Small | 24px | 空间有限的紧凑布局，例如卡片内、Modal 底部 |

按钮尺寸：

| 按钮类型 | 尺寸 | 说明 |
|---|---:|---|
| 页码按钮（默认） | 32px x 32px | 默认尺寸 |
| 页码按钮（大） | 40px x 40px | 大尺寸 |
| 页码按钮（小） | 24px x 24px | 小尺寸 |
| 上一页 / 下一页按钮 | 与页码按钮一致 | 与页码按钮同尺寸 |

> **不使用「首页 / 末页」快速跳转按钮。** 内部产品的列表分页只保留「上一页 / 下一页 + 页码 + 跳页输入框」。首页 / 末页按钮会增加视觉噪音，且功能与跳页输入框重复。如需直达首尾页，用户可通过页码或跳页输入完成。

间距规范：

分页所有内部控件处于同一个 flex 容器中，统一使用 `gap: 8px`，不再为不同控件对设置不同的 16px 间距。

| 间距类型 | 值 | Token | 说明 |
|---|---:|---|---|
| 控件之间（统一） | 8px | `spacing.xs` | total / prev / 页码 / next / page-size / jumper 之间一律 8px |
| 分页与周边内容之间 | 16px | `spacing.md` | 分页区域的上下 / 左右外间距（padding） |

图标规范：

| 图标类型 | 尺寸 | IconPark ID | 默认色 | 说明 |
|---|---:|---:|---|---|
| 上一页图标 | 12px x 12px | `1273586` | `--color-neutral-7` | 翻到上一页 |
| 下一页图标 | 12px x 12px | `1273587` | `--color-neutral-7` | 翻到下一页 |
| 更多页码图标 | 12px x 12px | - | `--color-neutral-6` | 折叠页码 |

> 不使用「首页 / 末页」图标。翻页图标默认使用 N7 次级色，hover / active 时随按钮文字色变为主色。图标 ID 与项目 IconPark 接入绑定，资源脚本细节见《03 通用组件：项目实现说明》。

### 5.3 分页样式类型

| 样式类型 | 说明 | 使用场景 |
|---|---|---|
| Default | 完整展示页码、上一页 / 下一页、总数等 | 大多数后台数据表格 |
| Simple | 仅上一页 / 下一页，不展示完整页码 | 页数较少、卡片或浮层 |
| Mini | 紧凑布局，尺寸更小 | 卡片、浮层或空间有限区域 |

当总页数超过 5 页时，中间页码可折叠为 `...`。大数据量场景建议同时提供每页条数选择和快速跳转。

### 5.4 数据量使用建议

| 数据量 / 页数 | 推荐方式 |
|---|---|
| 少于 20 条 | 可不展示分页 |
| 20 条以上 | 使用默认分页（total + prev/next + 页码 + page-size） |
| 总页数 ≤ 30 | 不展示跳页输入框 |
| 总页数 > 30 | 展示跳页输入框（page-jumper） |
| 实时数据 / 日志数据 | 优先结合筛选和时间范围，不依赖单纯翻页 |

> 跳页输入框的显隐以**总页数**为依据（阈值 30 页），不以数据条数为依据。页数少时跳页意义不大，且会让分页栏变宽。

### 5.5 Pagination 组件 API

| 参数 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `total` | 数据总条数 | `number` | 0 |
| `current` | 当前页码 | `number` | 1 |
| `defaultCurrent` | 默认当前页码 | `number` | 1 |
| `pageSize` | 每页条数 | `number` | 10 |
| `defaultPageSize` | 默认每页条数 | `number` | 10 |
| `pageSizeOptions` | 可选每页条数 | `string[]` | `['10', '20', '50', '100']` |
| `showSizeChanger` | 是否显示每页条数选择器 | `boolean` | `false` |
| `showQuickJumper` | 是否显示快速跳转 | `boolean` / `object` | `false` |
| `showTotal` | 展示总数和当前范围 | `function` | - |
| `size` | 组件尺寸 | `default` / `small` | `default` |
| `simple` | 是否使用简洁模式 | `boolean` | `false` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `hideOnSinglePage` | 只有一页时是否隐藏分页 | `boolean` | `false` |
| `onChange` | 页码变化回调 | `function` | - |
| `onShowSizeChange` | pageSize 变化回调 | `function` | - |
| `itemRender` | 自定义页码按钮结构 | `function` | - |

### 5.6 Pagination 使用原则

- 用户应能明确知道当前页、总数和当前浏览范围。
- 大数据量表格建议展示 `showTotal`。
- 总页数较多时建议展示 `showQuickJumper`。
- 数据查询条件变化后，分页应回到第一页。
- 分页位置通常放在表格底部右侧或底部两端布局。
- **不使用「首页 / 末页」按钮**，只保留上一页 / 下一页 + 页码 + 跳页输入框。

### 5.7 每页条数选择器（page-size）

`showSizeChanger` 触发的「每页条数」选择器，**必须复用 Select 组件的下拉样式**，不使用浏览器原生 `<select>`。

与原生 select 的差异：

| 维度 | 原生 `<select>` | 复用 Select 组件 |
|---|---|---|
| 下拉面板 | 浏览器默认样式，各平台不一致 | 白色卡片、圆角、阴影、统一 option hover / 选中态 |
| 箭头图标 | 浏览器默认 | IconPark 箭头（与筛选下拉一致，ID `1273585`） |
| 主题适配 | 受系统主题影响 | 跟随设计 Token |
| 可访问性 | 依赖浏览器 | 可统一控制 |

结构规则：

- **使用 custom-select 组件结构**：trigger + dropdown + option，与 [05-Data Input Components.md § 5.1 Select](./05-Data%20Input%20Components.md#51-select-选择器) 一致。
- **单选行为**：点击 option 立即应用并关闭下拉（不同于 [§ 5.6 多选筛选下拉](./05-Data%20Input%20Components.md#56-多选筛选下拉-multi-select-filter-dropdown) 的「先选后提交」）。
- **默认宽度 110px**：容纳「100 条 / 页」最宽选项 + 箭头 + 内边距，不浪费横向空间。

向上展开（dropup）规则：

- **分页位于页面 / 卡片底部时，page-size 下拉必须向上展开**，避免向下溢出被裁切或顶到屏幕边缘。
- 通过 `.custom-select.dropup` 变体实现：`bottom: calc(100% + 4px); top: auto;`。
- 判断原则：若 trigger 距离视口底部不足一个下拉高度（约 200px），使用 dropup；否则默认向下。

默认选项：

| 档位 | 值 |
|---|---:|
| 默认每页条数 | 10 |
| 可选档位 | 10 / 20 / 50 / 100 |

选项文案统一为「N 条 / 页」，例如 `10 条 / 页`、`100 条 / 页`。

DOM 结构参考：

```html
<div class="custom-select page-size dropup" data-value="10">
  <button type="button" class="select-trigger">
    <span class="select-text">10 条 / 页</span>
    <span class="select-arrow ip-icon" data-ip="1273585" data-ip-size="12"></span>
  </button>
  <div class="select-dropdown">
    <div class="select-option selected" data-value="10">10 条 / 页</div>
    <div class="select-option" data-value="20">20 条 / 页</div>
    <div class="select-option" data-value="50">50 条 / 页</div>
    <div class="select-option" data-value="100">100 条 / 页</div>
  </div>
</div>
```

### 5.8 布局顺序与对齐

分页栏内所有控件处于同一个 flex 容器（`.pagination`），顺序固定，不可调换：

```
pagination-total → page-prev → page-numbers → page-next → page-size → page-jumper
```

| 位置 | 元素 | 说明 |
|---|---|---|
| 1 | `pagination-total` | 共 N 条，作为整组的最左侧锚点 |
| 2 | `page-prev` | 上一页按钮，距 total 8px |
| 3 | `page-numbers` | 页码按钮组（含折叠省略号） |
| 4 | `page-next` | 下一页按钮 |
| 5 | `page-size` | 每页条数选择器（custom-select） |
| 6 | `page-jumper` | 跳页输入框，**仅总页数 > 30 时出现**；不出现时 page-size 成为最右侧元素 |

对齐规则：

- **整组分页右对齐**：`.pagination-bar` 使用 `justify-content: flex-end`，整组控件贴分页栏右侧。page-size（或 page-jumper）落在最右侧。
- **total 内联在组内**：`pagination-total` 不再独立左对齐，而是作为 `.pagination` 的第一个子节点，紧跟 page-prev。这样 total 与翻页控件形成一个紧凑整体。
- **统一 8px 间距**：组内所有相邻控件 8px，由 flex `gap: 8px` 控制，不单独写 margin。

跳页输入框显隐规则：

- **默认隐藏**（`display: none`），避免页数少时分页栏过宽。
- **总页数 > 30 时显示**：由 JS 在 `renderPagination` 中根据 `totalPages` 切换 `.page-jumper.show` 类。
- 阈值是**页数**而非数据条数（见 § 5.4）。

文字与数字样式：

| 元素 | 字号 / 字重 / 颜色 | 说明 |
|---|---|---|
| `pagination-total` 文字「共 / 条」 | 14px / 400 / `--color-neutral-8` | 次级文字色 |
| `pagination-total` 数字 | 14px / 400 / `--color-neutral-10` | **不加粗**，用主文字色区分 |
| 页码按钮数字 | 14px / 400 / `--color-neutral-10` | `line-height: 1` 保证垂直居中 |
| `page-jumper` 文字「跳至 / 页」 | 14px / 400 / `--color-neutral-8` | 次级文字色 |

> 页码按钮必须用 `inline-flex + align-items: center + line-height: 1` 三件套保证数字垂直居中。仅用 flex 居中而不设 `line-height: 1` 时，继承的行高会让数字略偏。

DOM 结构参考（完整分页栏）：

```html
<div class="pagination-bar">
  <div class="pagination">
    <div class="pagination-total">共 <span class="count">88</span> 条</div>
    <button class="page-btn icon-only" id="page-prev">…</button>
    <div id="page-numbers">…</div>
    <button class="page-btn icon-only" id="page-next">…</button>
    <div class="custom-select page-size dropup">…</div>
    <div class="page-jumper">跳至 <input /> 页</div>
  </div>
</div>
```

## 6. Dropdown 下拉菜单规范

### 6.1 设计目标

Dropdown 用于收纳候选命令或操作选项。它适合在空间有限时收纳次级操作，让用户点击或 Hover 后选择命令。

### 6.2 适用场景

适合使用：

- 操作命令较多，需要收纳。
- 工具栏中存在次级操作。
- 表格行操作超过 3 个。
- 用户需要从一组命令中选择。

不建议使用：

- 只有一个操作。
- 需要长时间阅读说明的复杂操作。
- 需要填写表单的复杂配置。

### 6.3 尺寸规范

| 项目 | 值 | 说明 |
|---|---:|---|
| 标准菜单宽度 | 160px | 文案简短时 |
| 宽菜单宽度 | 200px - 240px | 文案较长或带图标时 |
| 菜单项高度 | 32px | 默认，紧凑 28px / 宽松 40px |
| 下拉最大高度 | 256px | 超出后滚动，约 5 - 6 项 |
| 菜单项水平内边距 | 12px | 对应 `padding.sm` |
| 菜单项间距 | 4px | 对应 `spacing.xxs` |
| 图标与文字间距 | 8px | 对应 `spacing.xs` |
| 下拉内部内边距 | 4px | 对应 `spacing.xxs` |
| 触发按钮尺寸 | 32px | 与 Button 默认尺寸对齐 |

文字和图标：

| 元素 | 字号 / 尺寸 | 字重 |
|---|---:|---:|
| 菜单项文字 | 14px | 400 |
| 分组标题 | 12px | 500 |
| 菜单项图标 | 16px x 16px | - |
| 触发按钮图标 | 12px x 12px | - |

### 6.4 触发方式与位置

| 触发方式 | 默认 | 说明 |
|---|---|---|
| `hover` | 是 | 鼠标移入后展开，适合导航和轻量工具 |
| `click` | - | 点击后展开，适合关键操作和表格行操作 |

位置建议：

- 默认使用 `bottomLeft`。
- 表格右侧操作建议使用 `bottomRight`，避免浮层超出屏幕。
- 靠近页面底部时应自动向上展开。
- 同一产品内触发方式和位置应保持一致。

### 6.5 Dropdown 组件 API

| 参数 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `trigger` | 触发方式 | `Array` | `['hover']` |
| `placement` | 下拉位置 | `string` | `bottomLeft` |
| `menu` | 菜单配置，推荐使用 | `MenuProps` | - |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `size` | Dropdown.Button 按钮尺寸 | `large` / `middle` / `small` | `middle` |

常用 Menu item 字段：

| 字段 | 说明 |
|---|---|
| `key` | 菜单项唯一标识 |
| `label` | 菜单项文案 |
| `icon` | 菜单项图标 |
| `disabled` | 是否禁用 |
| `danger` | 是否危险操作 |
| `children` | 子菜单 |
| `type: 'divider'` | 分割线 |

### 6.6 Dropdown 使用原则

- 菜单项建议不超过 7 项。
- 超过 7 项时应考虑分组、搜索或改用弹窗。
- 危险操作使用 `danger`，并放在末尾。
- 多级菜单谨慎使用，最多 2 层。
- 关键操作建议使用 `click` 触发。
- 普通工具入口可以使用 `hover` 触发。

## 7. Steps 步骤条规范

### 7.1 设计目标

Steps 用于表示流程进度和当前完成状态，引导用户按步骤完成任务。它适合有明确顺序、需要分阶段完成的流程。

### 7.2 适用场景

适合使用：

- 创建数据库集群。
- 部署实例。
- 数据迁移。
- 备份恢复。
- 参数配置向导。
- 多步骤审批或任务执行。

不建议使用：

- 单页即可完成的简单表单。
- 步骤之间没有固定顺序。
- 步骤数量过多且差异很大。

### 7.3 尺寸规范

| 尺寸类型 | 默认模式 | 小尺寸模式 | 说明 |
|---|---:|---:|---|
| 圆形容器尺寸 | 32px x 32px | 24px x 24px | 节点图标容器尺寸 |
| 自定义图标容器尺寸 | 32px x 32px | 24px x 24px | 对应 `steps.icon.size` |
| 图标字号 | 14px | 12px | 节点内数字 / 图标字号 |
| 自定义图标字号 | 24px | 20px | 对应 `steps.customIcon.fontSize` |
| 点状节点尺寸 | 8px x 8px | 8px x 8px | 对应 `steps.dot.size` |
| 当前点状节点尺寸 | 10px x 10px | 10px x 10px | 对应 `steps.dot.currentSize` |

文字规范：

| 文本类型 | 字号 | 行高 | 字重 | 使用场景 |
|---|---:|---:|---:|---|
| 步骤标题（默认） | 14px | 22px | 500 | 默认模式标题 |
| 步骤标题（小尺寸） | 14px | 22px | 500 | 小尺寸模式标题 |
| 步骤描述（默认） | 12px | 20px | 400 | 默认模式描述 |
| 步骤描述（小尺寸） | 12px | 20px | 400 | 小尺寸模式描述 |

间距规范：

| 间距类型 | 值 | Token | 说明 |
|---|---:|---|---|
| 节点与标题之间 | 8px | `spacing.xs` | 图标 / 数字与标题之间 |
| 标题与描述之间 | 4px | `spacing.xxs` | 标题和描述之间 |
| 横向节点之间 | 32px | `spacing.xl` | 相邻节点中心距 |
| 连接线长度 | 自适应 | - | 随容器宽度自动拉伸 |
| 纵向步骤节点间距 | 24px | `spacing.lg` | 纵向模式相邻节点之间 |
| Steps 整体外边距 | 16px | `spacing.md` | Steps 与周边内容之间 |

### 7.4 视觉状态

| 状态 | 图标样式 | 文字颜色 | 说明 |
|---|---|---|---|
| Wait | 灰色圆形，展示步骤数字 | 次级文字色 | 尚未到达的步骤 |
| Process | 品牌色圆形，展示步骤数字 | 主文字色 | 当前步骤 |
| Finish | 品牌色圆形，展示对勾图标 | 链接色 | 已完成步骤 |
| Error | 错误色圆形，展示感叹号或错误图标 | 错误色 | 出错步骤 |

### 7.5 步骤类型

| 类型 | 说明 | 使用场景 |
|---|---|---|
| `default` | 标准步骤 | 大多数多步骤流程 |
| `dot` | 点状步骤 | 步骤较多、空间紧凑 |
| `arrow` | 箭头步骤 | 需要视觉连续性时，仅横向 |
| `navigation` | 导航步骤 | 可点击的导航型步骤 |

### 7.6 Steps 组件 API

| 参数 | 说明 | 类型 | 默认 |
|---|---|---|---|
| `current` | 当前步骤，0-based index | `number` | `0` |
| `direction` | 展示方向 | `vertical` / `horizontal` | `horizontal` |
| `size` | Steps 尺寸 | `default` / `small` | `default` |
| `status` | 当前步骤状态 | `wait` / `process` / `finish` / `error` | `process` |
| `type` | 节点样式类型 | `default` / `dot` / `arrow` / `navigation` | `default` |
| `labelPlacement` | 标签说明位置 | `horizontal` / `vertical` | `horizontal` |
| `lineless` | 无连接线模式 | `boolean` | - |
| `items` | 步骤内容配置 | `StepItem[]` | `[]` |
| `onChange` | 点击步骤回调 | `(current: number) => void` | - |

StepItem 字段：

| 参数 | 说明 | 类型 |
|---|---|---|
| `title` | 步骤标题 | `ReactNode` |
| `description` | 步骤描述 | `ReactNode` |
| `status` | 节点状态，覆盖 Steps 状态 | `wait` / `process` / `finish` / `error` |
| `icon` | 自定义图标 | `ReactNode` |
| `disabled` | 禁用点击 | `boolean` |

### 7.7 Steps 使用原则

- 步骤数量建议保持在 3 到 7 个之间。
- 当前步骤必须清晰突出。
- 已完成步骤可根据业务需要允许点击返回查看。
- 未完成步骤是否可点击，应根据业务权限和流程约束决定。
- 错误步骤应明确展示错误状态和处理入口。
- 小屏、抽屉或窄布局中建议使用纵向 Steps。

### 7.8 Woqu 实现规则（cluster-list 原型）

以下为 `design-md/woqu/prototypes/odm/ob-cluster/cluster-list/create-cluster.html` 创建集群向导中步骤条的实际实现规则，后续沿用。

#### 7.8.1 步骤条布局

- 步骤条独立于表单卡片，置于 `page-header` 下方（`padding: 8px 24px 16px`）。
- 横向排列：`.step-item`（圆圈 + 标题）与 `.step-connector`（连接线）交替，flex 布局。
- 步骤标题字号 16px / line-height 24px（遵循 [[feedback_typography_line_height]]）。
- 圆圈（`.step-num`）尺寸 32×32px，内部数字/图标 14px。

#### 7.8.2 步骤状态视觉

| 状态 | 圆圈样式 | 圆圈内容 | 文字颜色 | 连接线颜色 |
|---|---|---|---|---|
| **Wait**（未到达） | 背景 `--color-neutral-3`，文字 `--color-neutral-6` | 步骤数字 | `--color-neutral-6` | `--color-neutral-4` |
| **Process**（当前） | 背景 `--color-primary-5`，文字 `#fff` | 步骤数字 | `--color-primary-5` | `--color-neutral-4`（前方连接线已是 primary-5） |
| **Finish**（已完成） | 背景 `--color-primary-1` | **勾选图标**（IconPark ID `1290294`，14×14px，颜色 `--color-primary-5`） | `--color-primary-5` | `--color-primary-5` |

关键规则：
- **已完成步骤的圆圈**不显示数字，改为 IconPark 勾选图标（ID `1290294`），由 JS 在 `gotoStep` 时动态替换。
- **已完成步骤后面的连接线**（即当前步骤之前的连接线）变为 `--color-primary-5`，表示进度已到达。
- 未到达步骤之间的连接线保持 `--color-neutral-4`。

#### 7.8.3 交互规则

- 步骤标题可点击跳转（`.step-item` 绑定 click → `gotoStep(index)`）。
- 第一步的「上一步」按钮显示为「取 消」（点击返回列表）；其他步骤显示「上一步」。
- 最后一步的「下一步」按钮显示为「保存集群」；其他步骤显示「下一步」。
- 切换步骤时 JS 同步更新：圆圈内容（数字 ↔ 勾选图标）、连接线颜色、按钮文字。

#### 7.8.4 底部操作栏（footer-bar）

组件规格（定位 / 尺寸 / 表面 / 层级 / 按钮与对齐 / 横滚同步 / 内容让位）**已升入 03-General §2.9「底部操作栏 FooterBar」**（2026-11-03，跨 Wizard / Confirm 复用后的组件层归位）。导航场景要点：

- 仅在创建向导视图显示（列表页隐藏）。
- z-index（99 档）与横滚同步交互行为另见 09 §3.3 / §4。

## 8. 导航组件 Token 参考

### 8.1 Menu Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `navigation.header.height` | 48px | 顶部导航高度 |
| `navigation.sidebar.width.expanded` | 208px | 侧边导航展开宽度 |
| `navigation.sidebar.width.collapsed` | 52px | 侧边导航收起宽度 |
| `navigation.menu.item.height` | 40px | 菜单项高度 |
| `navigation.menu.item.padding.left` | 24px | 一级菜单左内边距 |
| `navigation.menu.item.icon.size` | 18px | 一级菜单图标尺寸 |
| `navigation.menu.item.icon.marginRight` | 12px | 图标与文字间距 |
| `navigation.menu.item.selected.color` | `color.primary` | 选中文字色 |
| `navigation.menu.item.selected.radius` | `8px 0 0 8px` | 选中圆角 |

### 8.2 Breadcrumb Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `breadcrumb.font.size` | 14px | 标准字号 |
| `breadcrumb.font.size.compact` | 12px | 紧凑字号 |
| `breadcrumb.line.height` | 18px | 文本行高 |
| `breadcrumb.separator.margin` | 8px | 分隔符左右间距 |
| `breadcrumb.height` | 24px - 32px | 组件高度 |

### 8.3 Pagination Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `pagination.item.size.default` | 32px | 默认页码按钮 |
| `pagination.item.size.large` | 40px | 大号页码按钮 |
| `pagination.item.size.small` | 24px | 小号页码按钮 |
| `pagination.item.gap` | 8px | 控件统一间距（所有相邻控件） |
| `pagination.group.gap` | 8px | 同 item.gap,组内统一 8px |
| `pagination.icon.size` | 12px | 翻页图标尺寸 |
| `pagination.icon.color` | `--color-neutral-7` | 翻页图标默认色 |
| `pagination.align` | `flex-end` | 整组分页右对齐 |
| `pagination.pageSize.width` | 110px | 每页条数选择器宽度 |
| `pagination.pageSize.dropup` | true | 位于底部时下拉向上展开 |
| `pagination.jumper.threshold` | 30 | 跳页输入框出现的总页数阈值 |
| `pagination.total.number.weight` | 400 | total 数字不加粗 |

### 8.4 Dropdown Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `dropdown.width.default` | 160px | 标准菜单宽度 |
| `dropdown.width.wide` | 200px - 240px | 宽菜单宽度 |
| `dropdown.item.height` | 32px | 默认菜单项高度 |
| `dropdown.item.height.compact` | 28px | 紧凑菜单项高度 |
| `dropdown.item.height.loose` | 40px | 宽松菜单项高度 |
| `dropdown.maxHeight` | 256px | 最大高度 |
| `dropdown.item.paddingInline` | 12px | 菜单项水平内边距 |
| `dropdown.icon.gap` | 8px | 图标与文字间距 |

### 8.5 Steps Token

| Token | 默认值 | 说明 |
|---|---:|---|
| `steps.node.size.default` | 32px | 默认节点尺寸 |
| `steps.node.size.small` | 24px | 小尺寸节点 |
| `steps.icon.fontSize.default` | 14px | 默认节点字号 |
| `steps.icon.fontSize.small` | 12px | 小尺寸节点字号 |
| `steps.dot.size` | 8px | 点状节点 |
| `steps.dot.currentSize` | 10px | 当前点状节点 |
| `steps.title.fontSize` | 14px | 标题字号 |
| `steps.description.fontSize` | 12px | 描述字号 |
| `steps.node.title.gap` | 8px | 节点与标题间距 |

## 9. 公司内部产品使用建议

### 9.1 数据库管理后台

- 左侧导航作为主要功能入口。
- 顶部 Header 放置全局搜索、通知、帮助、用户信息。
- 集群、租户、主机、备份、告警等一级模块建议配图标。
- 详情页使用返回按钮 + 面包屑。
- 表格底部使用 Default Pagination，数据量大时展示总数、每页条数和快速跳转。

### 9.2 云平台或多产品平台

- 顶部导航用于产品级切换。
- 侧边导航用于当前产品内功能切换。
- 产品切换不应混入普通业务菜单。
- 跨产品跳转应保留上下文或提供明确返回路径。

### 9.3 运维流程产品

- 创建、部署、迁移、恢复等流程使用 Steps。
- 步骤标题应使用动作或阶段名称，例如“基础配置”“节点配置”“确认创建”。
- 当前步骤下方展示主要操作区。
- 错误状态应给出明确修复入口。

## 10. 开发实现说明

### 10.1 组件来源表达

规范正文不直接绑定底层组件库。开发实现可基于公司内部组件库封装，例如：

```tsx
import { Menu, Breadcrumb, Pagination, Dropdown, Steps } from '@woqu/design';
```

如果项目当前仍直接使用底层组件库，应在项目开发说明中单独标注，不建议写入设计规范正文。

推荐表达：

> Woqu Design 导航组件基于成熟底层组件能力封装，并结合公司内部产品场景定义视觉、交互和使用规范。

不推荐表达：

> 组件继承 antd。

### 10.2 侧边导航选中态实现

浅色主题选中态可使用渐变背景与透明边框实现嵌入感。

```css
.sidebar-menu-item-selected {
  color: var(--color-primary);
  border: 0.5px solid transparent;
  border-radius: 8px 0 0 8px;
  background:
    linear-gradient(to right, #e5eeff, #f4f8ff),
    linear-gradient(90deg, #b3ccff, #f3f6fc);
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
}
```

深色主题不启用该浅色渐变，使用深色主题选中 Token 或纯色 `#1668dc`。

### 10.3 代码示例

Menu 示例：

```tsx
const menuItems = [
  { key: 'overview', icon: <ClusterIcon />, label: '概览' },
  { key: 'tenants', icon: <DatabaseIcon />, label: '租户管理' },
  {
    key: 'settings',
    icon: <SettingIcon />,
    label: '系统设置',
    children: [
      { key: 'users', label: '用户管理' },
      { key: 'roles', label: '角色权限' },
    ],
  },
];

<Menu
  mode="inline"
  selectedKeys={['overview']}
  items={menuItems}
/>;
```

Breadcrumb 示例：

```tsx
const breadcrumbItems = [
  { title: '集群管理', href: '/clusters' },
  { title: '集群详情' },
];

<Breadcrumb items={breadcrumbItems} />;
```

Pagination 示例：

```tsx
<Pagination
  total={clusters.total}
  current={currentPage}
  pageSize={pageSize}
  showTotal={(total, range) => `${range[0]}-${range[1]} / 共 ${total} 条`}
  showSizeChanger
  showQuickJumper
  pageSizeOptions={['10', '20', '50', '100']}
  onChange={handlePageChange}
/>;
```

Dropdown 示例：

```tsx
const menu = {
  items: [
    { key: 'edit', label: '编辑', icon: <EditIcon /> },
    { key: 'copy', label: '复制', icon: <CopyIcon /> },
    { type: 'divider' },
    { key: 'delete', label: '删除', icon: <DeleteIcon />, danger: true },
  ],
};

<Dropdown menu={menu} trigger={['click']} placement="bottomRight">
  <Button icon={<MoreIcon />} />
</Dropdown>;
```

Steps 示例：

```tsx
const createClusterSteps = [
  { title: '基础配置', description: '设置集群名称和部署模式' },
  { title: '节点配置', description: '配置计算和存储节点' },
  { title: '确认创建', description: '复核并创建集群' },
];

<Steps current={currentStep} items={createClusterSteps} />;
```

## 11. 总结

导航组件是内部产品信息架构的外显形式。Menu 负责模块切换，Breadcrumb 负责层级定位，Pagination 负责长列表浏览，Dropdown 负责命令收纳，Steps 负责流程引导。整合后的规范应以中文、内部产品场景和语义化 Token 为主，同时保留必要的开发实现说明。

最终落地时应遵循：

- 结构以 B 文档为主。
- 示例和实现细节从 A 文档补充。
- 组件来源统一为公司内部组件库表达。
- Token 使用语义化命名。
- 选中色统一为 `color.primary`，默认 `#005aff`。
- 复杂实现放入开发说明，不混入设计原则正文。

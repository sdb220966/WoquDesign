# 设计系统：Woqu Design

## 1. 基础样式

基础样式是 Woqu Design 的视觉底座，覆盖色彩、排版、圆角和阴影等基础规则。它决定了产品界面的识别性、一致性和可维护性。

本章以公司内部产品落地为目标，优先使用语义 token 表达设计决策，减少业务代码中的临时样式和硬编码数值。设计和开发在实现页面、组件和主题时，应优先遵循本章规范。

### 1.1 Token 使用原则

#### Primitive Token 与 Semantic Token

Woqu Design 中的 token 分为两类：

- **Primitive token**：基础值，例如色阶、字号、间距、圆角、阴影参数。它们描述“值本身”。
- **Semantic token**：语义值，例如正文颜色、主按钮颜色、错误背景色、默认边框色。它们描述“这个值在界面中的用途”。

业务实现应优先使用 semantic token。只有在定义主题、扩展 token 或维护设计系统底层能力时，才直接使用 primitive token。

示例：

```md
推荐：semantic.color.primary
推荐：semantic.color.errorBg
推荐：semantic.color.textSecondary

避免：#005aff
避免：#fee8e8
避免：#4e5b74
```

#### 业务使用优先级

业务代码中的使用优先级如下：

1. 优先使用组件库默认 token。
2. 优先使用 `semantic.*` 语义 token。
3. 主题定制或底层扩展时，再使用基础色阶或 primitive token。
4. 不建议在业务页面中直接写 HEX、固定阴影或临时圆角。

### 1.2 色彩系统

#### 色彩系统概览

Woqu Design 的色彩系统由中性色、主色和功能色组成。

- **中性色**：使用 N1-N10 的 10 阶色阶，覆盖背景、边框、文字和填充。
- **主色与功能色**：使用 L1-L6 的 6 阶色阶，其中 Level 5 是默认色 / 基准色。
- **主色**：蓝色，默认值为 Level 5 的 `#005aff`。
- **功能色**：成功、低风险、中风险、高风险、严重风险。

色阶规则：

- 等级数字越大，颜色越深。N10 最深，L6 最深。
- Level 5 是每个色相的默认色 / 基准色。
- 所有颜色值使用 HEX 格式。

#### 中性色

中性色定义背景、边框、文字和填充的灰阶基础。

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| N1 | `#f5f8fc` | `semantic.color.bgBase` | 表格斑马纹背景、未激活 Tab 状态、页面基础背景 |
| N2 | `#f0f3f7` | `semantic.color.comDisabled` | 组件禁用态、Dropdown 菜单 hover、Segmented 控件 |
| N3 | `#e3e7ed` | `semantic.color.borderSecondary` | 次级边框、分割线、箭头和下拉等图标 |
| N4 | `#c7cdd8` | `semantic.color.placeholderText` | 输入框 placeholder、禁用文字、组件边框、进度条背景、Slider 背景、Steps 背景、Skeleton |
| N5 | `#a7b0c0` | 暂无语义 token | 预留灰阶，不建议业务直接使用 |
| N6 | `#8590a4` | `semantic.color.textNotice` | 表单提示文字、Switch 关闭态颜色 |
| N7 | `#6b778e` | `semantic.color.navIcon` | 导航图标颜色、加载骨架图标、插画图标 |
| N8 | `#4e5b74` | `semantic.color.textSecondary` | 次级文字、辅助文字、次级图标 |
| N9 | `#27334b` | 暂无语义 token | 预留深灰阶，不建议业务直接使用 |
| N10 | `#131d30` | `semantic.color.text` | 主文字、标题、核心内容 |

中性色语义映射：

| Design Token | 推荐等级 | 示例 HEX | 用途 |
| --- | --- | --- | --- |
| `semantic.color.text` | N10 | `#131d30` | 正文主文字、页面标题、正文内容 |
| `semantic.color.textSecondary` | N8 | `#4e5b74` | 次级文字、表单标签、副标题 |
| `semantic.color.textNotice` | N6 | `#8590a4` | 表单提示文字 |
| `semantic.color.textDisabled` | N4 | `#c7cdd8` | 禁用文字、输入框 placeholder |
| `semantic.color.border` | N4 | `#c7cdd8` | 默认组件边框、按钮描边 |
| `semantic.color.borderSecondary` | N3 | `#e3e7ed` | 分割线 |
| `semantic.color.iconLevel1` | N7 | `#6b778e` | 导航图标、插画图标 |
| `semantic.color.iconLevel2` | N6 | `#8590a4` | 卡片图标、Switch 关闭态 |
| `semantic.color.iconLevel3` | N3 | `#e3e7ed` | 箭头、下拉等图标颜色 |
| `semantic.color.iconDisabled` | N2 | `#f0f3f7` | 骨架屏、加载态 |
| `semantic.color.tableBg` | N1 | `#f5f8fc` | 表格斑马纹、未选中 Tab 状态 |
| `semantic.color.pageBg` | N1 | `#f5f8fc` | 页面背景色 |
| `semantic.color.barTypeBg` | N4 | `#c7cdd8` | 进度条背景、Slider 背景、Steps 背景、Skeleton |

#### 主色：蓝色

主色用于品牌识别、主按钮、激活状态、选中状态和关键操作入口。

默认值为 Level 5 的 `#005aff`。

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#e5f0ff` | `semantic.color.primaryBg` | 主色背景、选中菜单背景 |
| L2 | `#b8d4ff` | `semantic.color.primaryTagBorder` | 主色边框、焦点环、激活 Tab 边框 |
| L3 | `#7aadff` | `semantic.color.primaryBorder` | 按钮 hover 状态、链接 hover |
| L4 | `#3b82ff` | `semantic.color.primaryHover` | 按钮 active / pressed 状态 |
| L5 | `#005aff` | `semantic.color.primary` | 默认主按钮、品牌文字、激活链接 |
| L6 | `#003fcc` | `semantic.color.primaryVisited` | 访问过的链接、深色强调 |

主色语义映射：

| Design Token | 等级 | HEX | 用途 |
| --- | --- | --- | --- |
| `semantic.color.primaryBg` | L1 | `#e5f0ff` | 选中状态 |
| `semantic.color.primaryTagHover` | L2 | `#b8d4ff` | 主色边框、焦点环、激活 Tab 边框 |
| `semantic.color.primaryBorder` | L2 | `#b8d4ff` | 主色聚焦元素边框 |
| `semantic.color.primaryHover` | L3 | `#7aadff` | 按钮 hover、链接 hover |
| `semantic.color.primary` | L5 | `#005aff` | 默认主按钮、品牌文字、激活 Tab |
| `semantic.color.primaryActive` | L4 | `#3b82ff` | 按钮 active / pressed 状态 |
| `semantic.color.primaryTextHover` | L4 | `#3b82ff` | 主色文本链接 hover |
| `semantic.color.primaryVisited` | L6 | `#003fcc` | 访问过的主色链接 |

#### 功能色

功能色用于表达不同状态和风险等级。每个色相的 Level 5 是默认色。

##### 成功

默认色：`#0ac185`

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#e6faf2` | `semantic.color.successBg` | 成功消息背景、Toast 背景 |
| L2 | `#b8f0da` | `semantic.color.successBorder` | 成功边框、输入校验成功边框 |
| L3 | `#7ae2b8` | `semantic.color.successHover` | 成功按钮 hover、成功链接 hover |
| L4 | `#3cd09a` | `semantic.color.successActive` | 成功按钮 active / pressed |
| L5 | `#0ac185` | `semantic.color.success` | 成功按钮默认态、成功文字、完成状态 |
| L6 | `#078a5e` | `semantic.color.successDeep` | 深色强调、访问过的成功链接 |

##### 低风险 / 警告

默认色：`#ffa21a`

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#fff4e5` | `semantic.color.warningBg` | 低风险警告背景、通知 |
| L2 | `#ffe4b8` | `semantic.color.warningBorder` | 低风险警告边框 |
| L3 | `#ffc97a` | `semantic.color.warningHover` | 警告按钮 hover |
| L4 | `#ffb03d` | `semantic.color.warningActive` | 警告按钮 active / pressed |
| L5 | `#ffa21a` | `semantic.color.warning` | 低风险警告文字、注意类标签 |
| L6 | `#cc7600` | `semantic.color.warningDeep` | 深色警告强调 |

##### 中风险

默认色：`#ff7937`

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#fff0e8` | `semantic.color.mediumRiskBg` | 中风险警告背景 |
| L2 | `#ffd4b8` | `semantic.color.mediumRiskBorder` | 中风险警告边框 |
| L3 | `#ffaa7a` | `semantic.color.mediumRiskHover` | 中风险按钮 hover |
| L4 | `#ff9158` | `semantic.color.mediumRiskActive` | 中风险按钮 active |
| L5 | `#ff7937` | `semantic.color.mediumRisk` | 中风险文字、注意类标签 |
| L6 | `#cc4a00` | `semantic.color.mediumRiskDeep` | 深色中风险强调 |

##### 高风险

默认色：`#f53f3f`

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#fee8e8` | `semantic.color.errorBg` | 错误消息背景、危险告警 |
| L2 | `#fcc2c2` | `semantic.color.errorBorder` | 错误边框、无效输入边框 |
| L3 | `#fa8a8a` | `semantic.color.errorHover` | 错误 / 危险按钮 hover |
| L4 | `#f86a6a` | `semantic.color.errorActive` | 错误 / 危险按钮 active |
| L5 | `#f53f3f` | `semantic.color.error` | 错误文字、删除操作、高风险状态 |
| L6 | `#c42e2e` | `semantic.color.errorDeep` | 深色错误强调、严重错误 |

##### 严重 / 危急

默认色：`#b8004e`

| 等级 | HEX | Design Token | 使用场景 |
| --- | --- | --- | --- |
| L1 | `#f8e6ef` | `semantic.color.criticalBg` | 严重告警背景、严重警告 |
| L2 | `#edb8d0` | `semantic.color.criticalBorder` | 严重告警边框 |
| L3 | `#dc7aa3` | `semantic.color.criticalHover` | 严重操作按钮 hover |
| L4 | `#cc4a7a` | `semantic.color.criticalActive` | 严重操作按钮 active |
| L5 | `#b8004e` | `semantic.color.critical` | 严重文字、严重风险状态、不可逆操作 |
| L6 | `#8c003b` | `semantic.color.criticalDeep` | 最深严重强调 |

#### 风险等级对照矩阵

| 风险等级 | Token 前缀 | 默认 HEX | 使用场景 |
| --- | --- | --- | --- |
| 成功 | `semantic.color.success` | `#0ac185` | 正向反馈、完成、批准 |
| 低风险 | `semantic.color.warning` | `#ffa21a` | 信息提示、低风险告警、提醒关注 |
| 中风险 | `semantic.color.mediumRisk` | `#ff7937` | 中风险告警、警告 |
| 高风险 | `semantic.color.error` | `#f53f3f` | 高风险告警、严重性、错误 |
| 严重 | `semantic.color.critical` | `#b8004e` | 严重告警、严重故障、停机和数据丢失风险 |

风险颜色层级必须保持一致：

```md
严重 > 高风险 > 中风险 > 低风险 > 信息 > 成功
```

#### 交互状态颜色

交互元素状态使用主色蓝的 6 阶色阶定义。

| 状态 | 等级 | HEX | Design Token | 用途 |
| --- | --- | --- | --- | --- |
| 禁用背景 | L1 | `#e5f0ff` | `semantic.color.primaryBgDisabled` | 禁用按钮背景 |
| 禁用边框 | L2 | `#b8d4ff` | `semantic.color.primaryBorderDisabled` | 禁用输入框边框 |
| 禁用文字 | N4 | `#c7cdd8` | `semantic.color.textDisabled` | 禁用按钮文字 |
| 悬停 | L3 | `#7aadff` | `semantic.color.primaryHover` | 按钮 hover、链接 hover |
| 默认 | L5 | `#005aff` | `semantic.color.primary` | 默认状态 |
| 激活 / 按下 | L4 | `#3b82ff` | `semantic.color.primaryActive` | 按钮点击反馈 |
| 聚焦 | L2 | `#b8d4ff` | `semantic.color.primaryFocus` | 键盘焦点环 |
| 已访问 | L6 | `#003fcc` | `semantic.color.primaryVisited` | 访问过的链接 |

#### 数据可视化颜色

数据看板中的分类数据默认使用 Level 5。

| 色相 | Level 5 HEX | 用途 |
| --- | --- | --- |
| 主色蓝 | `#005aff` | 主数据序列、核心 KPI |
| 成功绿 | `#0ac185` | 正向趋势、增长指标 |
| 低风险橙 | `#ffa21a` | 谨慎类数据、阈值预警 |
| 中风险 | `#ff7937` | 警告趋势、需要关注的数据 |
| 高风险红 | `#f53f3f` | 下降指标、错误率 |
| 严重 | `#b8004e` | 严重异常、系统故障 |

连续数据使用同一色相的 L1 到 L6。正负向数据可使用发散色板：

- 负向：高风险 L3 到 L5
- 中性：中性色 N6
- 正向：成功色 L3 到 L5

> 图表组件(折线图/柱状图/饼图)的系列配色以「图表颜色」小节为准(2026-11-25 定稿);本节描述数据可视化的通用取色原则。

#### 图表颜色

规范折线图、柱状图、**数值类饼图**(资源/占比等数据饼图)的系列配色。2026-11-25 定稿,来源:Figma `261105ODM` 概览页 + OCP 参考页;ECharts 取用映射见 08 号 §2.2。

**系列色**(共 10 色,按 Top 主机/系列序依次取用;1–4 为常用前四位,5–10 用于更多数据系列):

| 序号 | HEX | 名称 | 首个落地 |
| --- | --- | --- | --- |
| 1 | `#3d88f2` | 图表蓝 | 系统负载 10.73.130.136 |
| 2 | `#41d9a6` | 图表绿 | 10.73.130.137 |
| 3 | `#fac357` | 图表黄 | 10.73.130.143 |
| 4 | `#547199` | 图表灰蓝 | 10.73.130.145(2026-11-25 新增) |
| 5 | `#79bff2` | 图表浅蓝 | 更多数据系列扩展色(2026-11-26) |
| 6 | `#4d997f` | 图表深绿 | 同上 |
| 7 | `#88cc66` | 图表黄绿 | 同上 |
| 8 | `#b3749e` | 图表紫 | 同上 |
| 9 | `#e6987f` | 图表浅橙 | 同上 |
| 10 | `#8c675b` | 图表棕 | 同上 |

- 严格按 `chart-series-1 → 10` 顺序取用,不足部分再按需扩展并回记本表(扩展色需与既有色板保持相近明度)。
- **柱状图**:常规柱 = 主色 `#005aff`(L5);**阈值告警柱 = 高风险 `#f53f3f`**(error,如分配率/使用率 ≥80% 阈值);条轨背景 N1 `#f5f8fc`。
- **数值类饼图**:扇区按系列色序取用。
- **排除——状态饼图**:表达严重度/健康状态等语义的饼图(如告警严重度占比)**不使用系列色**,统一用功能状态色:严重 `#b8004e`(critical)/ 高风险 `#f53f3f`(error)/ 中风险 `#ff7937`(medium)/ 底圈 N 系灰(未覆盖余量)。

工程实现(图表组件内):

```css
:root {
  /* Chart series - 折线图/柱状图/数值饼图(10 色按序取用) */
  --chart-series-1: #3d88f2;
  --chart-series-2: #41d9a6;
  --chart-series-3: #fac357;
  --chart-series-4: #547199;
  --chart-series-5: #79bff2;
  --chart-series-6: #4d997f;
  --chart-series-7: #88cc66;
  --chart-series-8: #b3749e;
  --chart-series-9: #e6987f;
  --chart-series-10: #8c675b;
}
```

#### 使用规则

1. **优先使用语义 token，不直接使用 HEX。**
2. **Level 5 是默认色。** L1-L4 用于浅色背景、边框、hover；L6 用于深色强调或 visited 状态。
3. **满足 WCAG 2.1 对比度要求。** 正文文本至少 4.5:1，大字号文本至少 3:1，UI 组件至少 3:1。
4. **颜色不能作为唯一识别方式。** 状态必须配合图标、文案、标签或形状。
5. **风险等级颜色层级必须一致。** 不同产品和模块中，同一风险等级不能使用不同颜色。
6. **主题需要保持相对层级。** 暗色主题和紧凑主题中，色阶关系应保持一致。

#### 实现指导

```css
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

  /* Primary - 6 step */
  --color-primary-1: #e5f0ff;
  --color-primary-2: #b8d4ff;
  --color-primary-3: #7aadff;
  --color-primary-4: #3b82ff;
  --color-primary-5: #005aff;
  --color-primary-6: #003fcc;
}
```

### 1.3 排版

#### 字体系统

字体系统优先使用系统原生字体，并提供优雅降级。它需要支持中英文混排、表格数字和等宽代码块。

#### 全局字体

```css
body {
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    "PingFang SC",
    "Microsoft YaHei",
    "Noto Sans",
    "Helvetica Neue",
    Arial,
    sans-serif,
    "Apple Color Emoji",
    "Segoe UI Emoji",
    "Segoe UI Symbol",
    "Noto Color Emoji";
  font-variant-numeric: tabular-nums;
}
```

#### 字号与行高

| 用途 | 字号 | 行高 |
| --- | --- | --- |
| 提示和辅助文字 | 12px | 18px |
| 正文和描述文字 | 14px | 22px |
| 卡片标题和容器标题 | 16px | 24px |
| 容器副标题 | 20px | 28px |
| 容器主标题 | 24px | 36px |
| 欢迎页主标题 | 28px | 40px |

#### 字重

| 用途 | 字重 | 类型 |
| --- | --- | --- |
| 正文和辅助文字 | 400 | Regular |
| 标题和强调文字 | 500 | Medium |
| 指标数字 | 600 | Semibold |

#### 使用原则

- 正文信息保持 14px / 22px，适合后台产品信息密度。
- 页面标题和容器标题应形成清晰层级，避免随意放大字号。
- 指标数字可使用 600 字重增强识别，但不要滥用加粗。
- 表格和数字场景应使用 tabular numbers，保证列对齐。

### 1.4 圆角

#### 视觉主题与氛围

圆角规范以严谨、秩序和效率为核心。统一圆角可以减少视觉突兀感，传达专业、友好且稳定的交互气质。

Woqu Design 面向中高信息密度后台产品，因此圆角应保持克制，不宜过度圆润。

#### 核心定义

圆角以 4px 为基准单位，根据组件高度定义。系统支持 2px、4px、6px、8px 四种标准尺寸，并提供胶囊和圆形两种形态值。

嵌套组件中，外层圆角必须大于内层圆角，避免视觉碎片化。

#### 尺寸表

| 圆角 | Design Token | 组件高度 | 使用场景 |
| --- | --- | --- | --- |
| 2px | `radius.xs` | ≤ 24px | 极小尺寸控件 |
| 4px | `radius.sm` | < 28px | Tag、小型选择器、迷你按钮 |
| 6px | `radius.md` | 28px ≤ height < 48px | Input、Select、标准按钮 |
| 8px | `radius.lg` | ≥ 48px | Card、Table、Modal、大型容器 |
| 9999px | `radius.full` | 不限 | 胶囊按钮、状态标签、进度条轨道 |
| 50% | `radius.circle` | 宽高相等 | 头像、圆形图标按钮、圆形计数点 |

#### 场景应用规则

- **嵌套**：外层容器使用更大圆角，内层组件按 8px、6px、4px 递减。
- **对齐**：相同组件复用或多个组件处于同一层级时，圆角值必须一致。
- **克制**：后台产品中不要随意使用过大圆角，除非组件语义明确为胶囊或圆形。
- **统一**：按钮、输入框、选择器等同类控件应保持圆角一致。

### 1.5 阴影

#### 视觉主题与氛围

阴影来自真实世界中物体之间的物理距离。在界面中，阴影用于表达元素高度差和层级关系，而不是装饰。

Woqu Design 的阴影原则是统一、克制、高效。每个层级对应专用阴影参数和光照方向，确保层级逻辑清晰并符合自然视觉感知。

#### 核心定义

阴影由界面层级之间的高度差产生。元素离基准界面越高，阴影模糊半径越大，视觉层级越强。

系统分为 5 个 UI 高度层级：Level 0 到 Level 4。

#### 层级应用矩阵

| 层级 | 阴影类型 | 应用场景 |
| --- | --- | --- |
| Level 0 | 无阴影 | 基础容器、表格、输入框 |
| Level 1 | 低层级阴影 | Hover 状态、卡片悬浮 |
| Level 2 | 中层级阴影 | 抽屉、下拉面板 |
| Level 3 | 高层级阴影 | Modal、Notification、重要告警 |
| Level 4 | 顶层阴影 | 全局特殊提示、引导浮层 |

#### 使用规则

- Level 0：元素与基准界面共面，不渲染阴影。
- Level 1：用于短暂悬浮或卡片层级。
- Level 2：用于临时展开并覆盖局部内容的浮层。
- Level 3：用于覆盖背景内容的独立交互中断层。
- Level 4：极少使用，仅用于最高视觉优先级。

#### 阴影参数

- **Color**：统一基础阴影色 `#131d30`，按层级使用 rgba 透明度调整。
- **Offset**：阴影相对元素的水平和垂直位移。
- **Blur Radius**：控制阴影边缘的清晰或柔和程度。
- **Spread Radius**：控制阴影向四周扩张的范围。

Level 3 阴影用于 Modal、Notification 等强浮层，透明度较 Level 2 明显增强，以保证高层级浮层的识别度。

#### 光照方向规则

默认阴影方向遵循真实世界光照逻辑和用户认知习惯。

| 方向 | 应用场景 | 使用说明 |
| --- | --- | --- |
| 向下 | 默认主流用法、常规浮层模块 | 最常见方向，保证稳定视觉感知 |
| 向上 | 底部导航栏、底部操作栏 | 补偿底部元素的视觉重量 |
| 向左 | 右侧导航栏、抽屉、固定表格列 | 强化侧边元素层级分隔 |
| 向右 | 左侧导航栏、抽屉、固定表格列 | 与左侧布局视觉逻辑一致 |
| 居中 | 输入框、按钮的键盘焦点状态 | 突出交互焦点，不破坏布局 |

#### 工程实现

```css
:root {
  --shadow-1-down:
    0px 1px 2px -2px rgba(19, 29, 48, 0.06),
    0px 2px 4px 0px rgba(19, 29, 48, 0.04),
    0px 4px 8px 3px rgba(19, 29, 48, 0.02);

  --shadow-2-down:
    0px 3px 6px -4px rgba(19, 29, 48, 0.09),
    0px 5px 12px 0px rgba(19, 29, 48, 0.07),
    0px 7px 20px 3px rgba(19, 29, 48, 0.05);

  --shadow-3-down:
    0px 6px 16px -8px rgba(19, 29, 48, 0.12),
    0px 9px 28px 0px rgba(19, 29, 48, 0.09),
    0px 12px 48px 16px rgba(19, 29, 48, 0.06);
}
```

#### 阴影使用建议

推荐：

- 严格匹配阴影层级与元素垂直层级。
- 同一页面统一阴影方向，避免混用冲突方向。
- 各层级复用统一基础阴影色 `#131d30`。
- 适度使用阴影，避免冗余视觉表达。

避免：

- 为低层级元素使用高层级阴影。
- 随意自定义偏离系统标准的阴影颜色。
- 同层级元素使用不一致的阴影参数。
- 使用过重阴影破坏后台界面的克制风格。
- 在同一界面混用多种光照方向。

### 1.6 开发落地建议

1. 页面和业务组件优先使用 semantic token。
2. 不建议直接在业务代码中写 HEX、固定阴影或临时圆角。
3. 新增颜色、圆角、阴影前，应先确认现有 token 是否可覆盖。
4. 状态色必须和业务语义一致，并配合文字或图标使用。
5. 同一页面中相同层级组件应使用一致的圆角和阴影。
6. 主题扩展应优先通过 token 映射完成，不应在业务页面中局部覆盖。
7. 基础样式调整应同步设计、前端和组件库维护方，避免规范与实现分离。

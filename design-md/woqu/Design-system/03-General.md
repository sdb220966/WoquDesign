# 03 通用组件规范

> 适用范围：公司内部数据库类产品、管理后台、运维平台、控制台类产品。  
> 关联文档：[03-GeneralProject.md](./03-GeneralProject.md)

本文档定义通用组件的设计规则，重点说明按钮、图标、Logo 等高频组件在内部产品中的视觉样式、交互状态、尺寸层级和使用边界。

与具体项目强绑定的内容，例如 IconPark CDN、图标 ID、侧导航图标映射、ODM 横向 Logo 的 SVG path 处理等，不放在本文正文中，统一维护在《03 通用组件：项目实现说明》中。

## 1. 文档定位

通用组件规范用于回答“组件应该如何设计和使用”。

项目实现说明用于回答“当前项目里如何接入资源和落地实现”。

两份文档的关系如下：

| 文档 | 负责内容 | 不负责内容 |
|---|---|---|
| 03 通用组件规范 | 通用设计规则、组件类型、尺寸、状态、颜色、使用原则 | 具体图标 ID、具体 Logo path、项目脚本加载细节 |
| 03 通用组件：项目实现说明 | IconPark 接入、侧导航图标映射、Logo 资源表、ODM 横向 Logo 特殊处理 | 改写通用组件规则 |

使用原则：

- 设计评审、组件选型、视觉一致性判断，以本文档为准。
- 前端接入 IconPark、维护图标 ID、处理 ODM Logo，以项目实现说明为准。
- 当项目实现说明与通用规范冲突时，应先确认是否属于品牌或项目特例；非特例场景应回到通用规范。

## 2. Button 按钮规范

### 2.1 按钮类型

| 类型 | 视觉规则 | 使用说明 |
|---|---|---|
| Primary | 品牌主色背景，白色文字，无边框 | 页面或区域中的主操作。每个明确操作区域原则上只保留一个主按钮 |
| Default | 白色背景，中性色边框，正文主色文字 | 普通操作，不强调主次关系 |
| Dashed | 与 Default 类似，使用虚线边框 | 新增配置项、添加条件、添加字段等轻量创建场景 |
| Text | 透明背景，无边框，文字使用主色或默认文字色 | 弱操作、表格行内操作、工具栏辅助操作 |
| Link | 与 Text 类似，Hover 时可出现下划线 | 跳转、查看详情、外链导航 |
| Danger | 使用错误色或危险色强调 | 删除、清空、停用、释放资源等高风险操作 |

使用原则：

- 主操作使用 Primary，次级操作使用 Default 或 Text。
- 表格行内操作优先使用 Text 或 Link，不建议使用实体按钮。
- Danger 操作应谨慎出现，必要时配合二次确认。
- 同一操作区内不应同时出现多个 Primary 按钮。

### 2.2 按钮状态

| 状态 | 说明 | 视觉规则 |
|---|---|---|
| Default | 默认状态 | 使用组件默认背景、文字、边框 |
| Hover | 鼠标悬停 | 背景、边框或文字颜色加深，提供明确反馈 |
| Active | 鼠标按下 | 使用比 Hover 更强的反馈色 |
| Loading | 加载中 | 展示加载图标，避免重复提交 |
| Disabled | 禁用 | 降低对比度，不响应鼠标与键盘操作 |

默认（secondary）按钮 Disabled 禁用态标准（全局，源自集群参数模板「删除」按钮定稿）：

| 部分 | Token | 色值 |
|---|---|---|
| 背景 | `--color-neutral-2` | `#f0f3f7` |
| 边框 | `--color-neutral-3` | `#e3e7ed` |
| 文字 | `--color-neutral-5` | `#a7b0c0` |

> 三色取 Neutral 梯度相邻档位（01 §1）：边框比背景深一档保证描边在禁用底色上可见，文字再深一档保证可读。三个通道均需 `!important` 级覆盖（压制 hover/focus 态），实现见 `design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html` 全局 `.btn[disabled]`。

Primary 按钮建议状态：

| 状态 | 建议色值 |
|---|---|
| Default | 背景 `#005aff`，文字 `#ffffff` |
| Hover | 背景 `#3b82ff` |
| Active | 背景 `#003fcc` |
| Loading | 背景可使用 `#7aadff`，并展示 Loading 图标 |
| Disabled | **同全局禁用三色**（§2.2：背景 `--color-neutral-2` / 边框 `--color-neutral-3` / 文字 `--color-neutral-5`，2026-10 统一，原 N3/N4 建议作废） |

### 2.3 按钮尺寸

公司内部产品建议采用 4 档按钮尺寸。如果产品希望保持更精简，也可以只启用 Large、Medium、Mini 三档。

| 尺寸 | 高度 | 字号 | 水平内边距 | 使用场景 |
|---|---:|---:|---:|---|
| Large | 40px | 16px | 16px | 登录、提交订单、页面级主操作 |
| Medium | 32px | 14px | 16px | 默认尺寸，适用于表单、筛选区、弹窗、工具栏 |
| Small | 28px | 14px | 14px | 表格行内、紧凑工具栏、卡片内操作 |
| Mini | 24px | 14px | 12px | 极紧凑场景，例如小型标签、轻量列表操作 |

尺寸使用建议：

- 默认优先使用 Medium。
- Large 只用于页面级或强引导操作。
- Small 和 Mini 只用于空间受限场景，不应作为页面主按钮。
- 纯图标按钮的宽度应等于高度，保持正方形点击区域。

### 2.4 图标按钮

图标按钮分为两类：

| 类型 | 说明 |
|---|---|
| 图标 + 文本 | 用于增强操作含义，例如“新建”“导出”“刷新” |
| 纯图标 | 用于空间紧凑或操作含义明确的场景，例如编辑、删除、刷新 |

规范要求：

- 图标与文字间距统一为 `8px`。
- 纯图标按钮必须提供 Tooltip 或可访问名称。
- 表格行内纯图标按钮建议使用 14px 图标。
- 工具栏纯图标按钮建议使用 16px 图标。
- 主按钮内可使用填充图标强化视觉重点，普通按钮内优先使用描边图标。

**操作类图标的交互动效标准（全局，2026-10 定稿，源自页面标题「刷新」图标）**：

| 状态 | 动效 |
|---|---|
| 默认 | `--color-neutral-9`（随场景可调） |
| Hover | 色转 `--color-primary-5`（0.15s 过渡），并浮现 Tooltip（上方 4px、水平居中，规格见 06 §7.3） |
| 点击（异步操作） | 图标 **spin 旋转**（`0.6s linear infinite`，如 `iconSpin`），**持续至操作完成**后停止；期间 Tooltip 隐藏 |

- spin 期间不弹出新浮层，避免视觉混乱；操作完成恢复静态色并给出结果反馈（如「页面已刷新」toast）。
- 适用于所有**触发异步动作的图标操作**（刷新 / 导出 / 同步等）；纯导航图标仅需 Hover 反馈。

### 2.5 下拉按钮

| 类型 | 使用方式 |
|---|---|
| 无主操作下拉 | 使用单个按钮触发 Dropdown，适合同级操作集合 |
| 有主操作下拉 | 左侧为主按钮，右侧为下拉触发区，适合主操作明确且有附加操作的场景 |

下拉按钮规则：

- 下拉项不应过多，超过 8 项时应考虑分组或改用弹窗。
- 危险操作应与普通操作分隔，并使用 Danger 样式。
- 下拉触发区域应有清晰箭头图标。

### 2.6 按钮形状

| 形状 | 说明 |
|---|---|
| Default | 默认矩形按钮，适用于大多数后台产品场景 |
| Circle | 圆形按钮，适用于纯图标快捷操作 |
| Round | 圆角胶囊按钮，适用于轻量入口或特殊引导场景 |

公司内部数据库类产品以效率和稳定感为主，默认不建议大量使用 Round 按钮。

### 2.7 按钮文字排版规则

中文按钮应按字数应用字间距规则，让 2 字短标签与 3 字及以上的长标签在视觉重量上保持平衡，避免在操作组内显得过窄或不均衡。

| 文字字数 | 排版规则 | 示例 |
|---|---|---|
| 2 字 | 字符之间插入 1 个等宽空格 | `重 置`、`确 定`、`取 消`、`新 建`、`删 除` |
| 3 字及以上 | 不加空格，保持默认字间距 | `新建集群`、`批量删除`、`立即备份`、`版本升级` |

适用范围（关键判定：**按钮是否有固定背景区域**）：

| 按钮类型 | 是否应用 | 原因 |
|---|---|---|
| Primary / Default / Danger 等实体按钮（`.btn`）| ✅ 应用 | 有明确的背景或边框区域，文字在视觉上"占据"一块矩形容器 |
| 多选下拉底部 `重置` / `确定`（`.select-footer-btn`）| ✅ 应用 | 即使 `重置` 无边框，仍有白色背景区域作为按钮容器 |
| 纯文字按钮 `.btn-text`（如 row-actions 中的 `编辑`、`更多`）| ❌ 不应用 | 透明背景、无边框，文字本身没有"容器"概念，加空格会让文字看起来漂浮 |
| 链接按钮 `.btn-link`、纯链接 `<a>` | ❌ 不应用 | 同上，无固定背景区域 |

判定原则：

- **有背景或边框** → 应用空格规则。文字在矩形区域内居中，加 letter-spacing 后用 `text-indent` 补偿尾部 trailing space。
- **纯文字、无背景、无边框** → 不应用。这类按钮的视觉单位是"文字本身"，加空格会让文字看起来与同行其他内容脱节。
- 按钮内部包含图标（`.ip-icon`）时不参与此规则，图标本身已提供视觉重量。
- 英文、数字、符号按字符总数计算；中英文混排时按 Unicode code point 计数，避免 `String.length` 在 emoji 或扩展字符上误判。
- 规则只看按钮内的纯文字部分，前导 / 后导空格、图标占位不计入。

实现要点：

- **通过 `letter-spacing` 实现**，不在文本中硬编码空格字符。硬编码空格在跨字体、跨浏览器渲染时宽度不稳定。
- `letter-spacing` 会在末尾产生 trailing space，导致文字在按钮内偏左。需要用 `text-indent` 或 `padding` 补偿，保持文字水平居中。
- 建议挂载到统一的 `.char-2` 类上，由 JS 扫描按钮文字长度后添加，避免在 HTML 中手写判断。
- **必须用 `classList.toggle('char-2', is2char)` 而非只 add**：按钮文案动态切换时（如步骤向导底部 `取消` ↔ `上一步`），只 add 会让 3 字按钮残留 `char-2`，字间距被错误拉开。
- **扫描范围只包含实体按钮类**（`.btn`、`.select-footer-btn`），不要把 `.btn-text` 纳入扫描，否则 row-actions 等场景会被误处理。

参考实现：

```css
/* 全局 2 字按钮字间距标准(只作用于有背景区域的按钮) */
.btn.char-2,
.select-footer-btn.char-2 {
  letter-spacing: 0.25em;
  text-indent: 0.25em; /* 补偿尾部 trailing space */
}
```

```js
// 只扫描有固定背景的按钮,跳过 .btn-text 和含图标的按钮
// toggle 而非 add:文案动态切换(取消↔上一步)时,非 2 字按钮须移除残留的 char-2
const applyChar2 = btn => {
  if (btn.querySelector('.ip-icon')) return;
  const text = btn.textContent.trim();
  btn.classList.toggle('char-2', [...text].length === 2);
};
document.querySelectorAll('.btn, .select-footer-btn').forEach(applyChar2);
```

使用原则：

- 2 字按钮出现频率较高的场景：表单底部操作（`确 定` / `取 消`）、筛选下拉底部操作（`重 置` / `确 定`）、页面级主操作（`新 建`）。
- 同一按钮组内若混有 2 字与 4 字按钮（如 `取 消` 与 `新建集群`），加空格后视觉更协调。
- 动态渲染的实体按钮（例如异步加载的列表项内的 `.btn`）需在每次渲染后重新调用扫描逻辑。
- 表格行操作（`.row-actions`）通常使用 `.btn-text`，**不应用此规则**。即使行操作只有 2 个字（`编辑`、`删除`），也保持默认字间距。
- 此规则不应扩散到非按钮元素（标签 Tag、菜单项 Menu Item、链接 Link 等），那些场景有各自的排版规则。

### 2.8 全局文字渲染（Rendering）

产品页面的文字渲染基准为**浏览器默认亚像素渲染（Subpixel Antialiasing），笔画饱满**，与线上参考页（OCP）观感一致。

| 规则 | 说明 |
|---|---|
| 禁止 `-webkit-font-smoothing: antialiased` | 该属性使 Windows Chrome 改用灰阶渲染，**笔画显著变细**，全页文字观感偏纤细，与参考页不符 |
| 禁止 `text-rendering: optimizeLegibility` 等额外声明 | 保持浏览器默认渲染管线，避免跨平台渲染差异 |
| 字体栈 | 见 CLAUDE.md Typography（Inter + 系统栈）；中文实际渲染回落微软雅黑，与参考页一致 |

> 2026-10 定稿：曾因全局 `antialiased` 导致「表头 / 全页文字比参考页纤细」，已移除（实现见 `design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html` body 注释）。新增页面模板**不要复制**含该属性的全局样式。

### 2.9 底部操作栏 FooterBar（2026-11-03，对齐 OCP `ant-pro-footer-bar`）

吸底操作栏，承载页面级主操作（向导步骤按钮、确认页提交等）；跨页面模式复用（11 Wizard `step-actions` / 13 Confirm `footer-actions`），z-index 与横滚交互行为另见 09 §3.3 / §4。

| 项 | 值 |
|---|---|
| 定位 | `position: fixed; bottom: 0; right: 0`；**`left = 216`（内容左缘 = 侧栏 192 + 24，与 OCP left 216 同构；不通栏，左侧从内容区起）** |
| 尺寸 | **高 64px**（border-box）、`padding: 0 24px`、`align-items: center` |
| 表面 | 白底 `#ffffff` + `backdrop-filter: blur(8px)`；**`box-shadow: var(--shadow-1-up)`**（Woqu 标准向上阴影，替代 OCP 同参两级投影）；**无上边框**（阴影即分隔）；**上两角 `border-radius: 8px 8px 0 0`（随 Card radius-lg），下两角贴视口底为直角** |
| 层级 | `z-index: 99`（09 §3.3 吸底操作栏档，低于页头 100） |
| 按钮 | 右对齐 `justify-content: flex-end; gap: 8px`；**高度 40px**（§2.3 大按钮，向导 / 确认页一致）；2 字文案字距按 §2.7 |
| 右缘对齐 | 按钮组右缘 = Card 右侧边缘：**`padding-right = 24 + 内容容器纵向滚动条实测占宽`**（JS 动态：`offsetWidth − clientWidth`；经典滚动条占 10–12px、overlay 式为 0），不随滚动条样式漂移 |
| 横滚同步 | body 横滚时 JS 同步 **`left = 216 − scrollX`**（scroll / resize / 进入视图均调用；fixed 不随文档横滚） |
| 内容让位 | 页面内容底部预留 **64 + 24**（如 app-content `padding-bottom: 88px` 或向导 panes `padding-bottom ≥ 64px`），防末行被遮挡 |

实现参考：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html`（`.footer-actions`）、`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/create-cluster.html`（`.step-actions`）。

## 3. Icon 图标规范

### 3.1 设计目标

图标用于快速传达对象、功能、状态或入口。内部产品中的图标应优先保证清晰、稳定、可识别，而不是追求装饰感。

图标使用目标：

- 帮助用户快速识别功能入口。
- 降低重复操作时的识别成本。
- 建立统一的产品视觉语言。
- 支持主题、状态和权限变化。

### 3.2 图标类型

| 类型 | 说明 | 色彩规则 |
|---|---|---|
| 产品图标 | 产品 Logo、模块入口、一级导航图标 | 可使用品牌色、双色或指定原色 |
| 组件图标 | 操作、状态、提示、表单、表格中的功能图标 | 默认由设计 Token 控制 |
| 状态图标 | 成功、警告、错误、信息等反馈 | 使用语义色 |
| 插画图标 | 空状态、引导页、结果页中的大尺寸图形 | 可使用品牌色 + 中性色 |

### 3.3 描边图标与填充图标

| 样式 | 特征 | 视觉重量 | 适用层级 |
|---|---|---|---|
| 描边图标 | 以轮廓线为主，内部留白 | 轻量、克制 | 次级操作、辅助功能、表格行操作 |
| 填充图标 | 使用实心色块 | 更突出 | 主入口、导航、状态反馈、卡片入口 |
| 双色图标 | 主色 + 辅色组合 | 层次更强 | 一级导航、产品入口、空状态 |

使用建议：

- 顶部导航、表格操作、表单辅助信息优先使用描边图标。
- 侧边导航一级菜单、主入口、状态反馈可使用填充图标。
- 同一操作组内不要混用过多图标风格。

### 3.4 图标尺寸

| 阶梯 | 尺寸 | Token 建议 | 推荐场景 |
|---|---:|---|---|
| XS | 12px | `icon.size.xs` | 标签、Tooltip、极小空间 |
| SM | 14px | `icon.size.sm` | 表格行操作、紧凑菜单 |
| MD | 16px | `icon.size.md` | 默认尺寸，按钮、菜单、表单 |
| LG | 20px | `icon.size.lg` | 卡片入口、强调操作 |
| XL | 24px | `icon.size.xl` | 模块入口、导航 Logo 区 |
| XXL | 32px | `icon.size.xxl` | 产品图标、小型空状态 |
| Illustration | 64px+ | `icon.size.illustration` | 空状态、结果页、引导页 |

产品图标绘制建议：

- 基础画布使用 `32px x 32px`。
- 基础单位使用 `4px`。
- 图标与文字同排时，间距统一为 `8px`。
- 图标缩放时应保持比例，不允许横向或纵向拉伸。

### 3.5 图标颜色

| 场景 | 建议 Token | 说明 |
|---|---|---|
| 默认图标 | `color.icon.default` | 常规功能图标 |
| 次级图标 | `color.icon.secondary` | 辅助信息、弱操作 |
| 悬停图标 | `color.icon.hover` 或 `color.primary` | 鼠标悬停反馈 |
| 激活图标 | `color.icon.active` 或 `color.primary.active` | 当前状态或按下状态 |
| 禁用图标 | `color.icon.disabled` | 不可用状态 |
| 成功状态 | `color.success` | 成功反馈 |
| 警告状态 | `color.warning` | 风险提示 |
| 错误状态 | `color.error` | 错误、失败、危险 |
| 信息状态 | `color.info` | 普通信息提示 |

侧边导航一级填充图标建议：

| 状态 | 主色 | 辅色 | 说明 |
|---|---|---|---|
| Default | N8 `#4e5b74` | N6 `#8590a4` | 默认状态，克制稳定 |
| Hover | L6 `#003fcc` | L4 `#3b82ff` | 鼠标悬停 |
| Selected | L6 `#003fcc` | L4 `#3b82ff` | 当前模块 |

原色例外规则：

- 默认情况下，组件图标颜色应由设计 Token 控制。
- 品牌 Logo、产品 Logo、指定侧导航原色图标允许保留资源原始色彩。
- 已在 IconPark 中完成状态配色的导航图标，可作为特殊资产使用，不再二次套用颜色 Token。
- 具体哪些图标属于原色例外，应在《03 通用组件：项目实现说明》中维护清单。

### 3.6 视觉规范要点

| 项目 | 规范 |
|---|---|
| 描边线宽 | 默认 2px，12px 小尺寸图标可降至 1.5px |
| 圆角 | 外轮廓圆角建议 1px，避免过圆 |
| 最小线间距 | 不小于 1px |
| 双色间距 | 主色与辅色之间保持清晰分离，避免粘连 |
| 对齐方式 | 与文字同排时视觉居中对齐 |
| 点击区域 | 可点击图标的热区不应小于 24px |

### 3.7 产品场景速查

| 场景 | 推荐样式 | 尺寸 | 颜色 |
|---|---|---:|---|
| 导航栏 Logo | 产品 Logo | 24px 高 | 品牌色或 Logo 原色 |
| 侧边导航一级默认态 | 填充双色 | 18px | N8 / N6 或项目指定原色 |
| 侧边导航一级选中态 | 填充双色 | 18px | L6 / L4 或项目指定原色 |
| 顶部导航操作 | 描边 | 16px | 默认图标色 |
| 主按钮图标 | 填充或描边 | 16px | 随按钮文字色 |
| 普通按钮图标 | 描边 | 14px - 16px | 随按钮文字色 |
| 表格行操作 | 描边 | 14px | 默认色，Hover 使用主色 |
| 卡片功能入口 | 填充 | 20px - 24px | 品牌色 |
| 空状态插画 | 填充双色 | 64px - 120px | 品牌色 + 中性色 |
| 状态反馈 | 填充 | 16px | 语义色 |

## 4. IconPark 使用边界

IconPark 可作为公司内部产品的图标资产来源，但本文档只定义通用使用原则，不维护具体 CDN、icon-id 和渲染脚本。

通用原则：

- IconPark 图标应按用途分类管理，例如基础功能图标、导航图标、产品图标、状态图标、Logo。
- 图标资产应维护清晰的名称、ID、使用位置和状态。
- 业务页面不应直接散落使用大量原生 IconPark 标签或 SVG。
- 前端应封装统一图标组件，支持尺寸、颜色、状态、Tooltip 和可访问名称。
- 需要保留原色的 IconPark 图标，应在项目实现说明中明确标注。

项目落地信息请参考《03 通用组件：项目实现说明》：

- IconPark ES2019 / ES5 脚本地址
- Web Component 或 JS 渲染器使用方式
- 侧导航默认态 / 选中态图标映射
- 原色图标例外清单

## 5. Logo 与品牌资产规范

### 5.1 Logo 类型

| 类型 | 说明 | 使用场景 |
|---|---|---|
| 横向 Logo | 图形符号 + 产品文字 | 页面 Header、系统顶部栏 |
| 纵向 Logo | 图形符号在上，文字在下 | 登录页、欢迎页、品牌展示页 |
| 图形 Logo | 仅保留产品符号 | 浏览器图标、折叠菜单、小尺寸入口 |
| 产品 Logo | 具体产品或平台标识 | 产品入口、产品切换、品牌露出 |

### 5.2 文件格式

Logo 应优先使用 SVG 矢量格式，确保在不同屏幕分辨率下保持清晰。

规则：

- 不建议使用 PNG / JPG 作为主 Logo 资源。
- SVG 应保留正确的 `viewBox`。
- 不应在 SVG 中写死不必要的 `width` 和 `height`。
- 页面侧通过 CSS 控制显示高度，宽度按比例自动计算。

### 5.3 尺寸规范

| 类型 | 建议高度 | 使用场景 |
|---|---:|---|
| 横向 Logo | 24px - 26px | 页面 Header 左侧 |
| 纵向 Logo | 64px - 96px | 登录页、欢迎页 |
| 图形 Logo | 16px - 24px | 浏览器、小尺寸入口、折叠菜单 |
| 品牌展示 Logo | 96px+ | 品牌页、宣传页 |

Logo 缩放规则：

- 必须等比缩放。
- 图形符号最小尺寸不得小于 16px。
- 横向 Logo 在 Header 中应优先控制高度，不写死宽度。
- Logo 四周安全空间不小于 Logo 高度的 25%，且最小不小于 4px。

### 5.4 使用限制

禁止以下行为：

- 拉伸或挤压 Logo。
- 替换规范外颜色。
- 添加阴影、发光、描边。
- 旋转或倾斜 Logo。
- 裁切图形或文字。
- 将 Logo 放在对比度不足的背景中。
- 在 Logo 上叠加徽标、数字或状态点。

### 5.5 产品 Logo 来源管理

产品 Logo 应统一维护来源表。

| 字段 | 说明 |
|---|---|
| 产品代号 | 例如 ODM、QCP、QData Flex |
| 产品名称 | 产品正式中文或英文名称 |
| Logo 类型 | 横向、纵向、图形 |
| 资源 ID | IconPark ID 或品牌资产库 ID |
| 使用位置 | Header、登录页、产品切换器等 |
| 维护人 | 设计或品牌资产负责人 |

示例：

| 产品代号 | 产品名称 | Logo 类型 | 使用位置 |
|---|---|---|---|
| ODM | OceanBase 一体机管理平台 | 横向 / 纵向 | Header、登录页 |
| QCP | 沃趣数据库云平台 | 横向 / 纵向 | Header、登录页 |
| QData Flex | QData Flex 一体机管理平台 | 横向 / 纵向 | Header、登录页 |
| GaussDB | GaussDB 一体机管理平台 | 横向 / 纵向 | Header、登录页 |

具体产品 Logo 的 IconPark ID、SVG path、文字颜色处理规则，请维护在《03 通用组件：项目实现说明》中。

### 5.6 横向 Logo 渲染原则

横向 Logo 在页面 Header 中应遵循：

- SVG 输出保留 `viewBox`。
- 添加或保留 `preserveAspectRatio="xMidYMid meet"`，确保等比缩放。
- SVG 根节点不应被统一强制填色，避免覆盖 Logo 原始颜色。
- 右侧文字是否统一置黑，应根据品牌规范或项目实现说明确认。
- 新增 Logo 时，应在项目实现说明中维护资源 ID 与文字 path 的映射关系。

CSS 控制建议：

```css
.brand-logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-logo svg {
  display: block;
  height: 24px;
  width: auto;
  max-width: none;
}
```

禁止在 `.brand-logo svg` 上写死固定宽度，否则可能破坏 SVG 比例并导致文字裁切。

## 6. 设计 Token 参考

### 6.1 Button Token

| 类型 | Token 建议 | 说明 |
|---|---|---|
| 大按钮高度 | `control.height.lg` | 40px |
| 默认按钮高度 | `control.height.md` | 32px |
| 小按钮高度 | `control.height.sm` | 28px |
| 迷你按钮高度 | `control.height.xs` | 24px |
| 默认字号 | `font.size.md` | 14px |
| 大号字号 | `font.size.lg` | 16px |
| 默认圆角 | `radius.sm` | 后台产品建议克制 |
| 默认边框 | `color.border.default` | 普通按钮边框 |

### 6.2 Icon Token

| 类型 | Token 建议 | 说明 |
|---|---|---|
| 默认图标尺寸 | `icon.size.md` | 16px |
| 小图标尺寸 | `icon.size.sm` | 14px |
| 大图标尺寸 | `icon.size.lg` | 20px |
| 默认图标色 | `color.icon.default` | 常规图标 |
| 次级图标色 | `color.icon.secondary` | 弱化图标 |
| 禁用图标色 | `color.icon.disabled` | 禁用状态 |
| 图标 Hover 色 | `color.icon.hover` | 悬停反馈 |
| 图标 Active 色 | `color.icon.active` | 激活反馈 |

### 6.3 语义色 Token

| 场景 | Token 建议 |
|---|---|
| 成功 | `color.success` |
| 警告 | `color.warning` |
| 错误 | `color.error` |
| 信息 | `color.info` |
| 主色 | `color.primary` |
| 主色 Hover | `color.primary.hover` |
| 主色 Active | `color.primary.active` |

## 7. 代码示例

### 7.1 按钮示例

```tsx
<Button type="primary" icon={<PlusIcon />}>
  新建集群
</Button>

<Button>
  取消
</Button>

<Button type="text" icon={<EditIcon />}>
  编辑
</Button>

<Button danger>
  删除
</Button>
```

### 7.2 表格行内操作示例

```tsx
<Space size={8}>
  <Button type="text" size="small" icon={<EditIcon />}>
    编辑
  </Button>
  <Button type="text" size="small" icon={<CopyIcon />}>
    复制
  </Button>
  <Button type="text" size="small" danger icon={<DeleteIcon />}>
    删除
  </Button>
</Space>
```

### 7.3 图标封装示例

```tsx
<ProductIcon
  name="database"
  size={16}
  color="var(--color-icon-default)"
  ariaLabel="数据库"
/>
```

IconPark 的脚本地址、具体图标 ID、侧导航状态切换和 Logo path 处理，不在本文示例中展开；请参考《03 通用组件：项目实现说明》。

## 8. 总结

公司内部产品的通用组件应以稳定、清晰、高效为优先目标。

Button 规范需要统一类型、状态和尺寸；Icon 规范需要区分产品图标、组件图标和状态图标；Logo 应作为品牌资产独立维护。IconPark 可以作为图标资产来源，但具体 icon-id、资源脚本和特殊 SVG 处理应放在项目实现说明中，避免影响通用规范的长期维护。

最终落地时建议遵循：

- 通用规则优先 Token 化。
- 项目实现细节放入独立文档。
- 默认图标颜色由 Token 控制。
- 品牌、Logo、指定导航图标允许保留原始色彩。
- 表格、表单、工具栏等高频场景优先保持克制和一致。

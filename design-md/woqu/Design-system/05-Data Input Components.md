# 05 数据录入组件规范

> 适用范围：公司内部数据库类产品、管理后台、运维平台、控制台、表单配置页和数据筛选场景。  
> 整合原则：以 B 文档的中文结构为主，结合 A 文档的完整组件覆盖和参考信息；统一尺寸体系、Token 命名、组件分组和内部产品使用规则。

## 1. 文档目的

数据录入组件用于收集、选择、校验和提交用户输入。内部产品通常存在大量配置项、筛选项、资源创建流程和高风险操作，因此数据录入组件应优先保证准确、高效、可校验和可恢复。

本规范覆盖 19 个组件：

- AutoComplete 自动完成
- Cascader 级联选择器
- Checkbox 复选框
- ColorPicker 颜色选择器
- DatePicker 日期选择框
- Form 表单
- Filter 筛选器
- Input 输入框
- InputNumber 数字输入框
- Mentions 提及
- Radio 单选框
- Rate 评分
- Select 选择器
- Slider 滑动输入条
- Switch 开关
- TimePicker 时间选择器
- Transfer 穿梭框
- TreeSelect 树选择
- Upload 上传

## 2. 通用规则

### 2.1 尺寸体系

所有输入类控件统一使用以下尺寸体系：

| 尺寸 | 高度 | 使用场景 |
|---|---:|---|
| Large | 40px | 重点表单、弹窗主配置区、宽松布局 |
| Middle / Default | 32px | 默认尺寸，后台产品常规表单和筛选区 |
| Small | 28px | 表格行内、紧凑筛选、紧凑表单 |
| Mini | 24px | 极紧凑场景、标签内操作、小型浮层 |

命名规则：

- 文档中统一写作 `Middle / Default`。
- 组件 API 中统一使用 `size="middle"`。
- 不再使用 `medium` 作为规范命名。
- 24px 不再称为 Small，统一称为 Mini。

### 2.2 通用状态

| 状态 | 说明 |
|---|---|
| Default | 默认可输入状态 |
| Hover | 鼠标悬停，边框或背景增强 |
| Focus | 聚焦状态，使用品牌主色描边或阴影 |
| Filled | 已输入或已选择内容 |
| Disabled | 禁用，不可编辑、不可聚焦 |
| Readonly | 只读，可复制但不可编辑 |
| Error | 校验错误，需要明确提示 |
| Warning | 校验警告，不阻断但需要提醒 |
| Loading | 异步加载中，避免重复操作 |
| Empty | 无数据、无匹配结果或上传列表为空 |

规则：

- `Disabled` 和 `Readonly` 必须区分。
- 校验错误不能只依赖颜色，应配合文字说明。
- 远程搜索、上传、树选择、级联选择必须支持 Loading 或 Empty 状态。
- 高风险字段变更应提供确认或二次校验。

### 2.3 通用 Token

控件高度：

| Token | 值 |
|---|---:|
| `control.height.lg` | 40px |
| `control.height.md` | 32px |
| `control.height.sm` | 28px |
| `control.height.xs` | 24px |

输入类 Token：

| Token | 建议值 | 说明 |
|---|---:|---|
| `input.font.size.lg` | 16px | Large 字号 |
| `input.font.size.md` | 14px | 默认字号 |
| `input.font.size.sm` | 14px | Small 字号 |
| `input.font.size.xs` | 12px | Mini 字号 |
| `input.padding.inline.lg` | 12px | Large 横向内边距 |
| `input.padding.inline.md` | 12px | 默认横向内边距 |
| `input.padding.inline.sm` | 10px | Small 横向内边距 |
| `input.padding.inline.xs` | 10px | Mini 横向内边距 |
| `radius.md` | 6px | 常规输入控件圆角 |
| `radius.xs` | 4px | Mini 控件圆角 |

## 3. 组件分组

为便于内部产品查找，组件按使用场景分组：

| 分组 | 组件 |
|---|---|
| 基础输入 | Input、InputNumber、Mentions |
| 选择输入 | Select、AutoComplete、Cascader、TreeSelect、Transfer |
| 日期时间 | DatePicker、TimePicker |
| 勾选与开关 | Checkbox、Radio、Switch |
| 高级输入 | Slider、Rate、ColorPicker、Upload |
| 表单组织 | Form、Filter |

## 4. 基础输入

### 4.1 Input 输入框

用于输入短文本、名称、描述、路径、连接串等内容。

尺寸：

| 尺寸 | 高度 | 圆角 |
|---|---:|---:|
| Large | 40px | 6px |
| Middle / Default | 32px | 6px |
| Small | 28px | 6px |
| Mini | 24px | 4px |

使用规则：

- 资源名称、实例名称、集群名称优先使用 Input。
- 必填字段需要明确标识。
- 长文本输入使用 TextArea，不使用单行 Input 承载多行内容。
- 有格式要求时应提供 placeholder 或帮助说明。
- 限制长度时使用 `maxLength`，并展示字数统计（规格见下方「字数计数」）。

**字数计数（Character Count，2026-11 定稿，源自集群参数模板「修改模板名称」Modal）**：

有长度限制的文本输入（`maxLength` 生效时）在输入框下方右对齐展示计数：

| 项 | 标准 |
|---|---|
| 位置 | 输入框下方**右对齐**，`margin-top: 4px`（与表单提示词 hint 同间距） |
| 样式 | 12px 字号 / 20px 行高，色 `--color-neutral-6` |
| 格式 | `N / max`，斜杠两侧带空格（如 `0 / 40`） |
| 行为 | 随输入实时刷新；配合 `maxLength` 硬截断（超长输入自动截到 max） |

- 计数与校验错误是两种语义：计数为**中性信息**（N6 灰），不承担校验反馈（校验错误用 error 色，见 §2.2 状态语义）。
- 单行 Input 与 TextArea 均适用，TextArea 计数同样位于文本域下方右对齐。

内部产品场景：

| 场景 | 建议 |
|---|---|
| 集群名称 | Middle / Default，配合命名规则校验 |
| 主机地址 / IP | Middle / Default，提供格式校验 |
| 备注描述 | TextArea，限制最大字数 |
| Modal 表单字段（如修改模板名称） | Middle / Default，maxLength + 字数计数 |
| 表格行内编辑 | Small |
| 极紧凑筛选项 | Mini |

### 4.2 InputNumber 数字输入框

用于输入 CPU、内存、磁盘、端口、阈值、数量等数字。

尺寸同 Input：40px / 32px / 28px / 24px。

附加尺寸（右侧步进器区域，全局标准）：

| 项目 | 标准值 |
|---|---:|
| 步进器区域宽 | 16px，紧贴输入框右侧（距右边框 1px），上下贯穿输入框全高（`top: 0; bottom: 0`，不留缝） |
| 区域左分割线 | 1px solid `--color-neutral-4`（分隔值区与步进区） |
| 上/下箭头块 | 各占区域一半（flex: 1），中间横向分割线 1px solid `--color-neutral-4` |
| 步进图标 | 8px x 8px（`--color-neutral-6`，hover 主色），上箭头上移 1px / 下箭头下移 1px 视觉居中 |
| 输入框让位 | `padding-right: 20px` 预留步进区 |

实现注意：

- 步进区域高度必须与输入框**完全一致**（贯穿上下边框）——若用垂直居中定位且高度只有内容高，分割线上下会露出缝隙。
- 像素列宽/步进区域不要反向参与容器尺寸计算，避免「容器缩、内容不缩」的死锁。
- 参考实现：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/create-cluster.html` 的 `.param-stepper` / `.stepper-btns`（含步进逻辑：解析数字部分 ±1 并保留单位后缀，如 5000ms → 5001ms）。

使用规则：

- 必须设置合理的 `min` / `max`。
- 小数输入需设置 `precision` 和 `step`。
- 容量类字段建议展示单位，例如 GB、TB、核。
- 不建议用普通 Input 输入纯数字配置。
- 高风险数字项变更需配合确认。

内部产品场景：

| 场景 | 建议 |
|---|---|
| CPU 核数 | InputNumber，step 为 1 |
| 内存 / 磁盘 | InputNumber + 单位选择 |
| 端口 | InputNumber，限制 1-65535 |
| 告警阈值 | InputNumber，展示单位和范围 |

### 4.3 Mentions 提及

用于在文本输入中提及用户、角色、资源或变量。

尺寸同 Input：40px / 32px / 28px / 24px。

弹层建议：

| 项目 | 建议值 |
|---|---:|
| 选项高度 | 32px |
| 弹层最大高度 | 250px |
| 选项字号 | 14px |

使用规则：

- 默认触发字符为 `@`。
- 远程搜索需加防抖。
- 无匹配结果时展示 Empty 状态。
- 选项应展示可识别信息，例如姓名 + 邮箱、资源名 + 类型。

## 5. 选择输入

### 5.1 Select 选择器

用于从一组平级选项中选择单项或多项。

尺寸：

| 尺寸 | 高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

选项规则：

| 参数 | 建议值 |
|---|---:|
| 选项高度 | 32px |
| 选项字号 | 14px |
| 多选标签高度 | 24px 默认，32px 大尺寸，16px 小尺寸 |

**下拉箭头（全局标准）**：

| 参数 | 建议值 |
|---|---:|
| 图标 | IconPark `1273585`（下拉展开，theme 模式跟随文字色） |
| 尺寸 | 12px x 12px |
| 位置 | 距触发框**右侧 10px**、垂直居中（`top: 50%` + `translateY(-50%)`） |
| 默认颜色 | `--color-neutral-6` |
| 展开态 | 旋转 180°（transform 需**保留** `translateY(-50%)`，写作 `translateY(-50%) rotate(180deg)`） |

> 实现注意：旋转规则若单独写成 `transform: rotate(180deg)` 会丢失垂直居中的 `translateY` 偏移（同选择器后置规则覆盖），箭头会上下不居中——两条 transform 必须写在同一条声明里。所有下拉类组件（Select、多选标签选择框、级联等）的箭头均按此标准执行。

使用规则：

- 选项数量少且固定时使用 Select。
- 选项超过 10 项建议开启搜索。
- 多选时使用 `maxTagCount` 控制标签数量。
- 选项为空时展示 Empty。
- 远程加载时展示 Loading。

**选项浮层（dropdown）定位跟随规则（全局，适用于所有下拉类组件）**：

- 选项框打开期间，**窗口 resize 与任何滚动容器的滚动都必须重定位**，保持与触发框左对齐、同宽、贴其下方——否则触发框随布局移动/缩放后，选项框保持打开时刻的快照，出现错位或宽度脱节。
- JS 定位的浮层（fixed / 移挂浮层）：监听 `window resize` + 相关滚动容器 `scroll`，重跑同一个定位函数（**定位函数是 top/left/width/max-height 的单一来源**，打开与跟随共用，禁止两处各写一份）。
- 纯 CSS 定位的浮层（absolute 于锚点，如 `top: calc(100% + 4px)`）：随锚点自动跟随，无需监听。
- 选项框置于滚动容器**之内**时注意：容器 `overflow-x: auto` 会隐式把纵向也变为裁剪（`visible` 计算为 `auto`）——展开的选项框会撑出寄生滚动条并被裁剪。此时应将选项框移挂到滚动层内、定位坐标系一致的外层容器（实现样例：`design-md/woqu/prototypes/odm/ob-cluster/param-template/param-template.html` 抽屉表格内嵌下拉的「移挂 drawer-body 层」方案，22 号 §3.4）。

数据库产品场景：

| 场景 | 建议 |
|---|---|
| 数据库类型 | Select |
| 版本选择 | Select + 搜索 |
| 运行状态筛选 | Select |
| 多标签筛选 | Select multiple |

### 5.2 AutoComplete 自动完成

用于用户输入时提供联想建议，适合半自由输入。

尺寸统一为：

| 尺寸 | 高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

使用规则：

- 允许用户输入不在建议列表中的内容时使用 AutoComplete。
- 如果必须从固定选项中选择，应使用 Select。
- 远程搜索需防抖。
- 建议列表不宜过长，超过 8 项应滚动。

内部产品场景：

| 场景 | 建议 |
|---|---|
| 主机名联想 | AutoComplete |
| 标签输入 | AutoComplete |
| 用户 / 负责人搜索 | AutoComplete 或 Mentions |

### 5.3 Cascader 级联选择器

用于选择具有父子层级关系的数据。

尺寸统一为：

| 尺寸 | 高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

使用规则：

- 地域 / 可用区 / 机房等层级选择使用 Cascader。
- 层级超过 4 级时应谨慎使用，优先考虑 TreeSelect。
- 支持搜索时需明确搜索范围。
- 可选择父级还是只能选择叶子节点，需要在产品内统一。

### 5.4 TreeSelect 树选择

用于从树形结构中选择单项或多项。

尺寸统一为 40px / 32px / 28px / 24px。

树节点规则：

| 项目 | 建议值 |
|---|---:|
| 节点标题高度 | 24px |
| 子节点缩进 | 24px |
| 展开 / 收起图标宽度 | 24px |
| 复选框尺寸 | 16px |

使用规则：

- 组织、资源组、集群树、租户树适合 TreeSelect。
- 节点较多时必须支持搜索。
- 多选时应说明父子联动关系。
- 选中项较多时使用标签折叠。

### 5.5 Transfer 穿梭框

用于在两个列表之间批量移动选项。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 顶部标题高度 | 40px |
| 列表项高度 | 32px |
| 列表项纵向内边距 | 5px |
| 操作按钮尺寸 | 28px x 28px |
| 操作按钮间距 | 8px |
| 搜索框高度 | 32px |

使用规则：

- 适合批量选择主机、实例、用户、权限。
- 左右列表标题必须明确。
- 列表项数量多时必须支持搜索。
- 已选数量和总数应清晰展示。
- 不适合层级复杂的数据，层级复杂时优先 TreeSelect。

### 5.6 多选筛选下拉 Multi-select Filter Dropdown

用于列表页表头筛选、filter-bar 筛选区中需要"多选 + 显式提交"的场景。它把 Select、Checkbox、操作按钮组合成一个复合下拉，让用户先勾选多个候选值，再通过 `确定` 显式应用，避免每次勾选都触发请求。

与普通 Select multiple 的核心差异：

| 维度 | Select multiple | 多选筛选下拉 |
|---|---|---|
| 选项展示 | 标签（Tag）形式回显在触发器内 | 触发器显示「全部 X」/ 单项名 / 「已选 N 项」 |
| 提交时机 | 每次勾选立即生效 | 必须点击 `确定` 才生效 |
| 关闭行为 | 选完即关 | 勾选不关，`确定` / 点击外部才关 |
| 操作区 | 无 | 底部固定 `重置` + `确定` |
| 重置能力 | 需手动逐项取消 | 一键清空 |

结构规则：

- **下拉分两个区域**：选项区域（可滚动）+ 操作区域（固定底部）。两个区域是兄弟节点，操作区域绝不能跟着选项一起滚动。
- **选项区域** `.select-options` 用 `overflow-y: auto; flex: 1 1 auto; min-height: 0`，确保超出时仅此区域滚动。
- **操作区域** `.select-dropdown-footer` 用 `flex-shrink: 0` 固定在底部，顶部 `border-top: 1px solid var(--color-neutral-3)` 作为分割线。
- **整体 `.select-dropdown`** 不写 `overflow`，改用 `flex-direction: column` 让两区域垂直布局。
- 整体 `max-height` 建议 320px，超出后由选项区域自行滚动。

选项规则：

| 项目 | 值 | 说明 |
|---|---|---|
| 选项高度 | 32px | 同 Dropdown 默认 |
| 选项水平内边距 | 12px | 同 Dropdown 菜单项 |
| 选项字号 | 14px | 同默认正文 |
| Checkbox 尺寸 | 16px × 16px | 4px 圆角 |
| Checkbox 与文字间距 | 8px | 对应 `spacing.xs` |
| 选中项背景 | `--color-primary-1` | 浅蓝底，区分已选 |
| 选中项文字 | `--color-primary-5` | 主色，字重 500 |
| 选项 hover 背景 | `--color-neutral-2` | 同普通菜单项 |

Checkbox 使用视觉占位（`<span class="checkbox">`）而非真实 `<input>`，由父级 `.select-option.selected` 类驱动样式，避免点击事件冒泡到 option 处理器。

操作区域规则：

| 元素 | 默认样式 | 交互样式 |
|---|---|---|
| `重置` 按钮 | 高度 24px，无边框，文字色 `--color-neutral-4` | 有选中项时文字变 `--color-primary-5`，hover 加深为 `--color-primary-4` |
| `确定` 按钮 | 高度 24px，主色背景 `--color-primary-5`，白色文字 | hover 背景 `--color-primary-3` |
| 按钮宽度 | 文字自身宽度 + `padding: 0 8px`，不使用 `flex: 1` 等分 | — |
| 按钮排列 | `重置` 靠左、`确定` 靠右 | footer 用 `justify-content: space-between` |
| 2 字按钮字间距 | 应用 `.char-2` 类（参考 [03-General.md § 2.7](./03-General.md#27-按钮文字排版规则)） | `重 置`、`确 定` |

`重置` 按钮默认使用 `--color-neutral-4`（弱化色）表示"当前不可点 / 无意义"，一旦用户勾选了任意选项，颜色应切换为 `--color-primary-5`，提示"现在可以点击"。

触发器文字回显规则：

| 选中数量 | 触发器显示 | 示例 |
|---:|---|---|
| 0 | 默认占位文案（`全部状态` / `全部地域`） | `全部状态` |
| 1 | 直接显示该项名称 | `运行中` |
| ≥ 2 | `已选 N 项` | `已选 3 项` |

`dataset.value` 存储逗号分隔的值（如 `running,creating`），便于现有的 `applyFilters` 直接消费。

交互规则：

- **点击选项**：toggle `selected` 类，**不关闭下拉**，立即更新触发器文字。
- **点击 `重置`**：清除所有 `selected` 类，触发器文字回到默认占位，**不关闭下拉**。
- **点击 `确定`**：关闭下拉。筛选应用时机由业务决定（可在此触发 `applyFilters`，也可不触发）。
- **点击下拉外部**：关闭下拉（由全局 `document.click` 监听处理），不自动应用未确认的选择。
- **支持 `Esc` 关闭**（可选增强）。

DOM 结构参考：

```html
<div class="custom-select multi">
  <button class="select-trigger">
    <span class="select-text">全部状态</span>
    <span class="select-arrow"></span>
  </button>
  <div class="select-dropdown">
    <div class="select-options">
      <div class="select-option" data-value="running">
        <span class="checkbox"></span>
        <span class="opt-label">运行中</span>
      </div>
      <!-- 更多选项 -->
    </div>
    <div class="select-dropdown-footer">
      <button class="select-footer-btn select-footer-reset">重置</button>
      <button class="select-footer-btn select-footer-confirm">确定</button>
    </div>
  </div>
</div>
```

适用场景：

- 列表页表头筛选：状态、类型、标签等多选维度。
- filter-bar 中需要"先选后查"的筛选项（避免每次勾选都触发请求）。
- 表格行操作中"更多"菜单的多选设置（少见，按需）。

不建议使用：

- 单选场景：直接用 Select。
- 选项极少（≤ 3 项）：直接平铺为 Checkbox 组或 Tab，不藏在下拉里。
- 选项层级复杂：使用 TreeSelect 多选。

## 6. 日期时间

### 6.1 DatePicker 日期选择框

用于选择日期、日期范围或日期时间。

尺寸统一为：

| 尺寸 | 高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

面板尺寸：

| 项目 | 建议值 |
|---|---:|
| 日期单元格 | 36px x 24px |
| 时间单元格高度 | 28px |
| 时间列高度 | 224px |
| 年份面板单元格高度 | 66px |

使用规则：

- 时间范围筛选优先使用 RangePicker。
- 日志、告警、事件类页面应提供快捷时间范围。
- 日期格式应在同一产品内统一。
- 有时区影响的场景必须明确时区。

推荐快捷项：

- 最近 1 小时
- 最近 24 小时
- 最近 7 天
- 最近 30 天

### 6.2 TimePicker 时间选择器

用于选择具体时间或时间范围。

尺寸统一为 40px / 32px / 28px / 24px。

| 项目 | 建议值 |
|---|---:|
| 时间单元格高度 | 28px |
| 时间列高度 | 224px |
| 输入框默认高度 | 32px |

使用规则：

- 定时任务、备份窗口、维护窗口适合 TimePicker。
- 秒级配置不常用时不展示秒。
- 预约 / 定时场景默认滚动即选，不强制确认。
- 涉及时区时必须展示时区信息。

### 6.3 时间范围选择器（自定义时间选择器）

2026-11-27 定稿：**带快捷预设的日期时间范围选择组件**，交互参考 OCP `ob-date-ranger-dropdown-picker`，配色/投影取 Woqu 体系。用于监控/性能类页面的时间范围筛选（筛选卡、抽屉工具行等）。参考实现：`prototypes/odm/overview/overview.html` 的 `.df-ranger` + `setupRangerCalendar()`。

**① 触发器（时间范围输入区）**：一体描边框 **34 高 / radius 6**，内部 = 快捷标签（`#e2e8f3` 底 / radius 4 / 22 高 / 文字 `#5c6b8a` 14px，显示当前生效模式名）+ 起始时间 + `→` 分隔（16×16 `#c1cbe0`）+ 结束时间（格式 `2026年11月26日 12:57:00`）+ 右侧日历图标 14 N6；整体占满宿主列宽；**悬停/聚焦任意部位（含快捷标签）整体描边框转主色**。

**② 统一选择面板**（点快捷标签 / 时间文本 / 日历图标弹出）：总宽 **437** = 外边距 4 + 左预设列 **128** + 4 + 竖分割线 1 + 8 + 右列 288 + 4；白底 / radius 6 / `--shadow-2-down`。

左列「最近时间」预设（9 项 32 高 14px，hover N2，当前模式主色高亮）：
近 5 分钟 / 近 10 分钟 / 近 30 分钟 / 近 1 小时 / 近 3 小时 / 近 6 小时 / 今天 / 近 3 天 / 近 7 天

右列自上而下：

| 区块 | 规格 |
|---|---|
| 日期时间输入区 | 2×2 格（**轨道固定 128 + 列距 12 + 对称内边距 8**）；标签 开始日期 / 开始时间 / 结束日期 / 结束时间（14px/22px N10、宽 128、下距 8）；输入 **128×32** 描边、倒角 6、padding 0 12、值居左；placeholder「请选择日期 / 请选择时间」，值 `2026-11-27` / `09:50:30` |
| 日历 | 头部 41 高 `« ‹ 2026年11月 › »`（年/月切换，箭头 `#8592ad`）；周表头 **一~日**（周一首列）+ 6×7 格 36；今日主色字（仅本月）、区间内 P1 底、端点主色底白字、非本月 N4 置灰不可点 |
| 时间选择组件 | 点开始/结束时间输入弹出 176 宽三列（时 24 / 分 60 / 秒 60），32 高项、hover N2、当前值主色+P1 底、打开滚动定位到当前值、**列滚动条 6px**；选值即时更新输入与待提交区间 |
| 底部按钮行 | 横分割线 1 N3 + **取消 / 确定**（24 高、右对齐、间距 7、2 字字距 2px，default/primary） |

**③ 交互语义（准提交）**：

| 操作 | 行为 |
|---|---|
| 点预设 | now-N 起止（今天 = 当日 00:00:00 → now）**立即生效** + 标签改预设名 + 收起 |
| 选日期 / 改日期时间输入 / 时间列选值 | 只改**待提交区间**（面板保持打开；两段式起始→结束；日期输入改月份联动日历；非法输入回退） |
| 确定 | 提交待提交区间 → 起止回填 + 标签转「自定义」+ 收起 |
| 取消 | 丢弃待提交 → 原区间不变 + 收起 |
| 边界 | 结束早于起始自动顺延（起始侧重选时结束顺延次日）或交换；Esc / 点面板外收起（等同取消） |

**④ 实现注意（坑）**：

- 输入区网格**勿用 1fr 均分**——右列 288 减 padding 后均分会得 132，超出输入宽 128；用固定轨道 128px；
- 时间列滚动条 6px 需 `::-webkit-scrollbar` 伪类，而全局 `*` 同时设了 `scrollbar-width` 与 `scrollbar-color`，容器必须**两者都重置 auto** 才生效（只重置 width 无效，陷阱 18）；
- 标签文字 `#5c6b8a`、分隔箭头 `#c1cbe0`、日历头部箭头 `#8592ad` 为照稿值（非色阶 token）。

## 7. 勾选与开关

### 7.1 Checkbox 复选框

用于多选，或单项勾选确认。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 复选框尺寸 | 16px x 16px |
| 倒角 | 3px |
| 边框 | 1px solid `--color-neutral-4`，底色白 |
| 文案字号 | 14px |
| 图标与文案间距 | 8px |
| 纵向选项间距 | 8px |

视觉状态：

| 状态 | 表现 |
|---|---|
| 默认 | 白底 + N4 边框 |
| hover | 边框切换主色 P5 |
| 选中 | 背景 P5 + 边框 P5 + 白色对勾（4px x 8px，线宽 2px，旋转 45°） |

使用规则：

- 多项可同时选择时使用 Checkbox。
- 全选状态应支持 indeterminate。
- 危险确认项可使用 Checkbox，但文案必须明确。
- 选项超过 7 个时建议纵向排列或分组。
- **禁止浏览器原生渲染**：checkbox 必须用 `appearance: none` 重绘，否则尺寸（原生约 13px）、倒角、与文字的视觉间距均不可控。
- **选择器必须同时覆盖 `input[type="radio"]` 与 `input[type="checkbox"]`**：同一 label 容器（如 `.radio-item`）内可能混用两种控件，只写 radio 会让 checkbox 落入原生样式盲区（教训来自「启动强密码」勾选框）。

参考实现（全局标准，示例选择器为 `.radio-item` 容器，其他容器同参）：

```css
.radio-item input[type="checkbox"] {
  -webkit-appearance: none; appearance: none;
  width: 16px; height: 16px; margin: 0;
  border: 1px solid var(--color-neutral-4); border-radius: 3px;
  background: #fff; cursor: pointer; position: relative;
  transition: all .15s ease; flex-shrink: 0;
}
.radio-item input[type="checkbox"]:hover { border-color: var(--color-primary-5); }
.radio-item input[type="checkbox"]:checked { border-color: var(--color-primary-5); background: var(--color-primary-5); }
.radio-item input[type="checkbox"]:checked::after {
  content: ''; position: absolute; left: 4px; top: 1px;
  width: 4px; height: 8px;
  border: solid #fff; border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
```

### 7.2 Radio 单选框

用于从互斥选项中选择一项。

尺寸：

| 尺寸 | 控件高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

使用规则：

- 选项互斥且数量少于 5 个时使用 Radio。
- 选项较多时使用 Select。
- 重要配置项需要配合说明文案。
- 按钮样式 Radio 适合工具条或模式切换。

### 7.3 Switch 开关

用于表达即时生效的二元状态。

尺寸：

| 参数 | Default | Small |
|---|---:|---:|
| 开关最小宽度 | 44px | 28px |
| 开关高度 | 22px | 16px |
| 滑块尺寸 | 18px | 12px |
| 内容最大间距 | 24px | 18px |

使用规则：

- Switch 只用于开启 / 关闭。
- 不用于三态或复杂选择。
- 高风险开关需要二次确认。
- 异步操作时使用 Loading，避免重复点击。
- 表单紧凑场景可使用 Small，但点击区域不小于 44px。

## 8. 高级输入

### 8.1 Slider 滑动输入条

用于在连续范围内选择数值。

使用规则：

- 适合阈值、百分比、容量比例等可视化调节。
- 需要精确输入时，应搭配 InputNumber。
- 必须展示最小值、最大值或关键刻度。
- 不适合输入非常精确的大范围数值。

### 8.2 Rate 评分

用于评分或满意度反馈，不作为核心配置组件。

尺寸统一：

| 尺寸 | 图标尺寸 |
|---|---:|
| Large | 24px |
| Middle / Default | 20px |
| Small | 16px |
| Mini | 14px |

使用规则：

- 内部管理系统中谨慎使用。
- 如需精确评分，支持半星并搭配文字说明。
- 不用于数据库配置、权限或资源选择。

### 8.3 ColorPicker 颜色选择器

用于选择颜色值，适合主题、标签、图表配色等场景。

尺寸统一为：

| 尺寸 | 触发器高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

使用规则：

- 主题配置、标签颜色、图表颜色可使用 ColorPicker。
- 需要支持 HEX / RGB / HSB 时，应明确格式。
- 关键品牌色不建议让用户自由修改。
- 修改后即时生效还是确认后生效，需要产品内统一。

### 8.4 Upload 上传

用于上传文件、证书、License、配置包、脚本等。

尺寸统一为：

| 尺寸 | 按钮高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

文件列表：

| 项目 | 建议值 |
|---|---:|
| 文件列表项高度 | 约 32px |
| 文件列表项间距 | 8px |
| 图片卡片 | 104px x 104px |

使用规则：

- 上传前必须说明文件类型、大小限制和数量限制。
- 上传失败应明确原因，并允许重试。
- 高风险文件如证书、License、配置包应展示校验状态。
- 图片上传使用 `picture` 或 `picture-card`。
- 配置文件上传后建议展示文件名、大小、上传状态。

## 9. 表单组织

### 9.1 Form 表单

Form 用于组织输入控件、校验规则和提交行为。

控件尺寸：

| 尺寸 | 高度 |
|---|---:|
| Large | 40px |
| Middle / Default | 32px |
| Small | 28px |
| Mini | 24px |

表单间距：

| 模式 | 间距 |
|---|---:|
| 常规模式 | 24px |
| 紧凑模式 | 16px |
| 松散模式 | 32px |

布局建议：

| 场景 | 建议 |
|---|---|
| 简单表单 | 垂直布局 |
| 配置型表单 | 标签左对齐或顶部对齐 |
| 大型复杂表单 | 分组 + 栅格布局 |
| 流程表单 | Steps + Form |
| 弹窗表单 | Middle / Default，必要时 Small |

标签建议：

- 常规标签宽度：96px。
- 配置项较长时：120px。
- 多语言或长字段场景使用顶部标签。
- 必填项标识与校验提示保持一致。

校验规则：

- 提交前必须校验必填项。
- 失焦校验适合名称、IP、端口等字段。
- 实时校验适合格式、长度、范围限制。
- 错误提示应靠近字段展示。

**字段下方提示词（Hint）全局标准**：

| 参数 | 标准值 |
|---|---:|
| 位置 | 字段输入框正下方，宽度随字段容器 100% |
| 与输入框间距 | margin-top 4px |
| 字号 | 14px |
| 颜色 | `--color-neutral-6` |

- 典型内容：推荐值、最大值、取值说明等**常态辅助文案**（如「推荐值：CPUs/observer个数(N)」「最大值：(85%/*OS总内存-8)/N-8」）。
- 与校验错误区分：Hint 是常态展示的辅助信息（N6 灰），校验错误使用 error 色并紧跟字段。
- 参考实现：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/create-cluster.html` 的 `.ob-hint`（OB Server规格设置等字段）。

### 9.2 Filter 筛选器

Filter 用于数据列表、表格、日志和告警页面的查询条件组织。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 筛选按钮高度 | 28px |
| 筛选按钮内边距 | 4px 12px |
| 默认输入控件 | 32px |
| Small 输入控件 | 28px |
| Mini 输入控件 | 24px |
| Checkbox 图标 | 16px x 16px |
| Switch 开关 | 28px x 16px |

使用规则：

- 默认展示 3 - 5 个高频筛选项。
- 低频筛选项放入“更多筛选”。
- 必须提供“重置”。
- 查询和重置按钮位置在同一产品内保持一致。
- 筛选区与表格之间保持 16px 间距。
- 时间筛选应提供快捷项。
- 需要多选 + 显式提交的筛选项（如状态、标签），使用 [多选筛选下拉（§ 5.6）](#56-多选筛选下拉-multi-select-filter-dropdown)，避免每次勾选都触发请求。
- **筛选区标题与 Tab 名称一致（全局规则）**：当 Filter 位于 Tab 导航（`tab-nav`）下方时，筛选区标题（`.filter-bar-title`）文案必须与当前激活的 `tab-item` 名称保持一致，作为该 Tab 内容区的名称标识。切换 Tab 时标题随激活项同步更新。例如「集群列表」Tab 下标题为「集群列表」，「列表效果展示」Tab 下标题为「列表效果展示」。每个 Tab 各自维护自己的 Filter 实例与状态时，标题也应各自独立、互不影响。

数据库产品常见筛选项：

| 场景 | 推荐筛选 |
|---|---|
| 集群列表 | 状态、数据库类型、版本、地域、创建时间 |
| 告警列表 | 告警级别、状态、对象、时间范围 |
| 任务列表 | 任务类型、执行状态、发起人、时间范围 |
| 日志列表 | 关键字、级别、来源、时间范围 |

### 9.3 筛选卡（Filter Card）

2026-11-27 定稿：**通用卡片式筛选模块**，用于抽屉/面板、列表等场景的查询条件组织。与 §9.2 Filter（filter-bar 表单条，带查询/重置按钮）的区别：筛选卡以白卡容器承载、label 与控件同行、**即时生效语义**（无查询/重置按钮，或随宿主容器统一提交）。首个实例：概览页下钻抽屉（design `261105ODM` 0:1780「02数据筛选」）。

**容器**：

| 项目 | 值 |
|---|---|
| 容器 | 白卡 / `--radius-lg`（8）/ 无描边无阴影（由宿主页面分层） |
| 外边距 | 随宿主（抽屉内 24；列表顶部场景上下 16~24） |
| 内边距 | **固定 24** |
| 行间距 | **24**（多行筛选时） |
| 行结构 | 行内网格 **2 / 3 / 4 列均分**（列距 24，`repeat(N, minmax(0,1fr))`）；单字段行占满整行 |
| 字段结构 | label **固定宽 116**（N10 14px，右对齐排版按句式）+ 与控件间距 **4** + 控件占满剩余列宽 |

**控件形态**（32 高，描边输入框形态，05 §5 系）：

| 类型 | 形态 |
|---|---|
| 单选筛选 | 描边下拉框：值 + 右侧 caret（**IconPark `1273585` 14×14 N6**，hover/open 描边主色、caret 旋转 180°）；面板照 OCP `alarm/rule/new` 告警分类 ant-select 实测——白底 / **radius 8** / 三层阴影 `0 6px 16px 0 rgba(54,69,99,.08) + 0 3px 6px -4px rgba(54,69,99,.12) + 0 9px 28px 8px rgba(54,69,99,.05)` / padding 4 / **面板宽 = 控件等宽**；选项 **32 高、padding 5 12、radius 4、14px N10、hover `#f3f6fc`**、选中 = 主色 500 字重 + `#f3f6fc` 底 + **右侧主色勾选 icon**（CSS 对勾），点击回填 |
| 多选筛选 | 面板同单选规格（`data-multi="true"` 区分）；**点选项 = 勾选/取消切换，面板保持打开**（点外 / Esc / 再点 caret 收起）；选中值以 **tag 回显**（**24 高、N1 底 + N3 描边** / radius 4 / padding 0 6，输入 `padding-left 4`；**✕ = IconPark `1290295` 12×12 N5**，hover 转 N10，可删且与面板勾选**双向同步**）；**超宽折叠**（照 `ant-select-selection-overflow`）：tag 超出输入宽时逐档摘除，末尾以 **tag 形态「+ N」**收口（无 ✕，`title` 提示隐藏项列表，极端退化为仅「+N」） |
| 时间筛选 | **时间范围选择器（自定义时间选择器）**：一体描边触发器（34 高 + 快捷标签 + 起止时间 + 日历图标，悬停整框转主色）+ 统一选择面板（快捷预设 / 日期时间输入 / 日历 / 时间选择组件 / 取消确定，准提交语义），完整规格见 **§6.3** |

**label 对齐**：固定宽 116 内**右对齐**（与控件值起始缘对齐）。

**使用规则**：

- 字段 label 统一「XX选择：/选择时间：」句式，N10 14px，固定宽 116 内右对齐排版；
- 控件占满所在列宽（列宽由行内列数均分决定，不设独立最小宽）；
- 卡内行数超过 2 行时低频项收纳进「更多筛选」（同 §9.2）；
- 参考实现：`prototypes/odm/overview/overview.html` 的 `.drill-filter`（抽屉内形态，`.df-row.cols-2/3/4` 列数修饰类）。

## 10. 公司内部产品场景速查

| 场景 | 推荐组件 |
|---|---|
| 集群名称、实例名称 | Input |
| CPU、内存、磁盘容量 | InputNumber |
| 数据库类型、版本 | Select |
| 地域、机房、集群层级 | Cascader / TreeSelect |
| 时间范围筛选 | DatePicker RangePicker；监控/性能类页面用 **§6.3 时间范围选择器**（带快捷预设） |
| 定时任务 | TimePicker / DatePicker |
| 标签、负责人、用户 | AutoComplete / Mentions |
| 批量选择主机或实例 | Transfer |
| 高危配置开关 | Switch + 二次确认 |
| 上传 License、证书、配置文件 | Upload |
| 表格筛选区 | Filter |
| 创建 / 编辑资源 | Form |

## 11. 开发实现说明

### 11.1 组件来源表达

规范正文不直接绑定底层组件库。开发实现可基于公司内部组件库封装，例如：

```tsx
import {
  Input,
  Select,
  DatePicker,
  Form,
  Upload,
} from '@woqu/design';
```

如果项目当前仍直接使用 Ant Design、OceanBase Design 或其他底层组件库，应在项目开发说明中单独标注，不写入设计规范正文。

### 11.2 尺寸 API 映射

| 规范尺寸 | 高度 | API 建议 |
|---|---:|---|
| Large | 40px | `size="large"` |
| Middle / Default | 32px | `size="middle"` |
| Small | 28px | `size="small"` |
| Mini | 24px | `size="mini"` 或内部扩展 |

如果底层组件不支持 `mini`，应由内部组件库通过 Token 或样式扩展实现，不建议业务页面自行覆盖样式。

### 11.3 代码示例

表单示例：

```tsx
<Form layout="vertical" size="middle">
  <Form.Item
    label="集群名称"
    name="clusterName"
    rules={[{ required: true, message: '请输入集群名称' }]}
  >
    <Input placeholder="请输入集群名称" maxLength={64} showCount />
  </Form.Item>

  <Form.Item label="数据库类型" name="dbType">
    <Select
      options={[
        { label: 'OceanBase', value: 'oceanbase' },
        { label: 'MySQL', value: 'mysql' },
      ]}
    />
  </Form.Item>
</Form>
```

筛选器示例：

```tsx
<Filter size="middle">
  <Input placeholder="搜索集群名称" />
  <Select placeholder="状态" options={statusOptions} />
  <DatePicker.RangePicker presets={timePresets} />
  <Button type="primary">查询</Button>
  <Button>重置</Button>
</Filter>
```

上传示例：

```tsx
<Upload
  accept=".lic,.pem,.json,.yaml"
  maxCount={1}
  beforeUpload={validateFile}
>
  <Button>上传文件</Button>
</Upload>
```

## 12. 参考来源

A 文档中的外部参考可作为设计和开发追溯资料，但不逐组件重复放入正文。统一参考来源如下：

- OceanBase Design
- Ant Design
- Arco Design

## 13. 总结

数据录入组件规范应服务于内部产品的高频配置、筛选、校验和提交场景。整合后的文档以 B 的中文结构为主，保留 A 的完整组件覆盖，并统一为 `40px / 32px / 28px / 24px` 尺寸体系。

落地时应遵循：

- Large 为 40px。
- Middle / Default 为 32px。
- Small 为 28px。
- Mini 为 24px。
- 组件 API 中使用 `middle`，不使用 `medium`。
- Form、Filter、Input、Select、DatePicker、Upload 是内部产品重点组件。
- 外部参考资料统一放到文末，不在每个组件中重复出现。

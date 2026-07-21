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
- 限制长度时使用 `maxLength`，并建议展示字数统计。

内部产品场景：

| 场景 | 建议 |
|---|---|
| 集群名称 | Middle / Default，配合命名规则校验 |
| 主机地址 / IP | Middle / Default，提供格式校验 |
| 备注描述 | TextArea，限制最大字数 |
| 表格行内编辑 | Small |
| 极紧凑筛选项 | Mini |

### 4.2 InputNumber 数字输入框

用于输入 CPU、内存、磁盘、端口、阈值、数量等数字。

尺寸同 Input：40px / 32px / 28px / 24px。

附加尺寸：

| 项目 | 建议值 |
|---|---:|
| 步进按钮宽度 | 32px |
| 步进图标 | 12px x 12px |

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

使用规则：

- 选项数量少且固定时使用 Select。
- 选项超过 10 项建议开启搜索。
- 多选时使用 `maxTagCount` 控制标签数量。
- 选项为空时展示 Empty。
- 远程加载时展示 Loading。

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

面板规则：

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

## 7. 勾选与开关

### 7.1 Checkbox 复选框

用于多选，或单项勾选确认。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 复选框尺寸 | 16px x 16px |
| 文案字号 | 14px |
| 图标与文案间距 | 8px |
| 纵向选项间距 | 8px |

使用规则：

- 多项可同时选择时使用 Checkbox。
- 全选状态应支持 indeterminate。
- 危险确认项可使用 Checkbox，但文案必须明确。
- 选项超过 7 个时建议纵向排列或分组。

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

数据库产品常见筛选项：

| 场景 | 推荐筛选 |
|---|---|
| 集群列表 | 状态、数据库类型、版本、地域、创建时间 |
| 告警列表 | 告警级别、状态、对象、时间范围 |
| 任务列表 | 任务类型、执行状态、发起人、时间范围 |
| 日志列表 | 关键字、级别、来源、时间范围 |

## 10. 公司内部产品场景速查

| 场景 | 推荐组件 |
|---|---|
| 集群名称、实例名称 | Input |
| CPU、内存、磁盘容量 | InputNumber |
| 数据库类型、版本 | Select |
| 地域、机房、集群层级 | Cascader / TreeSelect |
| 时间范围筛选 | DatePicker RangePicker |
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

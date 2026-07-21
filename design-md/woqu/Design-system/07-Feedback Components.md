# 07 反馈组件规范

> 适用范围：公司内部数据库类产品、管理后台、运维平台、控制台、任务流、审批流、配置页面和数据安全页面。
> 整合原则：以 B 文档的中文结构和内部规范表达为主，结合 A 文档中更完整的尺寸、状态、场景边界和实现说明；去除外部组件库的直接依赖表述，统一转化为公司内部产品规范。

## 1. 文档目的

反馈组件用于在用户操作、系统状态变化、异步任务、异常风险和安全场景中提供明确反馈。内部产品通常存在高风险配置、长耗时任务、批量操作、权限控制和敏感数据展示，因此反馈组件应优先保证信息清晰、层级合理、干扰适度、状态可追踪。

本规范覆盖 11 个反馈组件：

- Alert 警告提示
- Drawer 抽屉
- Message 全局提示
- Modal 对话框
- Notification 通知提醒框
- Popconfirm 气泡确认框
- Progress 进度条
- Result 结果
- Skeleton 骨架屏
- Spin 加载中
- Watermark 水印

## 2. 通用规则

### 2.1 反馈层级

| 层级 | 组件 | 使用场景 |
|---|---|---|
| 页面内提示 | Alert | 页面状态说明、风险提示、配置引导 |
| 即时轻反馈 | Message | 保存成功、复制成功、轻量错误提示 |
| 后台通知 | Notification | 异步任务完成、告警通知、需要稍后关注的信息 |
| 轻量确认 | Popconfirm | 删除、停用、移除等单步确认 |
| 强阻断确认 | Modal | 高风险操作、复杂确认、需要补充信息的操作 |
| 上下文面板 | Drawer | 详情查看、配置编辑、不中断主页面的临时任务 |
| 加载反馈 | Spin / Skeleton / Progress | 短时等待、结构化加载、长任务进度 |
| 结果反馈 | Result | 创建成功、提交失败、无权限、异常页面 |
| 安全标识 | Watermark | 敏感数据页面、审计页面、客户数据页面 |

### 2.2 状态语义

| 状态 | 含义 | 常用组件 |
|---|---|---|
| Info | 普通信息、说明、引导 | Alert、Message、Notification、Result |
| Success | 成功完成、提交成功 | Message、Notification、Progress、Result |
| Warning | 潜在风险、需要注意 | Alert、Message、Modal、Popconfirm、Result |
| Error | 操作失败、异常、需要修复 | Alert、Message、Notification、Result |
| Loading | 加载中、处理中 | Message、Spin、Progress、Skeleton |
| Processing | 任务处理中、异步执行中 | Result、Progress |

规则：

- 不应只依赖颜色表达状态，必须配合图标或文字说明。
- 成功反馈应简短，避免阻断用户继续操作。
- 警告和错误反馈应说明原因，并尽量给出下一步操作。
- 高风险操作应使用 Modal 或 Popconfirm，不应只使用 Message 提示。
- 异步任务超过 2 秒时，应提供可感知的加载或进度反馈。

### 2.3 文案规则

- 标题应表达结论，例如“删除实例失败”，避免只写“提示”。
- 描述应说明原因、影响和下一步建议。
- 按钮文案应使用动词，例如“重新提交”“查看详情”“继续删除”。
- 同一页面不应同时出现多个同等级反馈抢占注意力。
- 错误文案不应暴露内部错误码作为主要信息，错误码可放在详情中。

## 3. 尺寸体系

### 3.1 通用尺寸

| 项目 | 建议值 |
|---|---:|
| 正文字号 | 14px |
| 辅助字号 | 12px |
| 标题字号 | 16px / 20px / 24px |
| 常规图标 | 16px |
| 强提示图标 | 24px |
| 常规圆角 | 6px |
| 小圆角 | 4px |
| 弹层遮罩 | rgba(0, 0, 0, 0.45) |

### 3.2 弹层尺寸

| 组件 | 尺寸规则 |
|---|---|
| Drawer | 560px / 720px / 880px / 1040px |
| Modal | 默认 540px，最小 380px，最大 1200px |
| Notification | 默认宽度 384px |
| Popconfirm | 宽度自适应内容，不建议固定过宽 |

### 3.3 加载尺寸

| 组件 | 尺寸规则 |
|---|---|
| Progress Line Large | 16px |
| Progress Line Default | 12px |
| Progress Line Small | 8px |
| Spin Small | 14px |
| Spin Default | 20px |
| Spin Large | 32px |
| Skeleton 标题 / 段落高度 | 16px |

## 4. 组件规范

### 4.1 Alert 警告提示

Alert 用于页面内持久、非模态的信息提示，适合展示风险提醒、配置说明、异常原因和操作引导。

类型：

| 类型 | 使用场景 |
|---|---|
| Info | 补充说明、操作引导 |
| Success | 页面内成功状态说明 |
| Warning | 潜在风险、变更影响提醒 |
| Error | 错误原因、修复建议 |

尺寸：

| 项目 | 建议值 |
|---|---:|
| 默认宽度 | 600px，可随页面布局自适应 |
| 默认内边距 | 8px 12px |
| 带标题或多行内容内边距 | 20px 24px |
| 描述文字 | 14px |
| 标题文字 | 16px |
| 强提示图标 | 24px |

使用规则：

- 页面内只保留与当前任务直接相关的 Alert。
- 重要全局公告可使用 Banner 形态，并置于页面顶部。
- 轻量嵌入说明可使用 Ghost 或 Mini 形态。
- 操作按钮最多 2 个，优先使用次级按钮或文本链接。
- 强制性风险提示不应提供关闭按钮。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 修改数据库参数前 | 使用 Warning Alert 说明影响范围 |
| 备份策略未配置 | 使用 Info Alert 引导配置 |
| 许可证即将过期 | 使用 Warning Banner |
| 任务失败原因说明 | 使用 Error Alert 并提供查看日志入口 |

### 4.2 Drawer 抽屉

Drawer 用于从页面边缘滑出的临时面板，适合承载详情查看、配置编辑、预览和辅助任务。它应保持主页面上下文，不适合承载必须强阻断的确认流程。

尺寸：

| 尺寸 | 宽度 | 使用场景 |
|---|---:|---|
| Small | 560px | 简单详情、轻量预览 |
| Middle | 720px | 常规表单、基础配置 |
| Large | 880px | 复杂表单、多区块配置 |
| Extra Large | 1040px | 复杂详情、分析面板、表格内容 |
| Bottom | 378px 高 | 底部临时面板 |

使用规则：

- 右侧滑出为默认方式，符合后台产品详情和编辑习惯。
- 表单类 Drawer 应提供明确的保存、取消操作。
- 复杂表单关闭时应提醒未保存内容。
- 多层 Drawer 应谨慎使用，避免形成复杂嵌套。
- 复杂内容建议在关闭后销毁内部状态，避免再次打开时残留旧表单数据。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 实例详情 | 720px 或 880px Drawer |
| 参数配置编辑 | 880px Drawer |
| 告警规则预览 | 560px Drawer |
| SQL 执行详情 | 1040px Drawer |

### 4.3 Message 全局提示

Message 用于操作后的轻量即时反馈，通常自动消失，不承载复杂信息。

类型：

| 类型 | 使用场景 |
|---|---|
| Success | 保存成功、复制成功 |
| Error | 操作失败、提交失败 |
| Warning | 非阻断风险提醒 |
| Info | 普通说明 |
| Loading | 短时处理中 |

尺寸：

| 项目 | 建议值 |
|---|---:|
| 内边距 | 9px 12px |
| 字号 | 14px |
| 距顶部 | 8px |
| 默认展示时长 | 3s |

使用规则：

- 文案应短，通常不超过一行。
- 不应用 Message 展示复杂错误原因。
- Loading Message 应在任务完成后更新为 Success 或 Error。
- 同一时间不应堆叠过多 Message。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 复制连接串成功 | Success Message |
| 保存筛选条件成功 | Success Message |
| 批量删除部分失败 | Error Message + 查看详情入口 |
| 正在提交配置 | Loading Message |

### 4.4 Modal 对话框

Modal 用于需要打断当前流程的确认、表单、详情和风险决策。它会阻断页面操作，应克制使用。

尺寸：

| 场景 | 建议宽度 |
|---|---:|
| 简单确认 | 380px - 520px |
| 常规表单 | 520px - 720px |
| 详情说明 | 720px - 880px |
| 复杂表格 / 多列内容 | 880px - 1200px |

使用规则：

- 标题应明确说明任务，例如“删除备份策略”。
- Footer 最多放 3 个操作按钮。
- 主按钮应对应当前最重要动作。
- 危险操作应使用危险按钮，并在正文说明影响范围。
- 表单提交时应提供确认中状态，避免重复提交。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 删除实例 | Modal，要求明确确认 |
| 批量停用账号 | Modal，说明影响范围 |
| 创建轻量规则 | Modal 表单 |
| 查看错误详情 | Modal 或 Drawer，根据是否阻断判断 |

### 4.5 Notification 通知提醒框

Notification 用于右上角等角落位置的通知提醒，适合需要用户稍后关注的信息，可包含标题、描述和操作按钮。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 宽度 | 384px |
| 垂直内边距 | 16px |
| 距视口边缘 | 24px |
| 默认展示时长 | 4.5s |
| 层级 | 高于页面内容，低于强阻断弹窗 |

使用规则：

- 需要标题和描述的信息使用 Notification，不使用 Message。
- 后台任务完成、告警触发、异步导出完成适合使用 Notification。
- 重要通知可设置为不自动关闭。
- 通知数量过多时应合并或进入消息中心。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 导出任务完成 | Notification + 下载入口 |
| 备份任务失败 | Error Notification + 查看详情 |
| 集群告警触发 | Warning Notification |
| 审批流处理完成 | Success Notification |

### 4.6 Popconfirm 气泡确认框

Popconfirm 用于贴近触发点的轻量二次确认，适合单步、低复杂度但有风险的操作。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 宽度 | 根据内容自适应 |
| 字号 | 14px |
| 标题字重 | 600 |
| 按钮间距 | 8px |
| 层级 | 高于普通浮层 |

使用规则：

- 适用于删除、移除、停用、取消绑定等单步确认。
- 不适合承载长说明、多字段输入或复杂风险确认。
- 高风险操作应使用 Modal。
- 文案应直接说明操作后果。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 删除标签 | Popconfirm |
| 移除只读账号 | Popconfirm |
| 停用告警规则 | Popconfirm |
| 删除生产实例 | Modal，不使用 Popconfirm |

### 4.7 Progress 进度条

Progress 用于展示任务完成比例，适合导入、导出、备份、恢复、升级、迁移等可量化任务。

状态：

| 状态 | 含义 |
|---|---|
| Normal | 正常执行中 |
| Active | 持续推进中 |
| Success | 已完成 |
| Exception | 执行异常 |

尺寸：

| 类型 | 建议值 |
|---|---:|
| Line Large | 16px |
| Line Default | 12px |
| Line Small | 8px |
| Circle strokeWidth | 6px |

使用规则：

- 超过 2 秒且可计算进度的任务应使用 Progress。
- 进度更新间隔不宜小于 100ms，避免视觉抖动。
- 到达 100% 后应自动转为成功状态。
- 失败时应显示异常状态，并提供失败原因或查看详情入口。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 数据导入 | Line Progress |
| 备份恢复 | Line Progress + 阶段说明 |
| 集群升级 | Progress + 当前步骤 |
| 容量使用率 | Circle 或 Dashboard Progress |

### 4.8 Result 结果

Result 用于展示流程终态或异常页面，适合任务完成、提交失败、无权限、页面不存在等场景。

状态：

| 状态 | 使用场景 |
|---|---|
| Success | 创建成功、提交成功 |
| Error | 创建失败、提交失败 |
| Info | 普通信息结果 |
| Warning | 风险提醒结果 |
| Processing | 处理中、等待审批 |
| 403 | 无权限 |
| 404 | 页面不存在 |
| 500 | 系统异常 |

尺寸：

| 项目 | 建议值 |
|---|---:|
| 图标 | 72px |
| 标题 | 24px |
| 副标题 | 14px |
| 操作区上边距 | 24px |

使用规则：

- 标题应简短表达结果，例如“实例创建成功”。
- 副标题说明后续状态或失败原因。
- 操作按钮不宜过多，通常 1-2 个。
- 处理中状态适合异步任务、审批流、导入导出。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 创建集群成功 | Success Result + 查看详情 |
| 提交审批后 | Processing Result |
| 无权限访问实例 | 403 Result |
| 任务提交失败 | Error Result + 重新提交 |

### 4.9 Skeleton 骨架屏

Skeleton 用于页面结构可预判但数据尚未返回的加载状态。它比纯 Spin 更能降低等待焦虑，适合列表、详情和卡片区域。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 标题高度 | 16px |
| 段落高度 | 16px |
| 段落上边距 | 28px |
| 圆角 | 4px |

使用规则：

- 页面结构稳定时优先使用 Skeleton。
- 表格、详情、卡片可按真实布局设置骨架。
- 加载时间很短时不必出现 Skeleton，避免闪烁。
- 不应使用 Skeleton 掩盖错误或空状态。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 实例详情加载 | Skeleton |
| 概览卡片加载 | Skeleton |
| 表格首次加载 | Skeleton 或 Spin，根据结构复杂度选择 |
| 数据为空 | Empty 状态，不使用 Skeleton |

### 4.10 Spin 加载中

Spin 用于短时等待或无法预估结构的加载状态，可用于页面、区块、按钮和弹层内容。

尺寸：

| 尺寸 | 建议值 | 使用场景 |
|---|---:|---|
| Small | 14px | 按钮内、行内区域 |
| Default | 20px | 常规区块 |
| Large | 32px | 页面级加载 |

使用规则：

- 短时等待使用 Spin，长任务应优先使用 Progress。
- 区块级加载应避免遮住整个页面。
- 页面级加载应提供遮罩，避免用户误操作。
- 加载超过 3 秒时建议补充文字说明。
- 按钮提交中应同时禁用按钮，避免重复操作。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 表格刷新 | 区块 Spin |
| 保存表单 | 按钮 Loading |
| 页面初始化 | 页面级 Spin 或 Skeleton |
| 长时间备份 | Progress，不只使用 Spin |

### 4.11 Watermark 水印

Watermark 用于敏感信息页面的可追溯标识，常用于客户数据、生产环境、审计记录和导出预览页面。

尺寸：

| 项目 | 建议值 |
|---|---:|
| 默认宽度 | 120px |
| 默认高度 | 64px |
| 默认间距 | 100px 100px |
| 默认字号 | 14px |
| 默认旋转角度 | -22deg |

使用规则：

- 水印内容应优先使用用户姓名、账号、工号、环境标识或时间。
- 敏感页面应默认启用水印。
- 弹层内容涉及敏感数据时，应继承页面水印。
- 水印不应影响主要内容阅读。
- 应提供防移除或移除监听能力，用于审计和安全场景。

内部产品示例：

| 场景 | 建议 |
|---|---|
| 生产实例详情 | 用户信息 + 环境水印 |
| SQL 查询结果 | 水印覆盖结果区 |
| 审计日志 | 水印默认开启 |
| 导出预览 | 水印随预览内容展示 |

## 5. 反馈场景建议

### 5.1 操作成功

| 场景 | 推荐组件 |
|---|---|
| 保存成功、复制成功 | Message |
| 创建流程完成 | Result |
| 异步任务完成 | Notification |

### 5.2 操作失败

| 场景 | 推荐组件 |
|---|---|
| 轻量失败 | Message |
| 页面内失败原因 | Alert |
| 任务失败且需追踪 | Notification |
| 流程终态失败 | Result |

### 5.3 风险确认

| 场景 | 推荐组件 |
|---|---|
| 单步轻量确认 | Popconfirm |
| 高风险删除、停用、回滚 | Modal |
| 修改前风险说明 | Alert |

### 5.4 加载与异步任务

| 场景 | 推荐组件 |
|---|---|
| 短时加载 | Spin |
| 结构化页面加载 | Skeleton |
| 可量化长任务 | Progress |
| 任务已提交等待处理 | Result Processing |

### 5.5 敏感数据保护

| 场景 | 推荐组件 |
|---|---|
| 敏感页面展示 | Watermark |
| 敏感操作前提醒 | Alert / Modal |
| 敏感任务完成通知 | Notification |

## 6. Token 参考

### 6.1 状态色 Token

| Token | 用途 |
|---|---|
| `color.info` | 信息提示 |
| `color.success` | 成功状态 |
| `color.warning` | 警告状态 |
| `color.error` | 错误状态 |
| `color.processing` | 处理中状态 |
| `color.text.primary` | 主文本 |
| `color.text.secondary` | 辅助文本 |
| `color.bg.mask` | 弹层遮罩 |

### 6.2 尺寸 Token

| Token | 建议值 |
|---|---:|
| `feedback.font.size` | 14px |
| `feedback.font.size.sm` | 12px |
| `feedback.icon.size` | 16px |
| `feedback.icon.size.lg` | 24px |
| `feedback.radius` | 6px |
| `feedback.radius.sm` | 4px |
| `feedback.zindex.popup` | 1060 |
| `feedback.zindex.notification` | 2050 |

### 6.3 间距 Token

| Token | 建议值 |
|---|---:|
| `feedback.padding.xs` | 4px |
| `feedback.padding.sm` | 8px |
| `feedback.padding.md` | 12px |
| `feedback.padding.lg` | 16px |
| `feedback.padding.xl` | 24px |
| `feedback.gap.sm` | 8px |
| `feedback.gap.md` | 12px |
| `feedback.gap.lg` | 16px |

## 7. 开发实现说明

- 反馈组件的状态命名应统一使用 `info`、`success`、`warning`、`error`、`loading`、`processing`。
- Message 和 Notification 应支持全局配置，包括展示位置、默认时长、最大数量和层级。
- Modal、Drawer、Popconfirm 应支持确认中状态，避免重复提交。
- Drawer 中复杂表单建议在关闭后销毁内部状态，或在重新打开时主动重置表单。
- Progress 应支持 `normal`、`active`、`success`、`exception` 状态。
- Skeleton 和 Spin 不应替代 Empty、Error、Permission 等真实状态。
- Watermark 应支持文字、图片、旋转角度、间距、字体样式和防移除监听。
- 弹层组件应处理键盘焦点、Esc 关闭、遮罩点击关闭和无障碍语义。
- 所有反馈组件应支持国际化，不应把业务文案写死在组件内部。

## 8. 参考来源

本规范基于以下两份内部整理文档整合：

- `07-Feedback Components.md`
- `07-feedback-components.md`

整合时保留 B 文档的中文结构和内部规范表达，吸收 A 文档中的尺寸、状态、组件边界和场景补充。外部设计系统内容仅作为历史参考，不作为公司内部产品规范正文依赖。

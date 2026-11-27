# Woqu Design System 文档协作指南

> 本文档是 Woqu Design System 的**协作入口**。团队所有成员在编辑任何 Design System 文档前,请先阅读本文。

---

## 1. 权威目录(Canonical)

**所有最新内容只维护在 [`design-md/woqu/Design-system/`](./)。**

| 目录 | 角色 | 编辑策略 |
|------|------|----------|
| `design-md/woqu/Design-system/` | **权威目录** | ✅ 团队在此提交改动(走 PR) |
| `design-md/moqu/Design-system/` | **历史归档** | ⚠️ 不再编辑,等待清理或删除 |

### 为什么有两个目录?

`moqu/` 是早期探索阶段的工作区,留下了三代内容混在一起:
1. 早期中文"整合版"(已被 woqu/ 取代)
2. 英文翻译草稿(部分未完成)
3. A/B 分片文件(多数为空)

`woqu/` 是整理后的清洁版本,**统一使用 UTF-8 无 BOM + CRLF 换行**,文件命名规范一致,内容已交叉引用。

---

## 2. 文件清单与状态(权威目录)

### 2.1 组件层(00–10,目录平铺)

组件怎么长、怎么交互(页内动效/页面间路径)——尺寸/状态/Token/行为,跨产品共享。页面模板层通过 § 编号引用本层,**永不复制**其内容。

> 编号分层:组件层 00–10,页面模板层 20–24(`20-page-patterns/`,从 25 续编),两段不重叠,「N 号」引用全程唯一(如「22 号 §3.4」= 抽屉页模板)。

| # | 文件 | 内容 | 状态 | Owner |
|---|------|------|------|-------|
| 00 | [00-DESIGN.md](./00-DESIGN.md) | 设计原则 | ✅ 已完成 | `@TBD` |
| 01 | [01-Foundations.md](./01-Foundations.md) | 基础样式(色彩/字体/间距/阴影) | ✅ 已完成 | `@TBD` |
| 02 | [02-Layout Guidelines.md](./02-Layout%20Guidelines.md) | 布局规范 | ✅ 已完成 | `@TBD` |
| 03 | [03-General.md](./03-General.md) | 通用组件规范 | ✅ 已完成 | `@TBD` |
| 03P | [03-GeneralProject.md](./03-GeneralProject.md) | 通用组件-项目实现说明(IconPark/Logo) | ✅ 已完成 | `@TBD` |
| 04 | [04-Navigation.md](./04-Navigation.md) | 导航组件规范 | ✅ 已完成 | `@TBD` |
| 05 | [05-Data Input Components.md](./05-Data%20Input%20Components.md) | 数据录入组件规范 | ✅ 已完成 | `@TBD` |
| 06 | [06-Data Display Components.md](./06-Data%20Display%20Components.md) | 数据展示组件规范 | ✅ 已完成 | `@TBD` |
| 07 | [07-Feedback Components.md](./07-Feedback%20Components.md) | 反馈组件规范 | ✅ 已完成 | `@TBD` |
| 08 | [08-Chart Specifications.md](./08-Chart%20Specifications.md) | 图表与统计展示(§1 统计卡片 / §2 图表引擎 ECharts[引入/映射/几何/数值轴分段] / §3 环形图 Doughnut / §4 图例,2026-11 定稿) | 🟨 编写中 | `@TBD` |
| 09 | [09-Interaction Specifications.md](./09-Interaction%20Specifications.md) | 交互规范(动效三档 / z-index 分段体系 / 浮层行为 / 焦点键盘 / 时机 / 无障碍) | ✅ 已完成 | `@TBD` |
| 10 | [10-Interaction Paths.md](./10-Interaction%20Paths.md) | 交互路径规范(页面/功能级:形态判据 / 导航入口与返回 / 跨页流转 / 路径闭环验收;09 的姊妹篇——09 管页内微观,10 管跨页宏观) | ✅ 已完成 | `@TBD` |

### 2.2 页面模板层(20–24,[20-page-patterns/](./20-page-patterns/) 子目录)

页面怎么组装——解剖结构/装配规则/反模式/验收清单,引用组件层章节号。新增页面类型在此层续编(25、26、…)。

| # | 文件 | 内容 | 状态 | Owner |
|---|------|------|------|-------|
| 20 | [20-Page Pattern - List Page.md](./20-page-patterns/20-Page%20Pattern%20-%20List%20Page.md) | 页面模板:列表页(组合层规范,引用 00–10 章节号) | ✅ 已完成 | `@TBD` |
| 21 | [21-Page Pattern - Wizard Page.md](./20-page-patterns/21-Page%20Pattern%20-%20Wizard%20Page.md) | 页面模板:步骤表单页(组合层规范,引用 00–10 章节号) | ✅ 已完成 | `@TBD` |
| 22 | [22-Page Pattern - Drawer Page.md](./20-page-patterns/22-Page%20Pattern%20-%20Drawer%20Page.md) | 页面模板:抽屉页(滑入动画/面板结构/内嵌编辑表/窗口化弹性,组件规格引用 07 §4.2) | ✅ 已完成 | `@TBD` |
| 23 | [23-Page Pattern - Confirm Page.md](./20-page-patterns/23-Page%20Pattern%20-%20Confirm%20Page.md) | 页面模板:高危操作确认页(面包屑/描述列表/只读实体表/决策开关/底部提交,组件规格引用 04 §4 / 07 §4.1 / 06 §4) | ✅ 已完成 | `@TBD` |
| 24 | [24-Page Pattern - Form Page.md](./20-page-patterns/24-Page%20Pattern%20-%20Form%20Page.md) | 页面模板:单页创建(无步骤条整页表单;分区栅格/字段级标准引用 05/吸底操作栏引用 03 §2.9/形态选择指引 §1.2;参考实现 `prototypes/odm/alert-center/create-alert-rule.html`) | ✅ 已完成 | `@TBD` |
| 25 | [25-Page Pattern - Statistics Page.md](./20-page-patterns/25-Page%20Pattern%20-%20Statistics%20Page.md) | 页面模板:统计结果展示页(概览/告警统计/硬件健康概览等同构;区块卡片堆叠/指标卡区/汇总区环形饼图与数值块/统计图表区分段Tab+折线柱状图表网格/文字态筛选触发器;参考实现 `prototypes/odm/overview/overview.html`) | ✅ 已完成 | `@TBD` |

### 2.3 无设计稿生成流程(生成描述模板体系)

已定稿的三个页面模板在文末附「附录 A:XX页生成描述模板」——新页面**无需设计稿**,按模板以文字描述即可生成:

| 页型 | 模板所在(附录 A) | 参考实现(壳层拷贝源) | 填写示例 |
|------|-------------------|----------------------|----------|
| 列表页 | [20 号附录A](./20-page-patterns/20-Page%20Pattern%20-%20List%20Page.md) | `cluster-list.html` | 附录A 内嵌「集群列表」节选 |
| 向导页 | [21 号附录A](./20-page-patterns/21-Page%20Pattern%20-%20Wizard%20Page.md) | `create-cluster.html` | 附录A 内嵌「创建集群」节选 |
| 确认页 | [23 号附录A](./20-page-patterns/23-Page%20Pattern%20-%20Confirm%20Page.md) | `remove-cluster.html` | 附录A 内嵌「移除集群」节选 |

**流程**:① 按内容形态选页型(列表 / 分步创建 / 高危确认 / 抽屉表单 22 / 单页创建 24)→ 复制对应附录 A 模板;② 逐段填写(`〔 〕`为填写位,缺省项自动走该规范默认值,只写与标准的差异);③ 末段「差异声明」显式列出与标准的偏差(缺省=无);④ 将描述交给生成会话,执行附录末统一四步流程(读规范 → 壳层拷贝参考实现 → 复用既有基建 → Playwright 冒烟)。

> 三份模板共用同一骨架(1. 页面 → 页型主体段 → 操作与反馈 → 差异声明)、同一缺省值符号(`〔缺省:…〕`)与同一类型枚举口径。22-Drawer / 24-Form 暂无附录模板,待基线沉淀后按同一骨架补齐。

其他文档:[Woqu-Design-System-开发分享.md](./Woqu-Design-System-开发分享.md) — 给开发同事的介绍文档(why & how)。

> Owner 列的 `@TBD` 请在团队分工会上填入 GitHub/GitLab 用户名。

---

## 3. 原型页面索引(prototypes/)

可交互 HTML 原型统一放在 [`design-md/woqu/prototypes/`](../prototypes/) 下,按 **产品 → 模块 → 域(Tab)** 目录组织,与 Design-system 规范层分离。模块内单页多 tab 超限时按 tab 域拆子目录(主页面=tab 名,tab 的操作页与主页面同层,见 CLAUDE.md 目录约定):

> **页面 vs 浮层落位判据**:点击操作后**内容区域列表被替换**(URL 跳转)→ 独立页面,入触发它的域目录;列表仍在、仅浮出**弹窗/抽屉/气泡**→ 内嵌宿主页面文件,永不独立成文件。

| 产品 | 模块 | 域(Tab) | 页面 | 对应页面模板 |
|------|------|----------|------|--------------|
| ODM | ob-cluster | 集群列表 | [cluster-list.html](../prototypes/odm/ob-cluster/cluster-list/cluster-list.html) | 20-List Page |
| ODM | ob-cluster | 集群列表(操作页) | [create-cluster.html](../prototypes/odm/ob-cluster/cluster-list/create-cluster.html) | 21-Wizard Page |
| ODM | ob-cluster | 集群列表(操作页) | [remove-cluster.html](../prototypes/odm/ob-cluster/cluster-list/remove-cluster.html) | 23-Confirm Page |
| ODM | alert-center | —(单页;入口=cluster-list 页头「告警」) | [create-alert-rule.html](../prototypes/odm/alert-center/create-alert-rule.html) | 24-Form Page |
| ODM | ob-cluster | 集群参数模板 | [param-template.html](../prototypes/odm/ob-cluster/param-template/param-template.html) | 20-List Page + 22-Drawer |
| ODM | ob-tenant | — | [ob-tenant.html](../prototypes/odm/ob-tenant/ob-tenant.html) | 20-List Page |
| ODM | overview | —(一级页面;入口=侧边栏「概览」) | [overview.html](../prototypes/odm/overview/overview.html) | 25-Statistics Page |

Playwright 回归套件在根级 [`scroll-test/`](../scroll-test/)(跨模块共用,不随模块归档)。

---

## 4. 历史归档清理(已完成 ✅)

`moqu/Design-system/` 下的全部 23 个 `.md` 文件已于 2026-07-21 清理完毕:

| 类别 | 数量 | 处理 |
|------|------|------|
| 中文"整合版"(已被 woqu/ 取代) | 9 | 🗑️ 删除 |
| 英文版本(无国际化计划) | 6 | 🗑️ 删除 |
| 空文件(0 字节) | 7 | 🗑️ 删除 |
| `Woqu-Design-System-开发分享.md` | 1 | 🔀 迁移至 woqu/(见上方清单) |

`moqu/Design-system/` 目录仍保留以下非 `.md` 资源(与设计文档无关,按需处理):
- `cluster-list.html` / `dashboard.html` / `database-product-list.html` — 早期 HTML 原型
- `index-entry_*.json` — 索引文件
- `*.capsule.zip` — 历史快照备份

---

## 5. 团队协作流程

### 5.1 日常编辑(异步)

1. **认领文件**:在上方表格 Owner 列填入你的用户名
2. **拉分支**:`git checkout -b docs/03-general-update-buttons`
3. **改文档**:直接编辑 woqu/ 下对应文件
4. **提 PR**:PR 描述里 @ 相关 reviewer
5. **合入**:评审通过后合入 main

### 5.2 实时协作(同步)

当 2 人以上需要**同时编辑同一段落**时:

1. 用 CollabMD 启动临时会话(参见会话开始方法)
2. **会话期间**所有改动通过 CollabMD 工具完成,不要本地编辑
3. **会话结束** → 把最终内容整理为一次 commit/PR
4. 立刻 `stop_session` 关闭隧道

> ⚠️ CollabMD 会话期间,本地文件会被协作服务器覆写,**不要同时用编辑器改本地文件**。

### 5.3 章节负责人(Owner)职责

- **收到 PR 请求时及时评审**(24 小时内回应)
- **回答他人对你章节的疑问**
- **定期校对**:章节里的链接、token 名、代码示例是否还有效
- **发现跨章节冲突时**主动联系其他 Owner

---

## 6. 待办事项

- [ ] **P0** 填写上方 Owner 表(开一次 30 分钟的分工会)
- [x] ~~删除 woqu/06-Data Display ComponentsB.md~~ ✅ 2026-07-21
- [x] ~~删除 moqu/ 下所有 0 字节空文件~~ ✅ 2026-07-21
- [x] ~~删除 moqu/ 下所有"整合版"中文文件~~ ✅ 2026-07-21
- [x] ~~删除 moqu/ 下英文版本~~ ✅ 2026-07-21
- [x] ~~迁移 `Woqu-Design-System-开发分享.md` 到 woqu/~~ ✅ 2026-07-21
- [ ] **P0** 把 `design-md/woqu/` 整个目录 `git add` 并提交,保留清理成果
- [ ] **P3** 编写 woqu/08-Chart Specifications.md
- [x] **P3** 编写 woqu/09-Interaction Specifications.md(2026-10-30 完成,含存量 z-index/时长对齐)

---

## 7. 命名与编码规范(给所有编辑者)

| 规则 | 要求 |
|------|------|
| 文件命名 | `{序号}-{章节名}.md`,序号两位数,空格用半角 |
| 原型目录 | `prototypes/<产品代号>/<模块代号>/`,两级均为小写 kebab-case(见 §3) |
| 原型页面 | `<模块动作>.html`,kebab-case,如 `create-alert-rule.html` |
| 编码 | UTF-8 **无 BOM** |
| 换行 | CRLF(Windows)/ LF(Unix)皆可,但**单文件内必须一致** |
| 标题层级 | 一级标题(`#`)仅用于文件标题,章节用 `##` |
| 交叉引用 | 用相对路径链接,例如 `[03-General](./03-General.md)` |
| Token 引用 | 一律用代码格式,例如 `colorPrimary` |

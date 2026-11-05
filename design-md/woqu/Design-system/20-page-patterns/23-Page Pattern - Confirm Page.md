# 13 页面模板规范：高危操作确认页（Confirm Page）

## 1. 文档目的与使用方法

### 1.1 定位

本文档是**页面组合层规范**，位于组件层规范（00–09）之上，定义**独立的高危操作确认页如何组装**——当破坏性操作（移除 / 解绑 / 下线）后果重大、不足以用 Modal 承载时的模式：用户跳转到专用页面，提交前**完整审阅将受影响的资源**（描述列表 + 关联实体表）。

**引用不复制原则**：组件细节（Alert 变体、表格规格、分页、Switch、面包屑）一律引用章节号，本文档只定义组合规则。组件层变更时以组件层为准。

### 1.2 适用范围

从列表行操作进入、提交前需要**整页审阅受影响资源**的破坏性 / 不可逆操作——移除集群、一体机下线、解绑存储。页面核心是**描述列表（Descriptions 块）**，辅以只读实体表和唯一决策控件。

基线实例：

- **Figma 414-16114**「01-04OB集群-移除集群」→ 实现于 `design-md/woqu/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html`；入口为 `cluster-list/cluster-list.html` 行「更多」菜单 →「移除集群」（此页之前是 toast 占位）。

### 1.3 使用方法

1. 按 §2 确认页面骨架；
2. 按 §3 逐区域组装，遵循所引用的组件规格；
3. 按 §6 Checklist 验收。

---

## 2. 页面解剖图

```
app-content（T 型壳层：header 48 + sidebar 192，02 §；padding 16 24 88——底部 88 = footer-bar 64 + 24 让位）
├─ 面包屑        12px 紧凑（04 §4.3）：父级可点击 → 返回列表，当前页 N8/500
├─ page-header   ← 返回图标 + 标题 24px/600 + 刷新图标（spin+tooltip，03 §2.4）
│                标题 = 操作名（「移除集群」），覆盖菜单名同步规则
├─ 警告条        通栏 Alert（07 §4.1 Warning 定稿）：多行档（.multi-line）、
│                4px 左侧语义条、编号多行、无关闭按钮；margin-bottom 12px
├─ 信息卡 ×N     两种卡片类型（§3.4），16px 节奏堆叠：
│   ├─ 字段展示型 基本信息卡：标题 padding-top 20、无分割线、body 顶 0；
│   │            Descriptions 栅格 4 列（label N6 / value N10，列距 32 / 行距 16）——06 §3.5
│   └─ 标准型    `.card-ruled`：标题 padding-top 16 + 通栏 1px N3 分割线，body 顶 20；
│                ├─ 实体表   只读 .data-table（thead 白底 46px），无 sticky 列，斑马纹 + pagination-bar
│                ├─ 嵌套描述   ob-block：N1 头条 46px + N3 边框内 3 列描述行（列距 32）
│                └─ 决策行     label + Switch（唯一可配置决策，如「同步移除一体机」）
└─ footer-actions 停靠 footer-bar 64px（03 §2.9）：取消 + 提交 40px，右对齐与 Card 右缘齐平
```

DOM 说明：

- 页面是**独立 HTML**（同向导页），不是列表页内的视图；入口行操作通过 `window.location.href` 跳转。
- 除决策 Switch 与底部按钮外全部**只读**——本页做审阅，不做编辑。
- 无 tab-nav、无 filter-bar：确认页不具备数据探索能力。

---

## 3. 组装规则

### 3.1 面包屑

| 规则 | 值 / 引用 |
|---|---|
| 规格 | 04 §4（14px 标准 / 12px 紧凑）；确认页用**紧凑 12px / 行高 18px**（04 §4.3），**margin-bottom 8px**（2026-11-03，处于 04 §4.6 范围内） |
| 父级 | 可点击，N6，hover 主色 → 返回列表页 |
| 当前页 | 操作名，N8 / 500，不可点击 |
| 分隔符 | `/`，N5，margin 0 8px |
| 层级 | 模块 → 列表 → 操作，≤3 级（04 §4.5） |

### 3.2 页头

| 规则 | 值 / 引用 |
|---|---|
| 返回图标 | IconPark **1524739**，16px，N8，hover 主色；点击 → 返回列表（同向导页）；**与标题间距 16px**（容器 gap 8 + `margin-right: 8px`，保持标题↔刷新 8px） |
| 标题 | 24px/32px **600** N10——固定为操作名；**覆盖侧边菜单名同步规则**（02 §2.4 适用于宿主页，不适用于操作页） |
| 刷新图标 | 1282640，14px，spin 至完成 + body 层 tooltip「刷新」（03 §2.4 交互标准） |

### 3.3 警告条

| 规则 | 值 / 引用 |
|---|---|
| 变体 | **Warning**（07 §4.1）：底 `--color-warning-bg`、1px `--color-warning` 边框、圆角 6 |
| 布局 | 通栏 Warning Alert，按 **07 §4.1（2026-11-03 定稿）**——flex 图标+内容、4px 左语义条、分档 padding（单行 / 多行 `.multi-line` 修饰；本页编号警告为多行档）、图标-内容间距、文字色均按组件规范 |
| 文案 | 编号多行（1、2、3、），行间连续（无行间隙） |
| 关闭按钮 | **无**——强制性风险提示（07 §4.1：强制性风险提示不应提供关闭按钮） |
| 位置 | 通栏内容宽，页头下第一个块；**警告条 → 首卡间距 12px**（警告条自带 `margin-bottom: 12px`），卡与卡节奏保持 16px |

### 3.4 信息卡——两种卡片类型（2026-11-03 定稿）

每张卡 = `.card`（圆角 8、shadow-1，按 06 §3.3）+ 一个 `.section-title` + 一个 `.section-body`；卡片 16px 节奏堆叠。**内容由类型决定卡型**：

| 卡型 | 何时 | 区块标题 | 区块体 | 实现 |
|---|---|---|---|---|
| **字段展示型**（基本信息） | 内容为 Descriptions 栅格 | padding **20px** 24px 16px，**无分割线** | **padding-top 0**（标题 16px 底部内边距即间距），左右/底 24 | `.basic-info-card`；栅格按 **06 §3.5 基础信息卡片**（全局） |
| **标准型**（其余：实体表 / 嵌套描述块 / 决策开关） | 内容为表格、子块、控件 | padding **16px** 24px 16px + **通栏 1px N3 分割线**（06 §3.3 section-title 标准） | **padding-top 20px**（分割线下方），左右/底 24 | `.card-ruled` |

公共：标题 16px/24px **600** N10、左右 24px、标题底 padding 16px（两型一致）。

标准卡内区块：

| 区块 | 规则 |
|---|---|
| 实体表 | `.data-table` 标准视觉（thead **白底** 46px→占 47、N8/400、**字段列之后** 1×14px 分割线——展开/checkbox 控件列豁免，06 §4.4；行 46px、斑马纹 even-N1、hover L1、仅底边框）——但**无 sticky 列 / 无操作列**：只读审阅表，不是列表页（06 §4.7 机制不适用）。列宽用百分比 `<colgroup>`（`table-layout: fixed`）；树形变体纯白父底可接受（06 §4.4 树形父行规则） |
| IP 值描边 | `.ip-tag`：inline-flex、**高 22 = td 行高**、`vertical-align: top`（保持 46px 行标准——06 §4.4 inline-flex 规则）、padding 0 8、白底 + 1px N3 边框、圆角 4、12px 等宽数字——标记网络地址类值（业务 / 内网 IP），普通值（主机名、备份 IP）保持纯文本，按设计文件 |
| 嵌套描述块 | `.ob-block`：1px N3 边框、圆角 6、overflow hidden；头条底 N1、**46px**、14px/500 N10、padding 0 16；body padding 20px 16px、行距 12；行为 `repeat(3, 1fr)` 描述项、**列距 32**（同 Descriptions 栅格）；块间 16px 堆叠 |
| 决策行 | label 14px N10 + 8px + Switch 40×20（off N4 / on P5、dot 16px、`.2s` 过渡——自密码弹窗强密码 Switch 泛化）；行高 32px |

### 3.5 底部操作——停靠 footer-bar（2026-11-03，按 **03 §2.9 FooterBar** / OCP `ant-pro-footer-bar`）

| 规则 | 值 / 引用 |
|---|---|
| 操作栏 | `position: fixed; bottom: 0; left: 216px（内容左缘；body 横滚时 JS 同步 216 − scrollX）; right: 0; height: 64px; padding: 0 24px; align-items: center` |
| 表面 | 白底 + `backdrop-filter: blur(8px)`；**`box-shadow: var(--shadow-1-up)`**（Woqu 标准上投影，替换 OCP 双层）；**无顶部边框**；**上角随 Card 圆角（8px 8px 0 0）** |
| 层级 | `z-index: 99`（09 §3.3 停靠操作栏档，低于页头 100） |
| 按钮 | 取消（secondary）+ 提交（primary），**高 40px**（03 §2.3 Large——页面级主操作，同向导步骤操作栏），gap 8px，右对齐**与 Card 右缘齐平**（操作栏右缘 = 视口缘；`padding-right` 按内容滚动条宽动态补偿，03 §2.9），**2 字按钮字距适用**（03 §2.7） |
| 内容让位 | 页面内容底部预留 **64 + 24**（app-content `padding-bottom: 88px`），末卡不被遮挡 |
| 语义 | 取消 / 返回 / 面包屑父级均放弃并回列表；提交：成功 Message（07 §4.3）→ 返回列表页 |

---

## 4. 页面级规则

### 4.1 进入与退出

- **入口**：列表行操作（如「更多」→「移除集群」）跳转确认页——替代旧 toast 占位。
- **退出路径**（均回源列表）：返回图标、面包屑父级、取消。提交在成功 toast 后返回（提交 + 跳回）。

### 4.2 数据展示

- 审阅表保持 `.data-table` 观感但去掉列表页机制（sticky 列、操作列、th-filter）：确认页审阅的是单个资源的子项，不做数据探索。
- 演示数据**确定性且逐字复制设计文件**——设计文件的占位行（重复主机名/IP）按原样复现，不「改善」（设计文件笔误/占位规则，见 HANDOFF 陷阱 6）。

### 4.3 壳层一致性

- 壳层（header / sidebar / token / 滚动条标准 / toast / IconPark 加载器）复制自宿主列表页当前标准——壳层演进时（如字体渲染、滚动条），本模式页面与宿主**双向同步**（同向导页规则）。

---

## 5. 反模式

| ❌ 反模式 | ✅ 正确 |
|---|---|
| 高危移除用裸 toast 或小 Modal 确认 | 需审阅受影响资源时用独立确认页（§1.1）；Modal 留给轻量确认 |
| 页面散落可编辑控件 | 除唯一决策 Switch + 底部按钮外全部只读（§2） |
| 审阅表含 sticky 列 / 操作列 / th-filter | 纯只读 `.data-table` 视觉，无列表页机制（§3.4） |
| 标题跟随侧边菜单名 | 标题固定为操作名，覆盖菜单同步（§3.2） |
| 强制警告条带关闭按钮 | 强制风险提示无关闭（07 §4.1） |
| 底部操作随流滚动 | 停靠 footer-bar——fixed 64px 恒可达（§3.5 / 03 §2.9）；随流操作栏在长页面会滚出视野 |
| 不分内容统一卡型 | 按内容分两卡型：字段展示型（无分割线、body 顶 0）vs 标准 ruled（16px 标题 + 分割线、body 顶 20）（§3.4） |
| 固定 px 行高或 24px IP 标签破坏 46px 行 | 行高严格 46/38（06 §4.4），inline-flex 子项 `vertical-align: top`、ip-tag 22px（§3.4） |
| 「改善」设计文件占位数据 | 设计文件占位逐字复制（§4.2） |

---

## 6. 验收清单

**壳层与页头**
- [ ] 紧凑面包屑（12px / 行高 18px / margin-bottom 8px）：父级可点击回列表、当前页 N8/500
- [ ] 返回图标 + 固定操作标题 24px/600（返回↔标题间距 16px）+ 刷新 spin/tooltip（相对图标定位，先显后量，HANDOFF 陷阱 16）
- [ ] 壳层与宿主列表页标准一致（token、滚动条通配、toast、IconPark、**无 antialiased**）

**警告条**
- [ ] Warning 通栏按 07 §4.1 定稿：多行档（padding 12px 16px + 4px 左条留 20px）、图标↔内容 12px、编号行 N9、图标顶对齐、无关闭按钮、margin-bottom 12px

**信息卡**
- [ ] 卡片节奏 16px；**按内容应用两卡型**（§3.4）：字段展示型标题顶 20 / 无分割线 / body 顶 0；标准型 16px 标题顶 + 通栏 1px 分割线 / body 顶 20
- [ ] Descriptions 栅格按 06 §3.5：`repeat(N, 1fr)`、列距 32 / 行距 16、label N6 / value N10、子项 `min-width: 0`
- [ ] 审阅表：thead **白底** 46px(→47) N8/400、字段列后分割线（控件列豁免）、行 46px 斑马 + hover、底边框、% colgroup、**无 sticky 列**
- [ ] IP 标签 **22px** + vertical-align top；嵌套描述块：N1 头条 **46px**、行列距 **32**
- [ ] Switch 切换 `aria-checked` 同步；视觉 off-N4 / on-P5

**底部（停靠 footer-bar，03 §2.9）**
- [ ] fixed bottom / left 216 / right 0 / 高 64 / padding 0 24；白底 + blur(8px) + `shadow-1-up`；无顶边框；上角 8px
- [ ] 取消/提交 **40px**，右对齐与 Card 右缘齐平（滚动条补偿 padding-right），2 字字距生效
- [ ] body 横滚时操作栏保持对齐（`left = 216 − scrollX`）；内容让位 64 + 24 存在
- [ ] 全部退出路径（返回 / 面包屑 / 取消）回列表；提交 → 成功 toast → 列表

**入口**
- [ ] 源列表行操作跳转本页（不留 toast 占位）

---

## 7. 参考实现与来源

- **参考实现**：`design-md/woqu/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html`（Figma 414-16114）；验证 `scroll-test/capture-remove-cluster.js`（44 断言：入口导航、结构、交互、退出路径、整页截图）；与设计文件像素对比 `scroll-test/render-remove-expanded.js` + `remove-cluster-expanded.png`；footer-bar `scroll-test/footer-align-check.png`。
- **组件规格**：**03 §2.9 FooterBar**（停靠操作栏）/ 03 §2.2 按钮禁用 / §2.3 尺寸 / §2.7 char-2 / §2.4 图标交互；04 §4 面包屑 / §5 分页 / §7.8.4（导航场景注）；06 §3.3 section-title 标准 / §3.5 基础信息卡片 / §4.4 表格行高 + inline-flex 规则 + 树形父行 / §4 表格；07 §4.1 Alert（定稿）/ §4.3 Message。
- 相关页面模板：`20-Page Pattern - List Page.md`（发起宿主）、`21-Page Pattern - Wizard Page.md`（多步创建——确认页是其破坏性对应面；同款停靠 footer-bar）、`22-Page Pattern - Drawer Page.md`（轻量确认替代形态）。

## 附录 A:确认页生成描述模板(无设计稿生成)

按以下模板以文字描述即可生成本标准定义的确认页(无需设计稿);`〔 〕`内为填写位,**缺省项自动走本规范默认值**,只需描述与标准的差异点。缺省值即本规范各章节默认标准,组件细节引用 §7 所列组件层章节。

```markdown
【确认页生成描述】

1. 页面
- 页面标题(= 面包屑末级):〔如:移除集群〕(固定为操作名,覆盖菜单名同步规则,§3.2)
- 面包屑:〔模块名 / 列表名 / 页面名〕〔缺省:OB集群 / OB集群 / 页面标题〕
- 入口:〔来源列表页 + 行操作名〕〔缺省:来源列表页行「更多」菜单,location.href 跳转(§4.1)〕
- 壳层:〔缺省:按文末生成流程拷贝参考实现最新壳层
  (header/sidebar/token/滚动条/toast/IconPark/全局 JS)〕

2. 警告条
- 类型:〔Warning | Info | Success | Error〕〔缺省:Warning〕
- 行数:〔单行〕或〔多行:编号 1、2、3、… 共 N 条〕〔缺省:多行 3 条〕
- 文案:〔每条文字〕

3. 卡片(按出现顺序逐张描述)
- 字段展示卡(基本信息型,无分割线):
  · 字段:〔label: value〕× N〔如:一体机名称: 10.10.90.154〕
  · 列数:〔2 | 3 | 4〕〔缺省:4〕
- 实体表卡(标准型,标题带分割线):
  · 标题:〔如:主机列表〕
  · 列(从左到右):〔列名:类型〕…
  · 类型可选:文本 | 链接 | 状态点-二态(Healthy/Unhealthy+波纹) |
    状态点-三态 | Tag(文字+底色) | ip-tag(IP 描边值) | 进度条
    (审阅表只读:无「操作」列,无 sticky 列 / th-filter,§3.4)
  · 行:〔条数 + 首行样例〕〔缺省:3 行确定性生成〕
  · 分页:〔有 | 无〕〔缺省:有(共 N 条 ‹ 1 › + 10条/页,prev/next 禁用)〕
- 嵌套描述块卡(标准型):
  · 块:〔块名:内容(每行几项)〕…〔如:Proxy与VIP: VIP 1 项 + OBProxy 3 项;OB实例: OBServer 3 项〕
- 决策开关卡(标准型):
  · 开关:〔label: 默认 on | off〕〔缺省:on〕

4. 底部操作(吸底 footer-bar,自动生成)
- 按钮:〔左按钮 + 右主按钮〕〔缺省:取消 + 提交〕
- 提交反馈:〔toast 文案〕〔缺省:成功提示后返回来源列表〕

5. 差异声明
- 与 23 号标准不一致的点:〔无 | 逐条列出〕〔缺省:无(全按 23 号默认:面包屑 12/18/8、
  卡片两型 20/16、desc 列距 32、行高 46/38、thead 白底、footer-bar 64/左 216)〕
```

**生成流程**(拿到描述的新会话执行):① 读本规范全文 + 本附录;② 壳层拷贝参考实现 `remove-cluster.html` 最新版,按描述替换面包屑/警告条/卡片序列;③ 复用既有基建(footer-bar 吸底 03 §2.9 / 卡片两型 §3.4 / Descriptions 栅格 06 §3.5 / ob-block / ip-tag / 决策 Switch / 只读分页);④ Playwright 冒烟验证(参考 `scroll-test/capture-remove-cluster.js`)。

**填写示例(节选,取自「移除集群」确认页,与 Figma 414-16114 对照)**:

```markdown
【确认页生成描述】
1. 页面
- 页面标题(= 面包屑末级):移除集群
- 面包屑:OB集群 / OB集群 / 移除集群
- 入口:cluster-list.html 行「更多」菜单 →「移除集群」
2. 警告条
- 类型:Warning;行数:多行 3 条;文案:〔操作后果说明 1、2、3〕
3. 卡片
- 字段展示卡:一体机名称: 10.10.90.154 等,4 列
- 实体表卡「主机列表」:主机名:文本 | 内网 IP:ip-tag | …;3 行;分页有
- 嵌套描述块卡:Proxy与VIP(VIP 1 项 + OBProxy 3 项)、OB实例(OBServer 3 项)
- 决策开关卡:同步移除一体机:默认 on
4. 底部操作:取消 + 提交;提交反馈:成功提示后返回集群列表
5. 差异声明:无
```

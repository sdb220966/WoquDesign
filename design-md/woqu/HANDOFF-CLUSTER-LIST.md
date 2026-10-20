# HANDOFF — cluster-list.html 列表页(继续修改上下文)

> 更新时间:2026-10-16 · params tab 会话(commit `1e09377`)完成后重写
> 用途:新开 Claude 会话继续修改 cluster-list.html 时先读本文件
> 关联文档:`HANDOFF-CREATE-CLUSTER.md`(向导拆分会话)、`HANDOFF-FONT-REPLACE.md`(字体替换)
> Git 基线:`20d6087`(向导拆分+规范回写)→ `1e09377`(params tab)→ main

---

## 1. 页面定位与现状

`cluster-list.html` = **集群模块列表页**原型,Woqu Design System 体系(AntD/OceanBase 风格 + 自定义主题 token)。

- **三 tab 全部已实现**:集群列表(树形主列表,initClusterCard)/ 集群参数模板(斑马纹静态表,**initParamCard**,Figma 170-2)/ 列表效果展示(JS 克隆主列表,initClusterCard 平铺)。
- 向导已拆出 → `create-cluster.html`;`.js-create` 直接跳转,页内无 view-create。
- 壳层:app-header(48px)+ app-sidebar(192px,可折叠)+ app-content;T 型布局。

## 2. 结构与关键机制(改前必读)

### 2.1 DOM 骨架

```
app-content
├─ page-header(#page-title = 侧边菜单名,JS 同步)
└─ view-list
   ├─ tab-nav(list / params / demo)
   ├─ tab-pane[data-tab="list"]   树形表:.card > filter-bar + table-wrap-outer/wrap + pagination-bar
   ├─ tab-pane[data-tab="params"] 斑马纹平铺表:同上结构(Figma 170-2)
   ├─ tab-pane[data-tab="demo"]   JS 克隆 list pane 后重写列头/列宽(ORIG_* 常量)
   └─ message-toast
```

### 2.2 核心机制

- **bootstrap 分发**(cluster-list.html 内,搜「4. 每个」):`pane.dataset.tab === 'params'` → `initParamCard(pane)`;其余含 `.data-table` 的 pane → `initClusterCard(pane)`。控制器存 `controllers` Map,tab 切换/刷新图标调 `c.render()`。
- **initParamCard**(params 专用轻量控制器,与 initClusterCard 同构但独立):
  - 静态确定性数据 `templates` 4 条(HTAP默认参数模板,ID 15–18;设计稿 4 行全 15,递增仅为交互可辨识——用户已认可)
  - 筛选 = 列头「数据库引擎版本」th-filter → 隐藏多选下拉 `.js-param-filter`(checkbox + 重置/确定,实时过滤)+ 搜索 input(同主列表 input-search:220px + 1px 缝 + 查询按钮)
  - `setupThFilter`(下拉 position:fixed 右对齐图标、scroll/resize 重定位)、`setupMultiFilter`、`setupActionShadow`(方向感知阴影同款)、`updateActionColWidth` 均为 IIFE 内联版
  - `updateActionColWidth` 写 4 个变量:`--action-col-width`(内容驱动)、`--param-data-cols`(表宽-操作-40,px 实测)、`--first-col-width`(checkbox 列)、`--sticky-left-width`(checkbox+名称列合计,**比例列宽必须实测**)
- **斑马纹表**:`.data-table` 全局默认已含(even 行 N1 底 / hover L1 / 仅底线 / sticky 列背景规则),params **零新增表格 CSS**;仅 `.param-table { min-width:1440px; --param-data-cols:1222px }` 一行。
- **colgroup 比例**(Figma 列宽 280/160/140/130/200/312,分母 1222):`calc(var(--param-data-cols) * n / 1222)`;**calc 的 % 基准解析到包含块而非表格自身,必须 JS 写 px**(HANDOFF 旧陷阱 2 仍有效)。
- demo 克隆 / convertCfSelect / renderIconPark / showToast / applyChar2:同前(HANDOFF 旧版 §2.2),动态插入控件后需手动对新节点再调用。

### 2.3 名称单元格快捷图标(06 §4.4)

- name 行:`.cell-cluster-name-row`(flex)内 `.name flex:1` + `.cell-cluster-edit`(**1263570** 修改铅笔,14×14,P5,`margin-left:8px` **钉单元格区域右缘**,hover P4)
- meta 行:`.cell-cluster-meta-row` + `.meta flex:1` + `.cell-cluster-copy`(**1263572** 复制,同规格)
- 树形父行无 meta 行(只有 name-row);demo/params 平铺行双行都有
- **陷阱**:meta-row 内 meta 文字继承 td 的 `line-height:22px` → 行高 64→68;已用 `.cell-cluster-meta-row { line-height:18px }` 压回
- 图标目前**纯视觉无点击行为**(修改/复制/应用模板均未接交互,复制可考虑 clipboard+toast)

### 2.4 按钮禁用态全局标准(03 §2.2)

`.btn[disabled]`:背景 N2 `#f0f3f7` / 边框 N3 `#e3e7ed` / 文字 N5 `#a7b0c0`,三通道 `!important`(cluster-list.html 全局规则)。**`.btn-primary[disabled]` 已拆出保持旧灰化(N2/N2/N4),待设计定稿后另改**。

### 2.5 sticky 阴影(06 §4.7)

- 三状态类 has-overflow / has-left-shadow / has-right-shadow 挂 outer;阴影伪元素 `left: var(--sticky-left-width)` / `right: var(--action-col-width)`。
- **固定列宽表** --sticky-left-width 可写常量(树形 240/平铺 280,initClusterCard 写);**比例列宽表(params)必须 JS 实测首两列 rect 合计**,否则窗口化时左阴影错位、名称列图标视觉落到阴影右侧(本会话踩过并已修)。

## 3. 已提交改动(本两轮会话,均在 main)

| Commit | 内容 |
|---|---|
| `20d6087` | create-cluster.html 拆分、10/11 号 Page Pattern 文档、04/05/07/README 规范回写、CLAUDE.md、HANDOFF ×3、verify-*.js ×9、moqu 旧目录清理、.gitignore secrets |
| `1e09377` | params tab 完整实现、名称单元格双行图标、禁用三色标准、窗口化阴影修复、03/06 规范回写、capture-param-tab.js |

## 4. 全局组件标准(改动时遵守)

| 标准 | 规范位置 |
|---|---|
| 按钮禁用态三色(N2/N3/N5) | 03 §2.2 |
| 2 字按钮字距(toggle) | 03 §2.7 |
| 表格行下划线(斑马纹表仅底线) | 06 §4.4 |
| 名称单元格快捷图标(修改/复制) | 06 §4.4 |
| sticky 列 + 方向感知阴影 + 实测细则 | 06 §4.7(§4.7.2 左宽实测) |
| 多选筛选下拉(重置/确定 footer) | 05 §5.6 |
| Select 下拉箭头(1273585) | 05 §5.1 |
| Checkbox(16×16 倒角 3px) | 05 §7.1 |
| Input search(220px + 1px 缝 + 按钮) | 10 §3.3 |
| 分页(无首末页/dropup/jumper>30) | 04 §5.2/5.7/5.8 |
| 子 Tab 轻量列表(独立 controller) | 10 §3.2 |
| Modal 关闭图标 / Popover / Hint / InputNumber | 07 §4.4 / §4.12 / 05 §9.1 / §4.2 |

实现级参考:`create-cluster.html`(组件样板)+ `cluster-list.html` params pane(轻量列表样板)。

## 5. 陷阱清单(累积,含本会话新增)

1. 同选择器重复规则会覆盖前条——改样式先 grep 是否已有同名规则。
2. table fixed 布局 calc 列宽的 % 基准解析到包含块——列宽需 JS 写 px,基准取外层容器。
3. 动态插入控件后必须:convertCfSelect / renderIconPark(scope)。
4. 图标 hover 浮层挂 td/overflow:hidden 内会被裁剪——用 body 层 Popover(07 §4.12)。
5. IconPark 渲染后 label.textContent 混入内联 style 文本——提取文字先克隆剔除 svg/style。
6. 设计稿笔误档案:MUNA→NUMA、TIIME→TIME 等,照稿注意甄别;params 4 行同数据属设计端占位,轻差异化前先问用户。
7. **flex 子项继承 td 的 line-height:22px**:12px 小字行进 flex row 后行盒变 22,双行行高 64→68——meta-row 显式 `line-height:18px`(12×1.5 全局比例)。
8. **Playwright 测 transition 中的样式会采到中间值**(`.btn transition: all .15s`)——断言前等 400ms。
9. **git add 目录会连带暂存未跟踪杂项**(zip/png)——精确到文件名 add,误暂存用 `git restore --staged`。
10. PowerShell 管道 `Select-Object -First N` 提前关管道 → node EPIPE exit 255(非脚本错误);临时脚本删除用 Bash rm 更稳。
11. figmingo REST 偶发 429——重试即可;depth 4 的 get_design_context 大响应会落盘 tool-results/*.json,可用 PowerShell ConvertFrom-Json 提取子节点。

## 6. 验证与工具

- **回归**:`cd scroll-test && npx playwright test`(22 项,主列表/子表/阴影);`node capture-param-tab.js`(params tab:行数/删除联动/筛选/斑马纹断言 + `param-tab.png` 截图)。
- create-cluster 向导:`node verify-<name>.js`(arch 21 / numa 23 / lb 22 / save 14 / onm 18 / zone 25 / numa-modal 22,基线全绿)。
- Figma 读取(figmingo MCP REST):get_metadata(廉价树)→ get_design_context / get_screenshot;params tab 设计稿 = node **170-2**(fileKey p0DwD6tTD7JEh2C5DcM9xp)。插件桥未连接 → 写画布不可用,读取不受影响。

## 7. 当前待办 / 注意

1. **工作区杂项未入库**(有意保留):`Design-system*.rar` ×5、`scroll-test/*.png` ~40 张、`figmingo-tools/`、`fire-review/`、`_both.png`、`list-layout-1920.html`、`overview-db-1920.html`,及仓库根无关项目目录(Remotion/blender 等)。可考虑 .gitignore 屏蔽截图/归档。
2. **名称单元格图标无点击行为**;params「删除」真删数据、「复制/应用模板/新建」仅 toast。需要接真交互再说。
3. `.btn-primary[disabled]` 仍旧灰化,待设计定稿统一。
4. `.js-create` 跳转的 create-cluster.html 与本页共享全局标准——组件改动**双向同步**。
5. figmingo 插件桥未连接:写画布(import_html_replica / execute_plugin_command)需 Figma 桌面端开启插件;纯读取用 REST 即可。

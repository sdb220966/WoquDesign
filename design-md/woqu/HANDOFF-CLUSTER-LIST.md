# HANDOFF — cluster-list.html 列表页(继续修改上下文)

> 更新时间:2026-11-03 · 移除集群确认页 + 组件标准定稿(已提交 e3b5eda)
> 用途:新开 Claude 会话继续修改 cluster-list.html 时先读本文件
> 关联文档:`HANDOFF-CREATE-CLUSTER.md`(向导拆分会话)、`HANDOFF-FONT-REPLACE.md`(字体替换)
> Git 基线:`20d6087` → `1e09377` → `bd89c4e` → `b2ca331` → `f6b8a71`(移除集群页+13号初版)→ `e3b5eda`(样式定稿+组件标准批)→ main(工作区干净)

---

## 1. 页面定位与现状

`cluster-list.html` = **集群模块列表页**原型,Woqu Design System 体系(AntD/OceanBase 风格 + 自定义主题 token)。

- **两 tab**:集群列表(树形主列表,initClusterCard)/ 集群参数模板(斑马纹静态表,**initParamCard**,Figma 170-2)。**「列表效果展示」tab 已移除**(2026-10 用户指令;镜像逻辑/ORIG_* 常量/demo pane 全清,initClusterCard 平铺分支保留为死代码)。
- **params tab 新建模板抽屉已实现**(Figma 226-18821):`.js-param-create` → 打开 `#param-create-drawer`(body 层 fixed,宽 1280 右置全高,**右滑入 0.3s ease**)。确定真写数据(templates push + render),名称空校验 warning;关闭三路径(✕/遮罩/Esc),打开即重置表单。交互对齐线上参考页 OCP「新建租户参数模板」(10.10.210.169:18080/tenant?tab=parameterTemplate,帧捕获实测:右滑 0.3s/遮罩 rgb(19,32,57,.45)/✕ 在标题左侧/按钮流内/窗口化全弹性)。规范已回写 07 §4.2(Full 1280 档/右滑/关闭图标标题左侧/窗口化标准)。
- 向导已拆出 → `create-cluster.html`;`.js-create` 直接跳转,页内无 view-create。
- **params tab 已拆成独立页**(2026-11,`param-template/param-template.html`):**Tab = 跨文件导航**,`tab-item[data-href]` + 点击跳转(委托 handler);**两页 tab-nav 顺序与项必须一致**(集群列表在前/集群参数模板在后,自身 active、对方 data-href)——顺序不一致会造成「切换时 tab 前后漂移」的观感 bug(2026-11 修复)。
- 壳层:app-header(48px)+ app-sidebar(192px,可折叠)+ app-content;T 型布局。

## 2. 结构与关键机制(改前必读)

### 2.1 DOM 骨架

```
app-content
├─ page-header(#page-title = 侧边菜单名,JS 同步;标题旁刷新图标交互标准 03 §2.4「操作类图标的交互动效」:hover P5+tooltip、点击 spin 至刷新完成)
└─ view-list
   ├─ tab-nav(list / params)
   ├─ tab-pane[data-tab="list"]   树形表:.card > filter-bar + table-wrap-outer/wrap + pagination-bar
   ├─ tab-pane[data-tab="params"] 斑马纹平铺表:同上结构(Figma 170-2)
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
- convertCfSelect / renderIconPark / showToast / applyChar2:同前(HANDOFF 旧版 §2.2),动态插入控件后需手动对新节点再调用。「demo 克隆」已随列表效果展示 tab 移除。
- **新建模板抽屉**(initParamCard 内 IIFE `setupCreateDrawer`):
  - DOM 在 body 层(`#param-create-mask` + `#param-create-drawer`),**不走 pane 作用域的通用 custom-select 处理器** → 单选绑定用自带 `bindSelect`(含 `dataset.bound` 防重,否则表单区静态下拉随每次打开重绑 → toggle 两次打不开)
  - 参数行 JS 生成(`rowHtml`:RoCE/说明详情/是/string/OFF,ON/OFF/删除),「添加参数」克隆默认行后 `renderIconPark` + `bindSelect`;「删除」真删行
  - 抽屉表格 `.drawer-param-table`:38/38 紧凑规格(行 = **38 纯内容 + 1px 分割线在下,行距 39**,td content-box 覆盖全局 border-box;对齐设计稿行距 y435/474/513;**行高/分割线语义已升格为组件通用规则 06 §4.4「行高与分割线的关系」,并已全局推广(含表头行)**:cluster-list 子表 th/td 46、data-table/tree-subtable/drawer-param-table 三表 thead th、create-cluster 的 cf-param/onm/numa/lb/ob-store/sum 六表 th+td 38 与 appliance th/td 全部 content-box 化,appliance-table collapse→separate(底线在外);data-table tbody/tree-detail 本就 separate 天然合规;06 §11.2 token 增 `table.row.pitch = 行高 + 1px`;collapse 下 th content-box 的行高渲染为 38.5(边框半像素分摊),视觉行距 39)、竖分割线、colgroup 百分比 240/300/120×5/92(分母 1232);内嵌控件宽 = 列宽-16
  - CSS 块在 Message Toast 样式区之前(搜「新建模板抽屉」)
  - **ip-icon 尺寸陷阱变体**:svg 宽度跟随 `font-size`(1em),data-ip-size 只影响 bundle svg 的 attribute、会被 CSS 覆盖——改图标尺寸要设容器的 `font-size`(如 `.drawer-close { font-size:16px }`);热区另用 width/height
  - header 几何:padding 0 24 + ✕ 热区 24×24(内 16px 居中)+ gap 8 → 标题 x=56 字重 600;添加行虚线 radius 6(::before 同步圆角)
  - **窗口化横向滚动在表格自身容器**:`.drawer-table-scroll { overflow-x:auto }` 包住表格,body 的 overflow-x 只是被动兜底——滚动条贴表格底部而非抽屉 body(参考页标准,22 号 §3.7);断言在 capture-param-drawer.js win.w900(scrollerScrollX=true / bodyScrollX=false / scrollbarH / thumbBg)
  - **滚动条全局标准已统一**(2026-10 定稿,06 §4.7.4):全部滚动容器 **12px**、thumb N3 → hover+active N5、透明轨道、**radius 6**;实现为**全局通配选择器**(`*::-webkit-scrollbar*` + `* { scrollbar-width/color }`,两页样式区最前)——覆盖表格/侧边栏/下拉(单选+多选)/子表/抽屉 body/表格横滚容器/文档等全部 13 处滚动面,**新增滚动容器零配置**;容器级滚动条规则已全部删除(勿再按容器挂样式);sticky 阴影伪元素 bottom 同步为 12(预留滚动条高度)
  - **抽屉为独立滚动面板**(22 号 §4.1,2026-10 **最终定稿**,参考页帧实测):`.param-drawer` fixed 视口全高,内容溢出在 `.drawer-body` 内部滚动(滚动条贴抽屉右缘,全局滚动条标准 12px/N3→N5);**打开时锁 html 滚动(`documentElement.overflow=hidden`,close 恢复)**——否则背景页横向溢出(params 表 min-width 1440)出 html 横条 → 连锁撑文档超视口出纵条,与抽屉 body 滚动条并排「双条」(AntD scrollLocker 同款配套)。曾实现「页面级滚动」(grid 堆叠入流)后经参考页 461 矮视口实测(`ref-scrollmode.js`:wrapper absolute 高=视口、真正滚动容器为产品自包的 `.ant-drawer-body-content`、wheel 后 windowScrollY 恒 0)确认参考页是独立面板,已整体撤回。断言:htmlScrollLocked/htmlBarsGone/htmlScrollRestored + panelState(fixed/高=视口/body auto/滚动条 10px)+ panelScroll(矮视口 body 内滚 scrollTop>0 / windowScrollY=0 / drawerTop=0)

### 2.3 名称单元格快捷图标(06 §4.4)

- name 行:`.cell-cluster-name-row`(flex)内 `.name flex:1` + `.cell-cluster-edit`(**1263570** 修改铅笔,14×14,P5,`margin-left:8px` **钉单元格区域右缘**,hover P4)
- meta 行:`.cell-cluster-meta-row` + `.meta flex:1` + `.cell-cluster-copy`(**1263572** 复制,同规格)
- 树形父行无 meta 行(只有 name-row);params 平铺行双行都有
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
| (已提交 f6b8a71) | **移除集群确认页**(Figma 414-16114):新页 `remove-cluster.html`(独立 HTML,壳层 = cluster-list 最新标准:无 antialiased/滚动条 12px 通配);更多菜单 remove action 由 toast 改为跳转;**13 号 Page Pattern 新建** + README 索引;验证 `scroll-test/capture-remove-cluster.js`(44 断言)+ `render-remove-expanded.js` |
| (已提交 e3b5eda) | **移除集群页样式定稿 + 组件标准一批**(2026-11-03):footer-bar 吸底(left 216/64/shadow-1-up/上角 8px/按钮 40/滚动条补偿/横滚同步,规范升入 **03 §2.9**)、卡片两型(字段展示 20/无线 vs 标准 ruled 16+通栏线,06 §3.3)、**行高 46/38 强制定稿 + inline-flex vertical-align:top 细则**(06 §4.4)、**基础信息卡片 §3.5**、**Alert §4.1 全类型通用定稿**、树形父行白底+每行分割线(06 §4.4)、表头分割线字段列规则、面包屑 12/18/8、ip-tag 22、ob-block 46+32、13 号全面定稿、09 z99 档;脚本 ref-spin-container/ref-footer-bar/check-row-height |
| (已提交 bd89c4e) | **新建模板抽屉**(Figma 226-18821):DOM/CSS/JS + capture-param-drawer.js + **12 号 Page Pattern 新建**(`12-Page Pattern - Drawer Page.md`,抽屉页组合规范;07 §4.2 已瘦身为组件本体 + 引用 12)+ README/CLAUDE.md 索引;交互经 OCP 参考页(10.10.210.169:18080)帧捕获对齐;**参考页全量审计(ref-tenant-audit.js)后采纳 3 项**:标题字重 600、关闭图标 16px+24×24 热区(padding 24+热区 24+gap 8 → 标题 x=56)、添加行圆角 6px(12 号 §3.2/§3.5/§6 已记录);**滚动条全局标准统一 12px/N3→hover+active N5**(06 §4.7.4 升格为全局标准 + Token 表,10 号 §2、12 号 §3.7 同步;定稿 12px,早期 10px 记录已过时) |
| (已提交 b2ca331) | 复制模板抽屉(Figma 250-27880,copy 模式 + PARAM_CATALOG 字典联动)、应用模板窄抽屉(234-15350,560 Small 档共用遮罩)、修改密码 Modal(356-9498,`pwdModalApi` 挂 window)、名称单元格图标接交互、展开按钮 CSS +/−(06 §4.9.8)、状态列健康二态 + 波纹(06 §9.5)、表头 N8/400、移除 antialiased |

## 4. 全局组件标准(改动时遵守)

| 标准 | 规范位置 |
|---|---|
| **Table 行高(46/38 纯内容+1 分割线,td 内 inline-flex 必须 vertical-align:top)** | 06 §4.4 |
| **吸底操作栏 footer-bar(fixed;left=216/64 高/padding 0 24/白底 blur(8px)/shadow-1-up/无 border/上两角 8px/z 99/横滚同步 216−scrollX/滚动条补偿;remove-cluster footer-actions + create-cluster step-actions 已改,2026-11-03 对齐 OCP ant-pro-footer-bar)** | **03 §2.9**(组件规格)/ 09 §3.3 / 21 号 §3.4 / 23 号 §3.5 |
| 按钮禁用态三色(N2/N3/N5) | 03 §2.2 |
| 2 字按钮字距(toggle) | 03 §2.7 |
| 表格行下划线(斑马纹表仅底线;**树形主表父行白底+每行 1px**,2026-11-03) | 06 §4.4 |
| 滚动条全局标准(12px/N3→hover+active N5/透明轨道/radius 6) | 06 §4.7.4 |
| 名称单元格快捷图标(修改/复制) | 06 §4.4 |
| sticky 列 + 方向感知阴影 + 实测细则 | 06 §4.7(§4.7.2 左宽实测) |
| 多选筛选下拉(重置/确定 footer) | 05 §5.6 |
| Select 下拉箭头(1273585) | 05 §5.1 |
| Checkbox(16×16 倒角 3px) | 05 §7.1 |
| Input search(220px + 1px 缝 + 按钮) | 20 号 §3.3 |
| 分页(无首末页/dropup/jumper>30) | 04 §5.2/5.7/5.8 |
| 子 Tab 轻量列表(独立 controller) | 20 号 §3.2 |
| Modal 关闭图标 / Popover / Hint / InputNumber | 07 §4.4 / §4.12 / 05 §9.1 / §4.2 |
| Drawer 页面组装(面板解剖/表单栅格/内嵌编辑表/窗口化弹性/反模式) | **22-Page Pattern - Drawer Page**(组件本体:档位/滑入/遮罩/关闭 → 07 §4.2) | |
| 确认页页面组装(面包屑/描述列表/只读表/决策开关/底部操作) | **23-Page Pattern - Confirm Page**(实现 `remove-cluster.html`;组件 04 §4 / 07 §4.1 / 06 §4) | |

实现级参考:`create-cluster.html`(组件样板)+ `cluster-list.html` params pane(轻量列表样板)。

## 5. 陷阱清单(累积,含本会话新增)

1. 同选择器重复规则会覆盖前条——改样式先 grep 是否已有同名规则。
2. table fixed 布局 calc 列宽的 % 基准解析到包含块——列宽需 JS 写 px,基准取外层容器。
3. 动态插入控件后必须:convertCfSelect / renderIconPark(scope)。
4. 图标 hover 浮层挂 td/overflow:hidden 内会被裁剪——用 body 层 Popover(07 §4.12)。**同族问题:表格滚动容器(overflow-x:auto 连带纵向 auto)内的下拉选项框**——absolute 选项框展开会撑出容器寄生纵向滚动条并被裁剪。**最终方案:选项框移挂 `.drawer-body` 层**(body position:relative),absolute + body 布局坐标(视口 rect − body rect + body.scrollTop,top = trigger bottom + 4)——与表格同一滚动坐标系,body 滚动天然对齐(零监听/零时序),无裁剪无寄生;max-height 自适应视口剩余(最低 96px)选项内滚;关闭/Esc/空白点击放回原位(resetForm 重建亦恢复)。**移挂后后代选择器样式全失效**(.custom-select .select-dropdown/-option 等)——打开时加 `select-dropdown-floating` 类补全浮层样式(容器白底/圆角/阴影/z/内滚 + 选项 flex/32px/hover/选中),关闭时移除。**演进留痕**:fixed 方案(含 transform 包含块坐标换算)因 body 滚动时序错位被弃;「移挂抽屉层(滚动容器外)」因不随 body 滚动错位 436px 被弃——**挂在滚动层内(body)是唯一同时满足三者**的实现。脚本经 `cs._dd` 定位已移挂的选项框;定位/宽度统一在 `positionLayered`(top/left/width/maxHeight 单一来源,重定位与打开共用);断言 dropdownFixed(hasFloatingClass/opaqueBg/锚定/**widthMatch**)+ dropdownLastRowShort(矮视口滚动到底 311 高,dy=4/dx=0/widthMatch)。**表单响应式断言 drawerResponsive**:1680 两列(600/列)、900 单列(输入框 640 上限);标准见 22 号 §3.4「Inline dropdown popup」五子规则(2026-10 定稿)+ §3.7 表单断点(>960 两列 / ≤960 单列 ≤640)。**横向/缩放补丁**:选项框坐标系不含 `table-scroll.scrollLeft`、且窗口宽度变化会移动/缩放 trigger → `.drawer-table-scroll` scroll 与 window resize 双监听(打开时 positionLayered 重定位,同步位置与宽度);open 时 dd 查找回退(`querySelector('.select-dropdown') || cs._dd`)兼容残留态(dd 留在 body 层时 querySelector 落空会静默失败、下次打开错乱);断言 dropdownResized(缩视口后 leftAligned/widthMatch/belowTrigger)。
5. IconPark 渲染后 label.textContent 混入内联 style 文本——提取文字先克隆剔除 svg/style。
6. 设计稿笔误档案:MUNA→NUMA、TIIME→TIME 等,照稿注意甄别;params 4 行同数据属设计端占位,轻差异化前先问用户。
7. **flex 子项继承 td 的 line-height:22px**:12px 小字行进 flex row 后行盒变 22,双行行高 64→68——meta-row 显式 `line-height:18px`(12×1.5 全局比例)。
8. **Playwright 测 transition 中的样式会采到中间值**(`.btn transition: all .15s`)——断言前等 400ms。
9. **git add 目录会连带暂存未跟踪杂项**(zip/png)——精确到文件名 add,误暂存用 `git restore --staged`。
10. PowerShell 管道 `Select-Object -First N` 提前关管道 → node EPIPE exit 255(非脚本错误);临时脚本删除用 Bash rm 更稳。
11. figmingo REST 偶发 429——重试即可;depth 4 的 get_design_context 大响应会落盘 tool-results/*.json,可用 PowerShell ConvertFrom-Json 提取子节点。
12. **「从左侧出现」语义陷阱**:用户口语「抽屉从左侧出现」= 抽屉**朝左**滑入(标准右滑 translateX(100%)→0),不是「从左边缘出现」(translateX(-100%))。曾按字面实现左滑,左滑抽屉收起后左段(宽-视口)仍在屏内,白底遮挡页面并拦截点击,需 visibility 延迟隐藏;后经参考页帧捕获证实为右滑,已改回。**有可访问的线上参考页时,动画方向以帧捕获实测为准,不按字面猜。**
13. **body 层组件的 custom-select 不走 pane 作用域通用绑定**——需自带 bindSelect;且静态下拉会被每次 open 的 reset 重复遍历,绑定必须加 `dataset.bound` 防重,否则 toggle 两次永远打不开。
14. **IconPark 图标的 textContent 混入内联 style 文本**(陷阱 5 变体):`.drawer-add-param` 等按钮 textContent 断言会带出 `.st0{...}` 样式文本,视觉无碍,断言用 includes 或改取文本节点。
15. **table-layout:fixed 下 colgroup 用百分比而非 px** 可同时满足设计稿像素(满宽时)与窗口化等比收缩;`calc(var() * n / 分母)` 形式的 % 基准陷阱(陷阱 2)不适用于直接写 `width: 19.48%` 的 col。
16. **display:none 浮层「先量后显」必错位**:`offsetWidth/offsetHeight` 在 display:none 时为 0——tooltip 等定位浮层必须**先 `classList.add('show')` 再测量再定位**(06 §7.3 page-title-tip 原版注释已记,remove-cluster 重写刷新 tooltip 时又踩:tooltip 覆盖到图标/标题行上;修复后 hover 实测 gap 8 / 中心对齐 0)。
17. **td 内 inline-flex 内容默认 baseline/middle 对齐会撑高行盒 1–2px**(盒高 = line-height 时):row-actions(middle)、status-plain(baseline)、ip-tag(24 高 baseline)曾把 46 标准行实渲染成 47/48——三者已改 `vertical-align: top`(盒高 = strut 时唯一不撑的对齐;cell 居中由 td 的 vertical-align:middle 负责)。配套 **ip-tag 高度 24→22**(= td line-height)。**Table 行高已定稿强制 46/38 纯内容口径(06 §4.4,2026-11-03)**:新建/改造表格一律 46(行距 47)/38(行距 39),不得自定;唯一例外 = 内容本身超高(双行名称)自然撑高。实测:两页三表 thead 47 / 行 46 / 子表 46。

## 6. 验证与工具

- **回归**:`cd scroll-test && npx playwright test`(22 项,主列表/子表/阴影);`node capture-param-tab.js`(params tab:行数/删除联动/筛选/斑马纹断言 + `param-tab.png` 截图);`node capture-param-drawer.js`(新建模板抽屉:右滑初始态/开合 0.3s/表单/参数表 8 列 38px/添加删除行/重置/Esc/空名称校验/确定写列表/窗口化 1680-900 弹性与滚动临界,40+ 断言 + `param-drawer-open.png` 截图)。
- create-cluster 向导:`node verify-<name>.js`(arch 21 / numa 23 / lb 22 / save 14 / onm 18 / zone 25 / numa-modal 22,基线全绿)。
- Figma 读取(figmingo MCP REST):get_metadata(廉价树)→ get_design_context / get_screenshot;params tab 设计稿 = node **170-2**(fileKey p0DwD6tTD7JEh2C5DcM9xp)。插件桥未连接 → 写画布不可用,读取不受影响。

## 7. 当前待办 / 注意

0. **移除集群确认页(本轮,工作区未提交)**:`remove-cluster.html` + `scroll-test/capture-remove-cluster.js`(44 断言)+ `render-remove-expanded.js` + `13-Page Pattern - Confirm Page.md` + README/HANDOFF 索引;cluster-list.html 仅改一处(remove action → 跳转)。**组件回写状态(2026-11-03)**:Alert 已定稿回写 **07 §4.1**(结构/全类型通用间距 4px 提示条+padding 分档 8·16/左20、12·16/左20+图标↔内容 12px+文字 N8;配色按类型分表);**基础信息卡片回写 06 §3.5**(标题距顶 20px + Descriptions 网格列距 32,全局标准,原 3.5/3.6 顺移 3.6/3.7);23 号 §3.3/§3.4 已瘦身为引用。**仍未回写**:ip-tag(IP 描边值)、ob-block(嵌套描述块)、woq-switch(Switch 泛化)。更多菜单 remove 分支改跳转后,`labels.remove` 文案保留但不再使用(菜单项仍显示「移除集群」,由 labels 渲染)。
1. **工作区杂项未入库**(有意保留):`Design-system*.rar` ×5、`scroll-test/*.png` ~40 张、`figmingo-tools/`、`fire-review/`、`_both.png`、`list-layout-1920.html`、`overview-db-1920.html`,及仓库根无关项目目录(Remotion/blender 等)。可考虑 .gitignore 屏蔽截图/归档。
2. **名称单元格图标已接交互**(2026-10):meta 行复制图标 = 真实 clipboard 写入模板 ID + toast(无 clipboard 权限时降级 execCommand);name 行修改图标 = toast「重命名(演示)」(行内编辑待需要时再做);抽屉帮助图标已接 title tooltip(模板名称/应用至集群两处)。**集群主列表(树形父/子行)的 cell-cluster-edit 修改图标已移除**(2026-10 用户调整:集群名称修改不经列表行内入口;子行 cell-cluster-copy 复制图标保留),06 §4.4 适用范围已收窄。**树形表展开按钮已重构**(2026-10 对齐 OCP 参考页交互):IconPark caret + wobble 弹性动画 → **CSS 绘制 +/−**(16×16 白底/N3 边框/**radius 4**,grid 重叠居中,伪元素横 9×1 + 竖 1×9 **N9**),展开 = 竖线 rotate 90° 收合(transform 0.3s);hover/展开态转主色;caret 无 data-ip/renderIconPark 依赖(toggle handler 已删 iconPark/wobble 块),expanded 类挂在按钮上(重渲染经 parentTreeRow(expanded) 保持);**规格已升格为组件通用标准 06 §4.9.8(所有表格行展开按钮通用)+ token `tree.icon.width` 16px**(最终规格:radius 4 / 线 9×1·1×9 N9 / grid 上下左右居中)。**集群列表「OCP、OBShell Dashboard云平台」列已移除**(2026-10):colgroup 分母 87→72(份量不变自动瓜分)、thead/列管理 option/CELL_RENDERERS/dashboardCell/c.ocp·obshell/hide-dashboard 规则/cell-links 死样式全清;`c.status`(running/creating/stopped/abnormal/deleting 五态)**保留驱动 CGROUP_BY_STATUS**,新增派生 `c.health` 二态(running→healthy,其余→unhealthy)。**状态列已改无背景健康二态**(2026-10,Figma/OCP 参考页动效):`status-plain`(dot 8×8 + 文字,无 tag 底框)——Healthy = success 绿点静态,Unhealthy = error 红点 + **波纹扩散动画**(`::after` 1px 圆环 1.2s 无限,scale 0.8→2.4 淡出);状态筛选 options/过滤逻辑同步二态(`filters.status` 比较改 `c.health`);**组件规格定稿于 06 §9.5「状态点组件」**(§4.4 视觉规则引用)。**表头文字样式已校准**(2026-10,OCP 参考页):`.data-table thead th` + `.tree-subtable thead th` 色 **N8** / weight **400**(原 N8/500);规范 06 §4.4/§11.2、20 号 §3.5 同步;抽屉 `.drawer-param-table th` 按其稿(226-18821)维持 N1 底/N8/500。**子表背景改直角**(2026-10 用户确认):`.tree-subtable` border-radius radius-md → **0**(原 6px 嵌套卡片圆角);阴影保留;规范 06 §4.9.7 同步。**body 全局 `-webkit-font-smoothing: antialiased` 已移除**(2026-10):antialiased 使 Windows Chrome 文字灰阶渲染、笔画变细,与参考页(默认亚像素渲染、笔画饱满)观感不符——**勿再加回**,全页文字渲染以参考页为准。**行操作「复制」已接抽屉**(2026-10,Figma 250-27880):open('copy') 双模式(标题「复制模板」+ 参数表预填源参数 COPY_SOURCE_ITEMS 三行,表单留空),确定追加副本 toast「复制成功」;经 drawerApi 桥接(IIFE 内 `drawerApi = { open }`,行操作 handler 调 `drawerApi.open('copy')`——**drawerApi 须声明在 initParamCard 作用域**,IIFE 内声明外部不可见)。**copy 模式参数表为「名称选择 + 属性只读联动」模式**:预填行与添加参数行的说明/是否重启生效/取值类型三列只读,取值范围/默认值只读且与名称按 **PARAM_CATALOG 字典**联动(bindRowSelects:第 1 列 select 挂 onChange → applyParamInfo 刷五列;当前值/删除保持操作态);新建模式默认 3 行仍为全操作态(稿面 226-18821 编辑态),与 copy 模式行为有意不同。**行操作「应用模板」已接窄抽屉**(2026-10,Figma 234-15350):`#param-apply-drawer`(560 Small 档,复用 .param-drawer 骨架与遮罩),单列 1 行 1 个控件满宽——4 个只读元信息(名称/引擎版本/参数个数/需重启,禁用 input 灰底)+ 应用至集群(可选 Select);确定 = 应用成功 toast;`setupApplyDrawer` IIFE 与 create 抽屉**共用遮罩**且引用**提升到 initParamCard 作用域的共享函数**(lockPageScroll/unlockPageScroll/closeDropdownLayered——IIFE 内私有函数跨 IIFE 引用会 ReferenceError,曾致 open/close 半途而废)。
3. ~~`.btn-primary[disabled]` 旧灰化例外~~ **已统一**(2026-10):两页删除/合并例外规则,primary 禁用同全局三色 N2/N3/N5(03 §2.2 与 Primary Disabled 建议行同步更新);断言 btnPrimaryDisabled(注意 `.btn transition all .15s`,量样式前等 400ms——陷阱 8)。**行操作「修改密码」已接 Modal**(2026-10,Figma 356-9498):420 居中弹窗(✕ 右上 14px svg + 24×24 热区/footer 右对齐;修改对象 sys租户禁用满宽、root/监控用户 radio、原/新密码眼睛显隐、强密码 Switch、确定 toast「密码修改成功」;`.modal-field .input` 满宽);首个 Modal 组件(`#pwd-modal` + 独立遮罩,07 §4.4)。**跨控制器引用陷阱**:`pwdModalApi` 须挂 **window**(主列表委托在 initClusterCard、Modal IIFE 在 initParamCard,函数作用域互不可见——曾因 undefined 静默不打开,eye 点击被穿透的 td 拦截;症状隐蔽,断言须走真实 click 而非 evaluate 直调)。
4. `.js-create` 跳转的 create-cluster.html 与本页共享全局标准——组件改动**双向同步**。
5. figmingo 插件桥未连接:写画布(import_html_replica / execute_plugin_command)需 Figma 桌面端开启插件;纯读取用 REST 即可。
6. 抽屉帮助图标(1282944)为纯视觉,未接 tooltip(cluster-list 无 create-cluster 的 cf-popover 基建);「应用至集群」下拉选项 obcluster-01/02 为演示数据。

## 附:列表页生成描述模板(无设计稿生成)

新列表页可**免设计稿、按文字描述生成**:填写模板(页面/表格/数据/操作/特殊交互/差异声明六段,〔 〕为填写位,缺省走本规范默认值)交给 Claude 即可,生成会话按附录末四步流程执行(读规范 → 壳层拷贝 → 复用基建 → Playwright 冒烟)。模板全文与内嵌填写示例见 `Design-system/20-page-patterns/20-Page Pattern - List Page.md` **附录 A**(同体系模板:21 号向导页 / 23 号确认页;体系总入口见 `Design-system/README.md` § 2.3)。

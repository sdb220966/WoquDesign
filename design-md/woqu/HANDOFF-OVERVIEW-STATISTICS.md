# HANDOFF — 统计结果展示页(overview.html)· 第一篇收尾与第二篇续作上下文

> 更新时间:2026-11-26 · 第一篇会话成果全量沉淀,供新对话「1125概览页面-第二篇」继续
> 页面:`prototypes/odm/overview/overview.html`(一级页面,模块 = overview)
> 规范:`25-Page Pattern - Statistics Page.md` + `08-Chart Specifications.md` §1–§4

---

## 1. 页面定位与现状

- **页面**:ODM「概览」页(25 号统计结果展示页的**首个落地实例**;后续告警统计页/硬件健康概览等同构复用本模板)。
- **设计稿**:Figma `261105ODM`(jniQQEJW06cAUliL3SHTDa)node **0:6196**「01-01概览页面Tab01」,1680×3369。
- **技术栈**:壳层拷贝自 cluster-list(ECharts 5.6.0 **min.js 内联进 HTML** ≈1MB,自包含;IconPark 仍为 CDN 外链);全部图表 ECharts canvas 渲染。
- **验证**:冒烟 `scroll-test/capture-overview.js` **76 断言全绿**;存量回归 `npx playwright test` 22 项全绿。
- **工作区状态**:**全部改动未提交**(main 分支),涉及 CLAUDE.md / README / 01 / 06 / 08 / 25 号 / 6 个壳页 data-href / overview.html / capture-overview.js / HANDOFF-FONT-REPLACE.md。

## 2. 页面结构(五区块,自上而下)

1. **指标卡区**(无外层白卡):4 卡 grid gap 16、卡高 154、64 图标上探 16px(base64 内联)、数值 36/48 **bold**、标题 16/24 **600**、状态行距 26;
2. **告警与诊断**:三等分栏 + 竖分割线;环形图 Doughnut ×2(radius [41,55] 环宽 14,graphic ring 底圈 + 圆心总数 28px **600**)+ 性能诊断 2×2 数值块(32px **600**,「慢SQL」主色链接 + 右向箭头 IconPark 1273587);
3. **一体机主机监控 Top5**:分段 Tab + 「已选图表」按钮(徽标 12)+ 折线图 ×4(「系统负载」4 系列,含 10.73.130.145 色 #547199);
4. **数据库资源监控 Top5**:横向柱状图 ×4(≥80% 标红 error,否则 primary-5;barWidth 42 + showBackground N1);
5. **数据库性能监控**:折线图 ×3(QPS/TPS/客户端连接数)。

## 3. 关键机制(改前必读,详见 08 号)

- **图表引擎**:ECharts 5.6.0(08 §2.1 引入/挂载;§2.2 设计值映射;§2.3 容器几何 216/205/110;§2.4 **数值轴分段规则**:上限 6 段、180px 可整除段距 90/60/45/36/30、段距含 1px 网格线、禁用自适应分段)。
- **确定性渲染**:`animation:false` + **曲线 = 3 组正弦波叠加直接生成 121 采样点**(mulberry32 种子,振幅 50/30/20%、频率 1.5/3.5/6、相位随种子)—— C∞ 无折角;勿用 Math.random / 随机游走+线性插值(有折角,已弃用)。
- **tooltip**(折线):trigger axis,**粒度 = 段距 1/20**(类目 0~26 步长 0.2 共 131);首行完整时间「2026年11月26日 13:19:57」(`sliceTime`,12px **N8** 不加粗);数据行 = 标记点 **6×6** + 名称左 / **数值右对齐**;**宽 260px**;隐藏系列空值过滤。⚠️ `axisLabel.formatter` 第一参是类目值(**数字会被字符串化**),取刻度必须用第二参 index。
- **图例开关**(§4.3):点击统计行 = 隐藏该主机曲线(系列数据置 null + connectNulls:false),行弱化 `.lg-dim`,再点恢复,多行可同时隐藏;表头行固定在 `.lg-body` 滚动区外。
- **图例面板几何**(§4.2):统计列宽 = **行宽 14% ×4**(统计区 width:56%; min-width:320px);**滚动条在面板右内边距 20px 区**(gutter 12 + body padding-right 8);**thumb 8px 居中**(::-webkit-scrollbar-thumb 左右 border 2px transparent + background-clip:padding-box);`.lg-body` 必须重置 `scrollbar-width/color: auto` 才能恢复全局 12px 样式化滚动条(标准 thin 属性会禁用 webkit 伪类,gutter 实测仅 10px)。
- **流体**:区块/图表网格 `minmax(0,1fr)` 无 min-width;window resize → `chart.resize()`;横向滚动阈值 = body min-width **1280**(≥1280 无横滚,<1280 文档级横滚,与其他模块一致)。
- **防折叠**:page-header margin-bottom 16 与指标卡区 **padding-top 16** 并列生效 = 32(相邻 margin 会折叠;对齐设计稿标题→卡身 32px)。
- **图标全部 IconPark**:帮助 1282944(N6,hover 主色)、下钻 1324041 / 展开 1282690(间距 12px)、下拉 1273585、右箭头 1273587、时钟 1258247(N7,距文字 8);动态插入后必须 `renderIconPark()`(陷阱 3)。
- **指标卡图标**:4 张 64×64 PNG base64 内联(`ICON_B64_*`,figma-capture/overview-icons 导出)。
- **refresh**:页头刷新图标 = dispose 全部图表重建(`renderDashboard`)+ spin + toast。

## 4. 本会话已定稿规范(全部已回写)

| 规范 | 内容 |
|---|---|
| **01 号 §1.2「图表颜色」**(新增) | 系列色 10 色板按 chart-series-1→10 顺序取用(1 蓝 #3d88f2 / 2 绿 #41d9a6 / 3 黄 #fac357 / 4 灰蓝 #547199 / 5–10 浅蓝·深绿·黄绿·紫·浅橙·棕);柱状阈值 ≥80% 标红;**排除状态饼图**(严重度饼图用 critical/error/medium 功能色);`--chart-series-1~10` CSS 变量 |
| **08 号 §1 统计卡片** | 结构树 + 规格(154 高/图标上探/总数 bold/标题 600/状态行距 26) |
| **08 号 §2 图表引擎** | ECharts 引入/挂载/映射表/容器几何/§2.4 数值轴分段规则 |
| **08 号 §3 环形图** | Doughnut 41/55 环宽 14/扇区语义色与顺时针顺序/圆心总数/图例 |
| **08 号 §4 图例** | 结构/统计列宽 14%/表头固定数据行滚动/滚动条右缘 20px 区/图例开关交互 |
| **25 号(改名)** | `25-Page Pattern - Statistics Page.md`(**统计结果展示页**,概览/告警统计/硬件健康概览同构;概览 = 首个实例);§7 差异声明 9 条 |
| **06 §7.3 互引** | 图表内 tooltip 气泡皮肤沿用 06,专有行为归 08 号 |
| **README/CLAUDE.md** | 08/25 状态与索引更新;overview 注册 §3 |

## 5. 验证与工具

- `node scroll-test/capture-overview.js` → **76 断言**(区块几何/ECharts option/tooltip/图例开关/滚动条规范/导航/流体阈值);截图 `overview.png`。
- `npx playwright test`(scroll-test)→ 22 项存量回归。
- Figma 读取:figmingo MCP REST(get_metadata/get_screenshot)或副本 spec:`figma-capture/odm-overview.spec.json`;分区截图 `figma-capture/odm-*.png`。

## 6. 本会话新增陷阱(累积清单续编)

17. **ECharts 类目 formatter**:第一参是类目值(数字类目会被字符串化),取索引必须用第二参 index(否则刻度全空串)。
18. **标准滚动条属性禁用 webkit 伪类**:`scrollbar-width/color` 非 auto 时 Chrome 121+ 忽略 `::-webkit-scrollbar-*`;需 12px 样式化滚动条的容器必须重置为 auto(实测 thin 下 gutter 仅 10px)。
19. **相邻 margin 折叠**:区块上间距用 `padding-top` 而非 margin-top 才能与页头 margin-bottom 并列相加(概览指标卡 32px 口径)。
20. **headless 不绘制滚动条**:Playwright 截图像素采样采不到 thumb(真实 Chrome 正常);滚动条断言走计算样式(`getComputedStyle(el,'::-webkit-scrollbar-thumb')`,同 capture-param-drawer.js 手法)。
21. **曲线平滑**:随机游走+线性插值在锚点边界产生折角(C0);要绝对平滑用正弦叠加直接生成采样点(C∞),种子保证确定性。

## 7. 环境注意

- figmingo 桥:多会话残留 MCP 实例会抢占 39220(本会话踩过)——连接前核对 hello fileName + get_file_info;驱动脚本/独立实验优先,不依赖 MCP 工具。
- 内网参考页 `172.22.0.5:18080`(OCP)需登录;**凭据不得写入任何文件/脚本**,捕获脚本用后即删(本会话已执行)。
- 概览页素材/捕获件:`figma-capture/`(echarts.min.js、overview-icons、odm-overview.spec.json、参考页截图 ref-hp-*.png / ref-host-perf.json)。

## 8. 待办 / 第二篇可能的续作方向

1. **工作区提交**(全部未提交;建议按 CLAUDE.md 惯例精确到文件名 add,勿带 figma-capture 截图)。
2. 分段 Tab 目前仅切换 active 演示态 —— **数据集联动**待接入(如 CPU与内存/磁盘文件系统/网络 三组图表切换)。
3. 「已选图表」按钮、下钻/展开图标仅 hover 态,未接行为。
4. 头部筛选触发器有下拉面板但不联动图表数据。
5. 后续同构页面:告警统计页、硬件健康概览(复用 25 号模板 + 08 号组件)。
6. 图例开关状态在刷新后重置(可考虑持久化,暂未做)。

## 9. 新对话启动语(复制即用)

> 读取 design-md/woqu/HANDOFF-OVERVIEW-STATISTICS.md(统计结果展示页第一篇交接),继续「1125概览页面-第二篇」:先通读 §1–§8,页面与规范已定稿且未提交,按我的指示继续。

# 08 组件规范:图表与统计展示(Chart Specifications)

> 状态:🟨 编写中 —— §1 统计卡片、§2 图表引擎(ECharts)、§3 环形图、§4 图例 2026-11 定稿;柱状图/折线图组件级规格(锚点/曲线形态细则)待沉淀(引擎/映射/几何已在 §2)。
> 组件层规格:组件怎么长、怎么交互 —— 页面模板层(20 号系)通过 § 编号引用,不复制本文内容。

---

## 1. 统计卡片(Stat Card)

指标概览卡片:总数 + 分类状态行的统计展示块,用于统计页指标卡区(组合规则见 25 号 §3.2)。2026-11-25 定稿,实例:`prototypes/odm/overview/overview.html`(Figma `261105ODM` 0:6196)。

### 1.1 结构

```
.stat-card(154 高,白底,radius 8,阴影 0 2px 4px rgba(19,32,57,.08))
├─ .stat-icon    64×64 图标,上探卡顶 16px(top:-16; left:24)——容器需预留上探空间
├─ .stat-num     总数,36px/48px bold N10,居中(top:56; left:24; width:64)
├─ .stat-num-label 「总数量」14px/22px N8,居中(top:108; left:24; width:64)
├─ .stat-title   卡片标题 16px/24px 600 N10(top:20; left:120)
└─ .stat-rows    状态行 ×N(top:60; left:120)
```

### 1.2 规格

| 项 | 值 |
|---|---|
| 卡片高度 | 154px |
| 圆角 / 阴影 | radius 8 / `0 2px 4px rgba(19,32,57,.08)`(同区块卡片,25 号 §3.1) |
| 图标 | 64×64,左 24,**上探卡顶 16px**(absolute top:-16) |
| 总数(`.stat-num`) | 字号 36px / 行高 48px / **font-weight: bold** / N10 |
| 总数标签(`.stat-num-label`) | 14px/22px / N8 |
| 卡片标题(`.stat-title`) | 16px / 24px / **font-weight: 600** / N10 |
| 状态行 | 行高 22px、行距 26px(flex gap 4) |
| 状态点 | 8×8 圆点,语义色:success / error / `--color-neutral-4`(其他);与文字间距 8 |
| 状态文字 | 标签与数值均 14px/22px **N10**(颜色语义只由圆点承担,数值不上色) |

### 1.3 行为

- 卡片静态展示,无 hover 态(可跳转型指标卡待需要时扩展);
- 状态行数值为纯文本;状态点配色按语义取 Functional 色(01 号 Foundations)。

### 1.4 Token 引用

- 色彩:Neutral 4/8/10、Success、Error —— `01-Foundations.md`
- 圆角:`--radius-lg`(8)

---

## 2. 图表实现引擎(ECharts)

2026-11-25 定稿(概览页首次落地):折线图/横向柱状图/饼图统一以 **ECharts 5.x** 实现,设计稿视觉值经本节映射表配置,**不再手写 SVG 图表几何**。

### 2.1 引入与挂载

| 项 | 规则 |
|---|---|
| 引入方式 | `echarts.min.js`(~1MB)**整文件内联进页面 `<script>`**,保持自包含、离线可用;不用外链 CDN(IconPark 仍为外链,先例保留) |
| 版本 | 5.6.0(来源 jsdelivr;升级只换内联文件) |
| 挂载 | 每图一个**定高容器 div** → `echarts.init(el)` + `setOption(option, true)`;刷新 = dispose 全部后重建 |
| 流体宽度 | 容器 `minmax(0, 1fr)`,`window resize → chart.resize()`(不用 viewBox 压缩) |
| 动效 | **`animation: false`** + 确定性数据(种子驱动,见 §2.3 折线图行)→ 刷新前后渲染一致,截图可复现 |
| 字体 | `option.textStyle.fontFamily` = 页面 `--font-family` 同值 |

### 2.2 设计值 → ECharts 映射表

| 设计值 | ECharts 取值 |
|---|---|
| 系列色(定义见 **01 号「图表颜色」**:10 色板按 `chart-series-1 → 10` 顺序取用,前四位 1 蓝 `#3d88f2` / 2 绿 `#41d9a6` / 3 黄 `#fac357` / 4 灰蓝 `#547199`) | `series[].lineStyle.color / itemStyle.color`(顺序 = Top 主机/系列序) |
| 曲线平滑(Smoothed Line) | `series[].smooth: true`,线宽 2,`showSymbol: false` |
| 网格线 N3 `#e3e7ed` | `splitLine.lineStyle.color`(柱状图竖网格线 = `xAxis.splitLine`) |
| 轴标签 12px/18px N7 `#6b778e` | `axisLabel: { fontSize:12, lineHeight:18, color:'#6b778e' }` |
| 轴线/刻度隐藏 | `axisLine.show:false` + `axisTick.show:false` |
| tooltip 白底/6 圆角/两级阴影/12-18 字号 | 白底 tooltip 样式(对齐 06 §7.3 气泡规格);折线 `trigger:'axis'`,柱状/饼图 `'item'` |
| 饼图底圈 `#e2e8f3` | `graphic.ring` r=55/r0=41(环形,环宽 14);圆心总数 = `graphic.text`(28px N10,位于中孔) |
| 饼图扇区自 12 点顺时针 | `startAngle: 90`(默认顺时针),`label/labelLine` 隐藏 |
| 柱状条轨 + hover 外扩带(透明色,白底合成 **N1/N2**;直角,barWidth 42,外扩带上下各 8px) | **graphic 自绘两层 rect**,不用 `showBackground`(仅整系列级,无法逐行联动 hover,且不支持透明叠加);实现见 **§2.5** |
| 柱状值 ≥80% 标红 | `data[].itemStyle.color` 三元(error / primary-5) |

### 2.3 容器几何(1680 设计宽)

| 图型 | 容器高 | grid | 备注 |
|---|---:|---|---|
| 折线图 | 216px | `{left:80, right:0, top:9, bottom:27}` | 绘图 180;数值轴分段按 **§2.4**(当前页面最多 5 段 / 36px);曲线左右内缩 **≈23px**(类目轴两端各 5 null,131 类目 0~26 步长 0.2);**x 刻度 7 点均分 6 段**(类目步长 4,段距 ≈91px @1680,设计约束 80~160px),时间标签居中对齐各自时间点;**tooltip 粒度 = 段距 1/20**:曲线 **121 采样点由 3 组正弦波叠加直接生成**(振幅 50%/30%/20%、频率 1.5/3.5/6、相位随种子)—— C∞ 连续无折角;悬浮显示所在小时间片的完整时间(格式 `2026年11月26日 10:41:23`,12px N8 `#4e5b74` 不加粗);**数据行 = 标记点 6×6 + 系列名左对齐 / 数值右对齐**(行内两端对齐);隐藏系列不显示;**tooltip 宽 260px**;图例规格与交互见 **§4** |
| 横向柱状图 | 205px | `{left:140, right:24, top:0, bottom:25}` | 绘图 180;**最右侧 100% 轴线距容器右缘 24px**——`right:0` 时末段网格线压在容器末像素列、标签右半溢出,均被裁切;数值轴(横向)分段按 **§2.4**;类目轴自下而上(第二行在前),band 中心 45/135 |
| 饼图 | 110px | — | 环形 Doughnut:`radius:[41,55]`(环宽 14)、`center:[55,55]`;底圈 = graphic ring r0/r 同径 |

> 折线图下方的统计图例面板(Mean/Max/Min/Last)为 **HTML 自绘**(非 ECharts legend 形态),完整规格见 **§4 图例**。

**数量-垂直高度分配(横向柱状图,定高方案)**

2026-11-26 定稿:容器高恒 **205**(绘图区 180),行数增加不撑高卡片;行距走 §2.4 同一条 180 整除梯子 `pitch = 180 ÷ N`,柱宽随行数收窄:

| 行数 N | pitch | barWidth | hover 外扩(§2.5) | 行间净空(= pitch − barWidth) |
|---:|---:|---:|---:|---:|
| 2 | 90 | 42 | ±8 | 48 |
| 3 | 60 | 32 | ±6 | 28 |
| 4 | 45 | 24 | ±4 | 21 |
| 5 | 36 | 20 | ±4 | 16 |

- 行中心(band 中心)= `pitch/2 + i×pitch`(2 行时 45/135);hover 带高 = barWidth + 2×外扩。
- 净空为推导值,不是独立参数;N≥4 时外扩带会略越入邻行空白区(同 OCP 行为,可接受)。
- 行数 <2 按 2、>5 按 5 取值(Top5 上限)。

### 2.4 数值轴分段规则(折线图 / 横向柱状图通用)

2026-11-26 定稿:

1. **分段上限 6 段**(7 个标签),每段 **30px** —— 绘图区数值轴向固定 180px,可整除的段距为 **90 / 60 / 45 / 36 / 30px**(段数 2~6),保证每段像素为整数。
2. **段距含 1px 网格线本身**(行距口径同 06 §4.4):如 45px 段距 = 净空 44 + 1px 网格线;轴标签(height 18px)中心对齐网格线。
3. 当前页面实况:折线图 4 段(45px)/ 5 段(36px);柱状图数值轴 0~100%、interval 20 → 5 段(36px)。
4. 新增图表选分段数时,从 2~6 段中取值并使**数值间距为可读整数**(如 2.0/0.5/10%/2000 次/s),不使用 ECharts 自适应分段。

### 2.5 横向柱状图 hover 高亮带(active-region,透明色方案)

2026-11-26 定稿,复刻 OCP 参考页(概览「租户资源使用 Top5」,AntV G2 `active-region` 交互);透明色按 Woqu 中性阶反推。实例:`prototypes/odm/overview/overview.html`(数据库资源监控 Top5)。

**色彩方案(透明色,hover 整带均一)**

| 层 | 取值 | 白底合成 | 说明 |
|---|---|---|---|
| 条轨层(idle) | `rgba(222, 232, 245, 0.3)` | **N1** `#f5f8fc` | 每行一条,42 高(barWidth 同);**hover 行隐藏** |
| hover 外扩带层 | `rgba(205, 215, 228, 0.3)` | **N2** `#f0f3f7` | hover 行显隐,上下外扩 **±8/±6/±4/±4(按行数,取值见 §2.3 分配表)**,**单层接管整带** |
| hit 层 | 全透明 `rgba(0,0,0,0)` | — | 恒可见,承接整行宽命中(见实现要点) |

- hover 时该行条轨隐藏、外扩带单层覆盖整带(高 = barWidth + 2×外扩,2 行时 58)→ **整带均一 N2 合成色**,无行内/外扩色差接缝。
- OCP 实测为双层叠加(外扩带垫底 + 原条轨在上,各 30%,行内合成 α0.51),白底合成后行内与外扩仅差 4/255,视觉近似均一;Woqu 取**精确均一**的单层方案。
- 修正记录(2026-11-26):首版双层方案(条轨恒显 + 外扩带叠加)在行内/外扩边界产生 7/255 色差接缝(白底合成 ≈233 vs ≈240),肉眼可辨,已弃用;改为「hover 行条轨隐藏 + 外扩带单层接管 + 独立 hit 层」现行结构。
- 基色反推公式:`c = (N − 0.7×255) / 0.3`(N = 目标中性色各通道);透明度 0.3 沿用参考页实测 0.302。
- 透明版相对实心 N1/N2 的意义:垫在**非白底**(斑马纹行、N1 卡面)上时正确透出底色;白底上两者像素级一致。

**交互行为**

| 项 | 规则 |
|---|---|
| 触发 | 鼠标移入柱行**任意位置**触发——柱条、值标签、**右侧灰轨全行宽**均可(整行 = hit 区);移出图表或落到行间空白区 → 复位 |
| 不变项 | 柱条本体色/粗细不变(阈值标红逻辑照旧);tooltip 照常(`trigger:'item'`);cursor 不变(无手型) |
| 行间切换 | 直接换行高亮,无需先复位 |

**实现要点(ECharts)**

- 三层 graphic rect,均 `z:1`(压在柱条与网格线之下);几何用 `convertToPixel` 求(x 轴 0/max 定左右缘,y 轴类目中心定行 y)。
- **整行触发(hit 层)**:每行一个全透明 rect(`silent:false` + 元素级 `onmouseover`/`onmouseout`)承接整行宽命中——条轨层与外扩带均 `silent:true`;柱条本体(z 在上)走 chart `mouseover`(componentType series),两通路互补。hit 层必须独立且恒可见:**zrender 不对 `invisible` 元素做命中测试**,若用条轨兼作 hit 区,hover 行条轨隐藏的瞬间 hit 即丢、高亮带闪断。
- **均一整带**:hover 行条轨 `invisible` 隐藏,外扩带(58 高)单层接管;外扩带恒在 option 中,以 `invisible` 显隐(避免 setOption merge 残留)。
- 事件:`mouseover`(两条通路,见上)/ `mouseout` / `globalout` 重画;`window resize → chart.resize()` 后按新几何重画并复位 hover 态。
- 不用 `showBackground`:仅整系列级(无法逐行联动 hover),且不支持透明叠加分层。
- 参考页原色(条轨 `rgba(225,232,242,.3)`、外扩带 `rgba(205,215,235,.3)`)为 G2 默认皮肤,**不采用**,基色按 N1/N2 精确反推。


---

## 3. 环形图(Doughnut Chart)

占比构成展示:分类占比 + 中孔总数,用于统计页汇总区(告警信息/日志追溯)。2026-11-25 由全圆饼改定环形,实例:`prototypes/odm/overview/overview.html`(Figma `261105ODM` 0:6196)。

### 3.1 结构

```
.pie-echarts(110×110 容器)
├─ graphic.ring   底圈,r=55 / r0=41(环宽 14),fill #e2e8f3 —— 表示"全量"的灰底环
├─ series.pie     扇区环,radius:[41,55],startAngle:90(12 点起,顺时针)
└─ graphic.text   圆心总数,28px N10,位于中孔(cx=cy=55)
```

### 3.2 规格

| 项 | 值 |
|---|---|
| 容器 | 110×110px |
| 环形 | **外径 55 / 内径 41,环宽 14**(`series.radius:[41,55]`,底圈 graphic ring 同径) |
| 底圈色 | `#e2e8f3`(≈N2/N3 之间的冷灰;语义 = 尚未覆盖的余量) |
| 扇区配色 | 按严重度语义:高危 `--color-critical #b8004e` / 严重 `--color-error #f53f3f` / 警告 `--color-medium #ff7937` |
| 扇区顺序 | **自 12 点顺时针按严重度降序**(严重 → 警告 → 高危;`startAngle: 90`) |
| 圆心总数 | 28px / **600** / N10,居中于中孔(中孔直径 82,容纳无碍) |
| 标签 | `label / labelLine` 隐藏(占比信息由图例承担);`emphasis.scale: false` |
| tooltip | item 触发,`{b}: {c}({d}%)`,白底气泡(§2.2 通用样式) |

### 3.3 图例(环形图下方,HTML 自绘)

- 位于环形下 16px,整行水平居中,项间距 32;
- 项 = 圆点 12×12(扇区同色)+ 8 + `标签：`14px/22px `#5c6b8a` + 4 + 数值 14px/22px N10;
- 数值不上色,颜色语义只由圆点承担(同统计卡片 §1.2 状态文字口径)。

### 3.4 行为

- 静态展示;hover 扇区出 tooltip,不缩放(`emphasis.scale: false`);
- 动效关闭(§2.1 全局规则)。

### 3.5 实现引用

- 引擎与挂载:§2 图表实现引擎;容器几何:§2.3;
- Token:Neutral/Functional 色 —— `01-Foundations.md`。

---

## 4. 图例(Chart Legend)

折线图下方的统计图例面板(Mean/Max/Min/Last 统计表):**HTML 自绘**,非 ECharts legend 形态。2026-11-26 定稿;组合位置见 25 号 §3.4(折线下方 16px)。

### 4.1 结构

```
.lg-panel(N1 底 radius 4,padding 4px 0 4px 12px)
├─ .lg-row.lg-head  表头行(固定,不滚动;Mean/Max/Min/Last 主色 12/18 右对齐;
│                   padding-right 20px 与数据行右缘对齐)
└─ .lg-body         数据行滚动区(max-height 72 = 3 行 ×24,超出内滚)
     └─ .lg-row     数据行 ×N(高 24,可点击)
          ├─ .lg-chip   色签 12×2 radius 1(系列色,01 号「图表颜色」)
          ├─ .lg-name   主机名 12/18 N7,超宽 ellipsis(flex:1 min-width:0)
          └─ .lg-stats  统计区(4 列 Mean/Max/Min/Last)
```

### 4.2 规格

| 项 | 值 |
|---|---|
| 面板 | N1 底 / radius 4 / padding `4px 0 4px 12px` |
| 数据行 | 高 24;色签 12×2 radius 1 + 8 + 主机名 12/18 N7 + 统计区;数值 12/18 N10 右对齐 |
| **统计列宽** | **每列 = 行宽 14%**(统计区 `width: 56%; min-width: 320px` → 列最小 80px) |
| 数据行滚动区 | max-height **72**(3 行),超出内滚;滚动条规格见下 |

**滚动条**(06 §4.7.4 全局标准:12px / thumb N3→hover N5 / radius 6 / 轨道透明),**位于面板右内边距 20px 区域内**:

- `.lg-body` 设 `scrollbar-gutter: stable` + `padding-right: 8` → gutter 12 + 8 = 20,行内容恒距面板右缘 20px,有无滚动条不位移;
- `.lg-body` 需重置 `scrollbar-width/color: auto` 以恢复全局 ::-webkit-scrollbar 12px 样式(标准 thin 属性会禁用 webkit 伪类,gutter 实测仅 10px);
- **thumb 8px 居中于 12px 滚动区**:`::-webkit-scrollbar-thumb` 左右 `border: 2px solid transparent` + `background-clip: padding-box` 裁切;
- 表头行补 `padding-right: 20px` 与数据行右缘对齐。

### 4.3 交互

- **图例开关**(借鉴 OCP 参考页 monitor/cluster「数据库性能」折线图交互,2026-11-25):点击数据行 = **隐藏该主机曲线**(行弱化 `opacity: .4`),再点 = 恢复;多行可同时隐藏;实现 = 隐藏系列数据置 null(`connectNulls: false` 不绘制);
- 隐藏系列不出现在 tooltip 中(空值过滤);
- 表头行不可点击(`cursor: default`)。

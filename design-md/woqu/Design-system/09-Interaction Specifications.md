# 09 交互规范(Interaction Specifications)

## 1. 文档目的与定位

### 1.1 定位

本文档是**组件层(00–09)的行为规则层**,定义所有跨组件的交互行为标准:

| 问题 | 归属文档 |
|---|---|
| 组件长什么样(尺寸/颜色/状态) | `07-Feedback Components.md` 等组件规范 |
| 什么场景选哪个组件 | 07 §2.1 反馈层级表 |
| 组件**如何出现、如何消失、在哪个层级、如何响应键盘** | **本文档(09)** |
| 区域如何组装成页面 | `10`–`12` Page Pattern 文档 |

### 1.2 引用原则

- 本文与组件规范之间遵循 **Never duplicate**:组件的样式规格一律引用 § 号,本文只写行为参数(时长/层级/焦点/时机)。
- 组件的进出场动画参数**只存在于本文 §2.3**,组件规范不重复定义。
- **来源标注**:各条文后括注收编来源(如「(06 §7.2)」)。组件自身特有行为(尺寸、文案、API)仍以组件规范为准;凡标注「全局」的条文适用于所有组件与页面。

---

## 2. 动效体系(Motion)

### 2.1 时长档位

全局只允许三档时长,禁止自造第四档(如 100ms、250ms、400ms):

| 档位 | Token | 值 | 适用 | 典型场景 |
|---|---|---|---|---|
| Fast | `--duration-fast` | **150ms** | 颜色/透明度/边框等属性微变 | hover、按下、焦点态、开关切换 |
| Base | `--duration-base` | **200ms** | 一般位移、展开收起、尺寸变化 | 下拉展开、折叠面板、卡片位移 |
| Slow | `--duration-slow` | **300ms** | 浮层进出场、大位移 | Drawer 滑入、Modal 缩放淡入 |

规则:

- 浮层进出场同档位;出场可以更快,但不得低于 Fast。
- 循环动画(Spin 旋转、Skeleton 渐变、Progress 流动)不受三档约束,使用 linear 或专用时长。
- 存量映射:`0.12s → Fast(0.15s)`、`0.2s/0.25s → Base(0.2s)`、`0.3s → Slow(0.3s)`。

### 2.2 缓动函数

| Token | 值 | 用途 |
|---|---|---|
| `--ease-standard` | `ease` | 默认。纯属性变化(color / background / border / opacity / box-shadow) |
| `--ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | 浮层**进入**(decelerate:快出缓停) |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | 浮层**离开**(accelerate:缓出快走) |

规则:

- 位移类浮层进出场(translateX/Y / scale)应使用 `--ease-enter` / `--ease-exit`;简单属性变化直接用 `ease` 即可。
- **禁止弹性曲线**(bounce / elastic / overshoot):企业产品追求确定性,不做弹跳动效。

### 2.3 组件进出场参数表

唯一权威出处。组件规范(07)与页面模式(10–12)引用本表,不自行定义:

| 组件 | 进场 | 出场 | 组件规格 |
|---|---|---|---|
| Drawer | mask Fast 淡入;panel **Slow 右滑入**(`translateX(100%) → 0`,ease-enter) | 同速反向(ease-exit) | 07 §4.2 |
| Modal | mask Fast 淡入;panel **Base 淡入 + 轻位移**(`translateY(8px) → 0` + opacity) | 同速反向 | 07 §4.4 |
| Message / Toast | **Base** 下移淡入(`translateY(-8px) → 0`) | **Fast** 淡出 | 07 §4.3 |
| Notification | **Base** 右滑入(`translateX(8px) → 0`) | **Fast** 淡出 | 07 §4.5 |
| Dropdown / Select 浮层 | **Fast**(`opacity 0→1` + `translateY(-4px) → 0`) | **Fast** 反向 | — |
| Popconfirm | **Fast** 淡入 + 轻缩放(`scale(0.96) → 1`) | **Fast** 反向 | 07 §4.6 |
| Popover | **Fast** 淡入 | **Fast** 淡出 | 07 §4.12 |
| Tooltip | **Fast** 淡入(§6.4 显示延迟) | **Fast** 淡出 | 06 §7.3 |
| Card(hoverable) | **Fast** 阴影浮起(Level-1 → Level-2) | **Fast** 还原 | 06 §3.4 |
| 表格行展开按钮(±) | 竖线 **Slow** rotate 90° 收合为「−」,禁弹性回摆 | 反向 | 06 §4.9.8 |
| 状态点波纹(Unhealthy) | `::after` 同色圆环 1.2s infinite ease-in-out 扩散淡出(scale .8→2.4),仅警示态;稳定态不加动画 | — | 06 §9.5 |
| Skeleton | 渐变扫过循环(~1.4s,linear,不属三档) | — | 07 §4.9 |
| Spin | 匀速旋转(linear) | — | 07 §4.10 |

### 2.4 通用规则

- **动画属性白名单**:`opacity` / `transform` / `color` / `background` / `border-color` / `box-shadow`。优先 `transform` 实现位移;布局属性(`top`/`left`/`width`/`height`)禁止参与过渡——唯一例外:折叠面板的 `max-height` 展开。
- **关联元素动效同步**:同一状态变化涉及的视觉关联元素必须使用相同时长与缓动——如表格行 hover 时 `tr` 与 sticky `td` 必须同步过渡,否则中间列渐变、固定列瞬间跳变(06 §4.7.6)。刻意分层的组合(mask 与 panel 不同档)除外。
- 新增动效前先查 §2.3 参数表;表中没有的新组件按「浮层用 Base、微反馈用 Fast」归档,并回写本表。

---

## 3. 层级体系(Z-index)

### 3.1 分段总览

| 段 | 范围 | 归属 | 管理方式 |
|---|---|---|---|
| 表格内部层 | 1–9 | sticky 列、嵌套子表 | 06 §4.7 / §4.9 已定义,引用不复制 |
| 页内层 | 10–899 | 页内 sticky 区 + 页内浮层 | 推荐档位(§3.3)+ 两条铁律(§3.4) |
| 全局浮层段 | ≥900 | 全局浮层组件 | **登记制**,全局唯一值(§3.2) |

### 3.2 全局浮层栈(登记制)

以下值为全局唯一,任何页面不得自造 ≥900 的其他值:

| 值 | 组件 | 说明 |
|---|---|---|
| 900 | Drawer 遮罩 | 与 12 Drawer Page 一致 |
| 901 | Drawer 面板 | |
| 1000 | Modal 遮罩 | |
| 1001 | Modal 面板 | |
| 1050 | **弹层内浮层**(Modal/Drawer 内部的下拉、气泡) | 高于 Modal/Drawer 面板,保证面板内交互可用 |
| 1100 | Popover / Popconfirm | Popconfirm 与 Popover 同段(07 §4.6「高于普通浮层」即指本段) |
| 1200 | Tooltip | **气泡类最高**:说明信息必须始终可读 |
| 2000 | Message / Notification | 全局最顶层 |

规则:

- 全局段浮层(≥900 的面板、Popover、Tooltip、Message)**必须挂 body 根层**(`position: fixed`),避免被中间 stacking context 封装(cluster-list 的 `page-title-tip` 已验证此模式)。
- Modal / Drawer 内部的下拉浮层:使用 1050 段;若实现为挂 body,同样用 1050。

### 3.3 页内推荐档位(10–899)

页面自管,但**同类组件必须同值**,推荐按下表取值:

| 值 | 归属 |
|---|---|
| 1–9 | 表格 sticky 列、嵌套子表(06 §4.7 / §4.9) |
| 50 | 页内 sticky 区(sticky 表头) |
| 99 | 吸底操作栏(`footer-bar`:Wizard `step-actions`、确认页 `footer-actions`;低于页头 100,2026-11-03 由 50 升档) |
| 100 | 页面 sticky 页头(`app-header`)、fixed 侧栏 |
| 200 | 页内下拉浮层(`select-dropdown`、`zone-host-dropdown`) |
| 300 | 页内 popover(密度设置、筛选面板等小型弹层) |
| 400 | 页内 tooltip(表头筛选提示等) |

页内关系与全局段一致:**tooltip(400)> popover(300)> dropdown(200)> sticky 区(100/50)**。

### 3.4 两条铁律

无论取值如何,以下两条必须成立:

1. **浮层高于 sticky 区**:任何浮层(下拉/气泡/弹窗)必须高于其可见范围内的所有 sticky / fixed 区域。
2. **遮罩高于一切**:遮罩(mask)必须高于本页全部内容(含页头/侧栏/底栏);被遮罩的元素不得与遮罩同值。

> **Stacking context 注意**:`opacity < 1`、`transform`、`filter` 会创建新的 stacking context,使内部 z-index 与外部失去比较意义。给 sticky 列做阴影联动时依赖此特性(06 §4.7);新增浮层时检查祖先链,勿把全局段浮层放进带 transform 的容器内。

### 3.5 与其他文档的数值对齐

本表为 z-index 的**唯一权威**;其他文档与本表冲突时以本表为准:

| 文档 | 数值 | 状态 |
|---|---|---|
| 02-Layout(页头) | ~~1000~~ → **100** | 已修正(原 1000 与 Modal 遮罩冲突) |
| 06 §4.7 / §4.9(表格内部) | 1–5 | 保持,已符合本体系 |
| 06 §7.2(Tooltip 层级描述「1000+」) | → **1200** | 已修订(2026-10-30),引用本表登记值 |
| 07 §6.2 Token(`1060` / `2050`) | 废弃,→ **1100 / 2000** | 已修订(2026-10-30) |
| 07 §4.5「Notification 低于强阻断弹窗」 | 以本表为准:2000 为全局最高 | 已修订(2026-10-30) |
| 07 §3.1 / §4.2 遮罩色(`rgba(0,0,0,.45)` / `rgb(19,32,57)`) | 废弃,以 §4.1 `rgba(19,29,48,.45)` 为准 | 已修订(2026-10-30) |
| 11-Wizard(`step-actions`) / 13-Confirm(`footer-actions`) | ~~50~~ → **99**(吸底操作栏档,低于页头 100) | 已修订(2026-11-03,对齐 OCP footer-bar 形态) |
| 12-Drawer(mask / panel) | 900 / 901 | 保持,登记制收录 |

---

## 4. 浮层与滚动行为(Overlay & Scroll Behavior)

### 4.1 遮罩

- 颜色:`rgba(19, 29, 48, 0.45)`(N10 @45%,与 12 Drawer Page 一致)。
- 淡入:Fast(150ms);显隐由 `.show` 类切换 `opacity` + `pointer-events`。

### 4.2 关闭路径

| 浮层 | 关闭路径 |
|---|---|
| Modal / Drawer | ① 右上/标题区 ✕ 按钮 ② 点击遮罩 ③ Esc,三路径齐备(12 §4.4 已定,推广至所有 Modal) |
| Popconfirm / Popover / Dropdown | 点击外部 + Esc;不提供 ✕ 按钮 |
| Tooltip | 仅 hover 移出 / 焦点离开即消失,无点击关闭 |

- 例外:表单有未保存修改时,Drawer 可拦截关闭并二次确认(引用 07 §2.1 强阻断确认)。
- **关闭后状态**:Modal / Drawer 关闭后应销毁内部表单状态(或下次打开时重置),避免残留旧数据(07 §4.2;cluster-list 参数抽屉已实现「关闭后重置表单」)。

### 4.3 滚动锁定

| 浮层 | 打开时 body 滚动 |
|---|---|
| Modal / Drawer | **锁定**(`overflow: hidden`),面板内滚动区独立滚动;关闭后恢复滚动位置 |
| Message / Notification / Popover / Tooltip / Dropdown | 不锁定 |

- 锁定目标是**文档根**(`html { overflow: hidden }`,07 §4.2);锁定期间背景页自身的滚动条(横/纵)不得与浮层内滚动条并排出现。

### 4.4 多浮层堆叠

- **同类叠放**(如 Modal 上再开 Modal):后开者在同段内 +1(1001 → 1002)。
- **跨类分层**:按 §3.2 全局栈天然分层;低段浮层打开期间,高段浮层(如 Tooltip)仍必须可见。
- 关闭顺序无强制,但 Esc 应关闭**最上层**浮层。
- 多层 Drawer 应谨慎使用,避免复杂嵌套(07 §4.2);嵌套不可避免时按同段 +1 叠放。

### 4.5 展开方向与翻转

- 下拉浮层默认向下展开(`bottomLeft`);表格右侧操作列的下拉用 `bottomRight`,避免浮层溢出视口(04 §6.4)。
- 触发器靠近视口底部、剩余空间不足一个浮层高度(经验值 **200px**)时,**向上翻转**(dropup)(04 §5.7 / §6.4)。分页区 `page-size` 下拉位于页面底部,**必须向上展开**。
- dropup 实现:`.custom-select.dropup` 变体(`bottom: calc(100% + 4px); top: auto;`)。

### 4.6 浮层定位跟随(全局,适用所有下拉/气泡类)

- 浮层打开期间,**窗口 resize 与任何滚动容器的滚动都必须重定位**,保持与触发框左对齐、同宽、贴其下方——否则触发框移动后浮层停留在打开时刻的快照,出现错位(05 §5.1)。
- JS 定位浮层:监听 `window resize` + 相关滚动容器 `scroll`,重跑同一个**定位函数**——定位函数是 top/left/width/max-height 的**单一来源**,打开与跟随共用,禁止两处各写一份(05 §5.1)。
- 纯 CSS 定位的浮层(absolute 于锚点,如 `top: calc(100% + 4px)`)随锚点自动跟随,无需监听。
- 浮层置于 `overflow-x: auto` 滚动容器**之内**时,容器会把纵向也隐式裁剪(`visible` 计算为 `auto`),展开的浮层会被裁剪——应将浮层**移挂**到定位坐标系一致的外层容器(实现样例:cluster-list 抽屉表格内嵌下拉移挂 drawer-body 层,12 §3.4)(05 §5.1)。
- 气泡类定位:Tooltip / Popover 位于触发元素**上方 8px**、水平居中;箭头对准触发元素(水平位置随触发元素计算,钳制在气泡内边距内);靠近视口边缘时整体收拢、箭头仍指向触发元素(06 §7.2 / §7.3、07 §4.12)。
- **禁止以宿主伪元素(`::before`/`::after`)承载气泡**(06 §7.2):宿主的 transform 动画(如刷新图标旋转)会连带气泡旋转,且气泡受宿主 stacking context 封装被 sticky 区遮挡——气泡必须挂 body 根层 + JS 视口定位(§3.2 全局段规则)。

### 4.7 滚动联动与滚动条

- **嵌套滚动**:内层滚动容器使用 `overscroll-behavior: contain`,wheel/scroll 事件不冒泡到外层,避免链式滚动(06 §4.9.4)。
- **滚动条全局标准**(06 §4.7.4,适用所有滚动容器——表格、侧边栏、下拉选项区、抽屉滚动区、文档级):
  - 粗细 **12px**(横 `height` / 纵 `width` 通用)。
  - thumb:默认 `--color-neutral-3`,**hover 与 active(拖动)均加深为 `--color-neutral-5`**,圆角 6px。
  - track:透明。
  - Firefox:`scrollbar-width: thin` + `scrollbar-color: var(--color-neutral-3) transparent`。
  - 实现:**全局通配选择器**(`*::-webkit-scrollbar*`)置于页面样式最前,任何滚动容器零配置自动统一,禁止按容器单独定义。

---

## 5. 焦点与键盘(Focus & Keyboard)

### 5.1 焦点管理

| 浮层 | 打开时 | 关闭后 |
|---|---|---|
| Modal | 焦点移入面板(默认首个可交互元素;破坏性操作默认落在**取消**按钮) | 焦点归还触发元素 |
| Drawer | 焦点移入面板 | 焦点归还触发元素 |
| Popconfirm | 焦点移入气泡 | 归还触发元素 |
| Dropdown | 焦点留在触发器,方向键导航选项 | — |
| Tooltip | 不抢焦点 | — |

- **焦点陷阱**:Modal / Drawer 开启期间,`Tab` 循环限制在面板内部,不得落到遮罩后方页面。

### 5.2 键盘操作表

| 按键 | Modal / Drawer | Dropdown | Popover / Popconfirm | Tooltip |
|---|---|---|---|---|
| `Esc` | 关闭最上层 | 关闭 | 关闭 | — |
| `Tab` | 面板内循环 | 移出即关闭 | 气泡内循环 / 移出关闭 | — |
| `Enter` / `Space` | 激活当前聚焦按钮 | 选中当前选项 | 激活当前聚焦按钮 | — |
| `↑` / `↓` | — | 上下选项导航 | — | — |

---

## 6. 触发与时机(Trigger & Timing)

### 6.1 等待反馈阈值

07 §2.2 已定「异步超过 2 秒必须有可感知反馈」,此处补充分档:

| 预期等待 | 反馈方式 |
|---|---|
| < 1s | 不提示(按钮内联 loading 可选) |
| 1–3s | 按钮 loading 态 / Spin |
| 3–10s | Progress / Skeleton,并禁用触发按钮防重复提交 |
| > 10s | 转后台任务 + 完成后 Notification(引用 07 §2.1 后台通知) |

补充规则:

- **可计算进度的任务 ≥2s 即应使用 Progress**(07 §4.7),不等满 3s;本表分档针对「预期等待时长」,与进度可见性并行判断。
- Spin 超过 **3s** 应补充文字说明(07 §4.10);页面级加载应提供遮罩,避免用户误操作(07 §4.10)。
- Skeleton 在预期很短的加载中**不出现**,避免闪烁(07 §4.9);对应本表 <1s 档。
- 提交类按钮在确认/提交中必须进入 **loading 态并禁用**,防止重复提交(07 §4.4 / §4.10)。
- Loading Message 在任务完成后**必须更新**为 Success / Error,不得停留(07 §4.3)。

### 6.2 自动关闭时长

| 组件 | 默认时长 | 说明 |
|---|---|---|
| Message(成功/信息) | **3s** | 现状 2.4s 已归档为 3s |
| Message(错误) | **5s** | 错误需要更长阅读时间 |
| Notification | **4.5s** | 含操作按钮时可延长或不自动关 |
| Popconfirm | 不自动关 | 需要用户显式决策 |
| Modal / Drawer | 不自动关 | — |
| Tooltip | 跟随 hover | 不计时 |

### 6.3 连续触发

- 同内容 Message 连续触发:**合并并重置计时**,不堆叠同文案气泡。
- 请求失败时错误提示**只弹一次**,状态落回页面(按钮态/Alert),禁止循环弹错。

### 6.4 悬浮意图延迟

| 组件 | 显示延迟 | 隐藏 |
|---|---|---|
| Tooltip(hover 触发) | **100ms**(防止扫过时闪烁) | 立即 |
| Popover / Popconfirm(click 触发) | 无延迟 | 立即 |

- Tooltip 在**宿主点击执行动作时立即隐藏**(含宿主播放动画期间),不等 hover 移出(06 §7.2)。
- 图标按钮必须提供 Tooltip;移动端慎用 hover 触发,优先点击(06 §7.2)。
- 触发方式选择:**关键操作与表格行操作用 click 触发**;导航与轻量工具入口可用 hover;同一产品内触发方式保持一致(04 §6.4 / §6.6)。
- 表单字段帮助图标的说明 Tooltip(场景细则:尺寸 / 翻转 / 单例 portal 实现)见 **§6.6**。

### 6.5 进度更新频率

- Progress 进度更新间隔**不宜小于 100ms**,避免视觉抖动(07 §4.7)。
- 不确定进度(active 态)用流动动画表达,不频繁跳变百分比数字。

### 6.6 表单帮助图标 Tooltip(label-help ⓘ · 2026-11 定稿)

表单字段 label 右侧的帮助说明图标(`label-help`,IconPark ⓘ **14px**、颜色 N5)hover 时显示说明气泡,**替代原生 `title` 属性**——适用于 Drawer / Modal / 页面内一切表单字段的口径说明。实现样例:Drawer 见 `design-md/woqu/prototypes/odm/ob-cluster/param-template/param-template.html`(新建模板抽屉),Modal 见 `design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html`(修改密码弹窗),均为 `.label-help-tip`。

| 项目 | 标准 |
|---|---|
| 气泡规格 | 按 **06 §7.3**:白底 / 文字 N10,`padding: 6px 12px`,字号 14px / 行高 22px,圆角 6px,`max-width: 250px`(超长自动换行),底部箭头 8×8 rotate 45° |
| 定位 | 触发图标**上方 8px、水平居中**(§4.6 气泡定位通则);箭头水平位置随图标居中、钳制在气泡内边距 8px 内;上方空间不足时**翻转到下方**(箭头置顶 `.below`);近视口左右边缘整体收拢(边距 8px) |
| 动效 | **Fast 150ms `opacity` 淡入 / 淡出**(§2.1 / §2.3),缓动 `ease`(§2.2,纯属性变化);不做位移 / 缩放 |
| 显示延迟 | **100ms**(§6.4,防扫过闪烁);移开立即隐藏;滚动 / resize 使定位失效时**立即隐藏**——Tooltip 为瞬时 hover 态,不做下拉式的重定位跟随(与 §4.6 的跟随规则区分) |
| 层级 | **1200**(§3.2 Tooltip 档;高于 Drawer 901 / Modal 1001,任何弹层内帮助图标的气泡均可读) |
| 实现 | **body 根层单例 portal**(`position: fixed` + JS 视口定位;§4.6 禁止宿主伪元素承载):全页共用一个气泡节点,hover 时切换 `textContent` 与坐标;节点**常驻 DOM 以 `opacity` 显隐**(非 `display` 切换)——任意时刻可测量,消除「先显后量」时序依赖 |
| 无障碍 | 触发器 `aria-describedby` 指向气泡(§7.1);不抢焦点(§5.1) |

---

## 7. 无障碍(Accessibility)

### 7.1 role 与 aria 映射

| 组件 | 要求 |
|---|---|
| Modal / Drawer | `role="dialog"` + `aria-modal="true"` + `aria-labelledby` 指向标题 |
| Message / Notification | `role="status"`(`aria-live="polite"`);**错误类用 `role="alert"`**(即时播报) |
| Tooltip | 触发器 `aria-describedby` 指向气泡 |
| Dropdown / Select | `role="listbox"` / `option`,触发器带 `aria-expanded` |
| Progress | `role="progressbar"` + `aria-valuenow` |

### 7.2 动效偏好

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

浮层在该偏好下直接显隐,不做位移动画。

### 7.3 通用要求

- 不依赖单一通道表达状态(颜色必须配图标/文字,引用 07 §2.2)。
- 键盘焦点必须有可见焦点环(引用 01-Foundations);**禁止 `outline: none` 而无替代样式**。
- 遮罩下的内容对读屏器应设 `aria-hidden` 或 `inert`,与视觉遮罩一致。

---

## 8. Token 参考

```css
:root {
  /* 时长(§2.1) */
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;

  /* 缓动(§2.2) */
  --ease-standard: ease;
  --ease-enter: cubic-bezier(0, 0, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

z-index 以 §3 数值表为准(登记制,不设 CSS 变量,直接使用表值并在注释中标注归属)。

---

## 9. 存量对齐记录

2026-10-30 建立本规范时,对存量页面执行的对齐(此后新页面直接遵规范):

| 变更 | 位置 |
|---|---|
| Modal 遮罩与页头同级 bug 修复(100 → 1000) | create-cluster `.numa-modal-mask` |
| 时长归档:`0.12s → 0.15s`、`0.25s → 0.2s` | cluster-list / create-cluster 全部 transition |
| 页内下拉统一 200(原 50 / 60) | 两页 `.select-dropdown` / `.zone-host-dropdown` |
| 页内气泡归档:popover → 300、dropdown → 200(原均为 80) | cluster-list `.density-pop` / `.more-menu` |
| 内联 Tooltip 归页内档:1000/1001 → 400/401(脱离 Modal 段) | create-cluster `.cf-tip`(::after / ::before) |
| 挂 body 浮层入全局段:tooltip 1002 → 1200 | cluster-list `.page-title-tip` |
| Message 自动关闭 2400ms → 3000ms(§6.2) | 两页 `toastTimer` |
| 页头示例 z-index 1000 → 100(消除与 Modal 遮罩同值) | 02-Layout Guidelines § |

---

## 10. 交互规则归口收编记录

2026-10-30 自四个组件规范收编「全局适用」的交互规则(条文括注来源)。收编时已与 cluster-list / create-cluster 实际实现逐项核对,**页面无需改动**:

| 收编内容 | 来源 | 落点 |
|---|---|---|
| 下拉浮层定位跟随(单一定位函数、resize/scroll 重定位、隐式裁剪移挂) | 05 §5.1 | §4.6 |
| 展开方向与翻转(dropup 判断、bottomRight) | 04 §5.7 / §6.4 | §4.5 |
| 滚动条全局标准(12px / N3→N5 / 通配选择器) | 06 §4.7.4 | §4.7 |
| 嵌套滚动联动(overscroll contain、不冒泡) | 06 §4.9.4 | §4.7 |
| 气泡定位(上方 8px、箭头对准、禁伪元素承载) | 06 §7.2/§7.3、07 §4.12 | §4.6 |
| 关联元素动效同步(tr + td) | 06 §4.7.6 | §2.4 |
| 行展开按钮 rotate 90°(Slow,禁弹性) | 06 §4.9.8 | §2.3 |
| 状态点波纹动画(1.2s 循环) | 06 §9.5 | §2.3 |
| Card hoverable 阴影浮起 | 06 §3.4 | §2.3 |
| Tooltip 宿主动作立即隐藏、触发方式选择 | 06 §7.2、04 §6.4/§6.6 | §6.4 |
| 等待反馈补充(Progress ≥2s、Spin 3s 补说明、Skeleton 防闪烁、防重复提交、Loading Message 更新) | 07 §4.3–§4.10 | §6.1 |
| 进度更新间隔 ≥100ms | 07 §4.7 | §6.5 |
| 关闭后销毁内部状态、html 滚动锁、多层 Drawer 谨慎 | 07 §4.2 | §4.2/§4.3/§4.4 |
| Popconfirm 归入 1100 段 | 07 §4.6 | §3.2 |

**冲突项**(同日经确认已修订源文件,见 §3.5):

1. 07 §3.1 遮罩 `rgba(0,0,0,.45)`、§4.2 `rgb(19,32,57)/45%` → 均已改为 `rgba(19,29,48,.45)`(N10@45%,与页面一致)。
2. 07 §4.5 Notification 层级 → 已改为「2000,全局最顶层」。
3. 07 §6.2 Token `1060` / `2050` → 已改为 `1100` / `2000`。
4. 06 §7.2「Tooltip z-index 1000+」→ 已改为 `1200`(两处);同节「上方 4px」亦已统一为 §7.3 定稿的 **8px**。
5. 06 §11.4 Tooltip Token(padding / radius / 字号)→ 已对齐 §7.3 定稿值(`6px 12px` / `6px` / `14px`)。
| 遮罩色值笔误修正 `rgba(19,32,57,.45)` → `rgba(19,29,48,.45)` | 12-Drawer Page |

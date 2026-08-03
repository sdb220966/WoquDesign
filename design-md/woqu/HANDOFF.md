# HANDOFF — 旧会话 437134e6 交接备忘

> 来源：`~/.claude/projects/.../437134e6-ddc2-470c-9d78-ebfdd37c0a05.jsonl`（2662 行）
> 生成时间：2026-07-31 · 由新会话分块提取，不含原始大段 JSONL 内容

---

## 1. 概述

旧会话是一个**长迭代型设计精修会话**，围绕 Woqu 设计系统的企业级「集群列表页」原型 `cluster-list.html` 展开大量像素级调整，并把过程中确认的约定**沉淀回设计规范文档 + 记忆文件**。会话开头还有一段 MCP 安装 / 文档协作 / 文档目录整理的准备工作。

会话因上下文上限结束（曾被 `/compact` 和多次「继续」续接），最后在「列管理下拉 2 列布局」的 `min-width` 微调中被用户中断。

---

## 2. 阶段时间线

| 阶段 | 内容 | 状态 |
|---|---|---|
| **P1 MCP** | 检查/重装/验证 CollabMD MCP（`npx @eyalronel/collab-md`，User scope） | ✅ 完成 |
| **P2 文档协作** | 用 CollabMD `share_file` 共享 Design-system 文档给团队实时协作；讨论后定调：**Git+PR 为主，CollabMD 仅用于实时头脑风暴** | ✅ 完成 |
| **P3 目录整理 + 提交** | 保留 `woqu/Design-system/`（权威，12 文件），删除 `moqu/Design-system/`（7 文件）→ commit `36ed764` | ✅ 已提交 |
| **P4 cluster-list.html 精修** | 操作列固定/阴影、筛选区、按钮规范、分页、列管理等数十项微调 | 🟡 基本完成，末项中断 |
| **P5 规范沉淀** | 把确认的约定写入 `Design-system/*.md`（§带号）+ 9 个 feedback 记忆 | ✅ 完成（未提交） |

---

## 3. 用户需求清单（按主题归并）

### 3.1 布局 / 操作按钮归位
- page-header 级操作 → `.page-actions`；tab-item 级操作 → `.filter-bar` 右侧
- 「创建集群 / 导入集群」按钮移到 filter-bar 右侧；去掉「刷新 / 查询 / 重置」
- input-search-icon 改为按钮，置于 input-search 内部右侧（32×32，无背景，左侧分割线，Icon 14×14）；后改为 Input 与 button **左右并列**，Input 宽 220px，间距 -1px（显示 1px 缝）
- filter-bar 左侧为 tab 标题文字（`--color-neutral-10`，16px/24px，weight 600）
- page-title：24px / weight 600
- tab-item：默认 `--color-neutral-10`，hover `--color-primary-5`
- toolbar-right 内「密度 / 列管理 / 刷新」间距改 4px

### 3.2 图标替换（IconPark ID）
- 刷新 → `1282640`；列管理 → `1483414`（「列设置」改名「列管理」）
- 更多下拉箭头 → `1273585`（14×14，`--color-primary-5`，距「更多」4px，行内上下居中）
- 分页 上一页 → `1273586`；下一页 → `1273587`

### 3.3 固定列 + 滚动阴影（核心难点）
- table-wrap 宽度 < 1500px 时底部出横向滚动条
- 最右侧「操作」列固定（sticky），宽度 = 操作 Padding + row-actions 宽度 + 右侧 24px 间距（≈128px），去掉 border-left，改二级向左阴影
- 阴影加在**整列区域**而非每行；伪元素宽度 = 最后一列「操作」宽
- **默认不出现阴影**；仅当列宽不足、出现横向滚动时才出现
- 右侧固定「checkbox」列 + 第一列「name」列，规则同操作列，**投影方向相反**
- **滚动方向感知**：滚动条在最左 → 左侧列无阴影，开始滚动才出现；滚到最右 → 操作列阴影消失
- table-toolbar 是独立平级块，不进 outer，不受阴影影响；outer 也不含底部滚动区
- 去掉 more-menu-item 中的 ip-icon fallback

### 3.4 行操作 / more-menu
- row-actions 第一项 →「编辑」，第二项 →「更多」+下拉箭头，去掉 divider-v；后改为纯文字操作、去掉按钮背景
- more-menu：宽度随最宽选项，最多 6 字宽，超出省略；位置跟随 ip-icon 箭头右对齐、顶部离 8px；页面滚动时跟随；修复首次点击定位错误；去掉 more-menu-divider

### 3.5 多选筛选下拉（状态/架构/地域）
- select-dropdown 每个选项前加 checkbox（16×16，倒角 4px），底部「重置 / 确定」
- 拆为选项区 + 操作区；去 border / 去 padding，select-options padding 4px，footer padding 8px
- footer 按钮：高 24px，padding 0 8px，字号 14px，去边框，宽 = 文字+padding
- 重置默认 `--color-neutral-4`，有选中项后变 `--color-primary-5`；确定居右
- 选项 >6 个时 select-options 内部右侧出滚动条

### 3.6 全局按钮规范（2 字间距）
- **2 字按钮**中间加空格（letter-spacing），≥3 字不加 → 升级为**全局按钮标准**
- 作用域：仅有固定背景/边框的按钮（`.btn`、`.select-footer-btn`）；`.btn-text` 行操作（无固定背景）**排除**

### 3.7 表格 / 分页
- data-table thead 标题文字颜色 → `--color-neutral-8`（全局）
- 列表行 hover 背景 → 主色 L1 `#e5f0ff`；hover 时中间列与 sticky 列颜色变化同步（原本有时间差）
- `.cell-cluster.name` 不加粗
- 分页：去掉首页/末页；数据 18→88 条（确定性生成）；page-size 用 custom-select 组件（向上展开 dropup）；page-jumper 默认隐藏、超 30 页才出现；select-trigger 在 page-next 与 jumper 之间（无 jumper 时最右）；pagination-total 在 page-prev 左侧 8px；page-size 宽 110px；总数/已选数字不加粗；page-btn 数字上下居中（line-height:1）；prev/next 图标默认 `--color-neutral-7`

### 3.8 列管理（col-manage）
- 「列管理」移到 icon-btn-group，hover 出主色 1px 边框 + 主色图标；下拉为表头字段、默认全选
- 选中态不需要背景色（列管理选项选中也无背景，仅靠 checkbox 表达）
- **选项改 2 列，列间距 16px**（末项，被中断）

### 3.9 规范回写
- 全局规则写入 Design-system 文档；列表筛选/分页/table-wrap 标准补充到对应组件规范，适用全局

---

## 4. 已确认的根因与关键技术结论

### 4.1 Sticky 操作列阴影（排查最深入）
| # | 现象 | 根因 | 方案 |
|---|---|---|---|
| 1 | 阴影随底部滚动条移动 | `.table-wrap::after` 用 `position:absolute`，随滚动内容一起跑 | 把阴影挂到不滚动的祖先 `.table-wrap-outer`，`right:0` 固定在视口右边缘 |
| 2 | 阴影模糊溢出到 toolbar | `--shadow-2-left` 最外层 blur 20px 向四周扩散，越过 outer 顶部边界 | outer 加 `overflow: clip`（裁剪伪元素 blur，但不创建滚动容器，不影响 sticky 参照） |
| 3 | 阴影出现后，操作文字到左边缘 ≠ 16px | shadow offsetX 为 -3/-5/-7，最暗点落在 sticky 列 left edge 外侧几像素 | 伪元素 box-shadow 的 offsetX 全部设 0，让阴影从 sticky 列 left edge 起向左扩散 |
| 4 | sticky 列文字与表头 padding 不齐 | thead th padding-left 16px，tbody td padding-left 12px | 显式 `tbody td:last-child { padding-left:16px }` |

**最终架构**：
```
.table-toolbar            （独立平级块）
.table-wrap-outer         （positioning 锚点；overflow:clip；阴影画在此）
  .table-wrap             （overflow-x:auto；真正的滚动容器；细滚动条 8px）
    .data-table
```
JS `setupActionShadow()` 监听 scroll/resize/ResizeObserver，切换三个状态类：
- `has-overflow`（整体溢出，基准判断）
- `has-left-shadow`（`scrollLeft > 1`，左列有内容被遮挡）
- `has-right-shadow`（`scrollLeft < maxScroll - 1`，右列有内容被遮挡）

左侧两列（checkbox + name）与右侧操作列均 sticky，z-index：thead=2 / tbody=1 / 阴影=3。

### 4.2 hover 颜色不同步
- 根因：只有 `tr` 有 `transition: background .15s ease`；中间列无独立背景、跟随 tr 渐变；sticky 列有独立背景、hover 时直接跳变。
- 方案：`.data-table tbody td` 也加 `transition: background .15s ease`，统一时长/缓动。

### 4.3 page-btn 数字不居中
- 根因：`inline-flex + align-items:center` 居中的是「行盒」而非「字形」，继承的默认 line-height 让行盒高于字形。
- 方案：`.page-btn { line-height: 1 }` 收紧行盒到字形高度。

### 4.4 2 字按钮间距
- `letter-spacing: 0.25em` + `text-indent: 0.25em`（补偿尾部 trailing space 保持视觉居中）；JS `applyChar2()` 用 `[...text].length` 正确计数中文字符，跳过含 `.ip-icon` 的按钮。

---

## 5. 修改过的文件

### 已提交（commit `36ed764` / `6e6efe0`）
- 目录整理：`woqu/Design-system/*` 迁入，`moqu/Design-system/*` 删除/重命名

### 未提交（工作区）
| 文件 | 类型 | 说明 |
|---|---|---|
| `cluster-list.html` | ?? (未跟踪, 2921 行 / 152 KB) | 主原型，承载 P4 全部精修 |
| `Design-system/02-Layout Guidelines.md` | M | page-title 等 |
| `Design-system/03-General.md` | M | 按钮 2 字间距 §2.7 |
| `Design-system/04-Navigation.md` | M | 分页 §5.2/5.7/5.8 |
| `Design-system/05-Data Input Components.md` | M | 多选筛选下拉 §5.6、filter-bar §9.2 |
| `Design-system/06-Data Display Components.md` | M | 表头色 §4.4/§11.2、sticky 列+阴影 §4.7 |

### 记忆文件（`~/.claude/projects/.../memory/`，会话内新建/更新）
`feedback_sticky_shadow_conditional` · `feedback_button_2char_spacing` · `feedback_multi_select_filter_dropdown` · `feedback_table_header_color` · `feedback_pagination_standards` · `feedback_pagination_layout` · `feedback_action_placement_convention` · `feedback_list_filter_convention` · `feedback_active_underline_standard` + `MEMORY.md` 索引

---

## 6. 沉淀的规范章节（spec ←→ 记忆对照）
| 约定 | spec 位置 | 记忆 |
|---|---|---|
| Sticky 列 + 滚动阴影 | 06 §4.7（6 个子节：DOM/固定列/背景规则/阴影/滚动条/状态类） | feedback_sticky_shadow_conditional |
| 表头文字色 N8 | 06 §4.4 / §11.2 | feedback_table_header_color |
| 2 字按钮间距 | 03 §2.7 | feedback_button_2char_spacing |
| 多选筛选下拉 | 05 §5.6 | feedback_multi_select_filter_dropdown |
| 分页（无首末页 / page-size dropup / jumper 阈值） | 04 §5.2 / §5.7 | feedback_pagination_standards |
| 分页布局顺序 | 04 §5.8 | feedback_pagination_layout |

---

## 7. 测试 / 构建

- **无构建步骤**：单文件自包含 HTML（内联 CSS+JS），无外部依赖、无测试框架。
- **验证方式**：用户在浏览器打开页面肉眼核对，多次确认「修改对了 / 这次修改正确了」。
- **无报错记录**：全程未出现构建/运行错误；仅有若干次用户「撤销上一步」的回退（均为设计偏好调整，非 bug）。

---

## 8. 未完成事项 / 下一步

1. **【✅ 已修复 2026-07-31】列管理 2 列布局**：
   - **真实根因**（修正初判）：`min-width:360px` 其实**早已在 JS 里**以 inline 样式设置（`cluster-list.html:3014`，`position()` 内），不在 CSS——下拉 `position:fixed` 右对齐到按钮（L3012-3013），不会溢出右边缘。初判「min-width 没落地」是因只 grep 了 CSS。
   - 360px 下每列标签空间约 120px：「OBServer节点分布」(~118px) 刚好放下，但最长标签 **「OCP、OBShell Dashboard」(~165px) 仍超宽**，而 `.opt-label` 无 `white-space:nowrap` → 换行。
   - **修复**（用户选「360px + 截断」方案）：
     - CSS `.opt-label` 加 `flex:1 1 auto; min-width:0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis`（`cluster-list.html:703`）→ 超长标签省略号截断。
     - JS 给每个选项标签设 `title=textContent`（`cluster-list.html:3003`）→ 悬停看全文。
   - **待用户刷新页面目视确认**：仅「OCP、OBShell Dashboard」截断，其余单行完整；行高齐整不换行。
2. **【提交】整批改动未入库**：`cluster-list.html` + 5 个 spec 文档的全部精修仍在工作区，建议验收后单独提交（例：`feat: refine cluster-list prototype + formalize list/table/pagination specs`）。
3. **【可选】spec 与记忆双向校验**：确认 spec 章节号与记忆文件里的引用一致（尤其 06 §4.7 与 feedback_sticky_shadow_conditional 的交叉引用）。

---

## 8b. Ant Design 嵌套子表格重写（2026-07-31）

按 Ant Design「嵌套子表格」规则重写主表/子表。用户两项定调：
1. **滚动联动 = Ant Design 默认**：子表随父表横滚（**取代**此前 Bug2「父表横滚不带动子表」的需求）。
2. **展开图标 = 独立展开列**（Ant Design 风格）。

改动（均在 `cluster-list.html`）：
- **移除解耦 hack**：删除 `syncSubtablePosition()`（曾用 `translateX` 反向抵消主表横滚）及其 2 个调用点（`setupSubShadows` 末尾、`setupActionShadow.update` 内）。子表回归纯 CSS——宽度由 detail `<td>` 决定，`overflow-x:auto` 独立滚动，sticky 首/末列相对自身生效。
- **独立展开列**：colgroup 最前加 `<col width:3%>`、OB集群 `16%→13%`（合计仍 100%、沿用 % 模式避 Chrome colspan 余量 bug）；thead 加空 `<th class="th-expand">`；`parentTreeRow` 把 `tree-caret` 从 OB集群 单元格拆到独立 `<td class="cell-expand">`。
- **sticky 统一**：删 `:not(.tree-table)` 排除——树形第 2 列（OB集群）现在也 sticky；改用直接子选择器 `.data-table > tbody > tr > td:nth-child(2)` 防止误伤嵌套子表第 2 列；`left: var(--first-col-width)`，由 `updateActionColWidth` 实测首列宽写入（init 默认 树形 48px / 平铺 40px）。
- **清理冗余**：删除此前临时的 Fix A（detail td transparent，已被 L1196 neutral-1 覆盖）与 Fix B（首列背景，已被「左侧两列背景」规则覆盖）；左侧两列背景规则一并改直接子选择器，杜绝偶数条纹泄漏进子表。

**行为变化（需用户接受）**：父表横滚时子表随之移动（Ant Design 默认），不再原地钉住。`colCount = thead th.length` 自动跟随（展开列 +1），detail colspan 自动对齐，无需手改。

### 后续修订（同日）：撤销联动 → 子表钉视口（解耦）
窗口化实测发现：联动模式下子表宽度=主表宽（1500px+）、随主表横滚平移，其 sticky 首/末列与 `left:170px` 阴影钉在子表边缘而非视口，主表一滚就滑出视口。用户确认改为**子表钉视口（解耦）**，撤销上述联动：
- 重新加回 `syncSubtablePosition()`（宽度=`.table-wrap` clientWidth + `transform:translateX(+scrollLeft)` 反向抵消主表横滚）+ 2 个调用点（`setupSubShadows` 末尾、`setupActionShadow.update` 内）。
- 因 detail `<td>` 已 `position:static`（不再 sticky 双钉），此次 transform 不会与 sticky 双重补偿，比初版更干净。
- 效果：主表横滚时子表原地铺满视口，首列/操作列 sticky 与阴影按**视口宽度**正确钉住；子表内部横滚独立。
- 独立展开列（决策 2）保留不变。

### 后续修订 2：子表 sticky/阴影修复（transform 破坏 sticky）
窗口化解耦后实测：子表首/末列 sticky 失效、阴影（`::before/::after`）不在列边缘。根因——`transform` 直接设在 `.tree-subtable`（滚动容器）上**会破坏其内部 `position: sticky`**；且阴影位置写死 170px，列宽变化时偏移。修复：
- **transform 移外层**：`detailTreeRow` 给子表加包裹 `<div class="tree-subtable-pin">`；`syncSubtablePosition` 改为对外层 `.tree-subtable-pin` 设宽+transform。内层 `.tree-subtable`（滚动容器）不再被 transform → sticky 恢复。
- **阴影位置实测**：`setupSubShadows` 实测子表首/末 th 列宽 → `--sub-first-w`/`--sub-last-w`（设在内层 subtable）；CSS `::before{left:var(--sub-first-w,170px)}`、`::after{right:var(--sub-last-w,170px)}`。
- 效果：子表钉视口（外层 transform）、内部 sticky 正常、阴影贴合首/末列边缘且不随滚动条跑。

### 后续修订 3：操作列内容驱动 + Playwright 回归套件
- **操作列内容驱动**：原 colgroup 操作列是 10%（随表宽缩放到 150–169px，比内容 ~129px 宽）。改为 `var(--action-col-width)`（内容驱动）；数据列改用 `calc(var(--data-cols) * n/90)` 按原比例分配剩余宽。关键坑：`--data-cols` 若用 CSS `calc(100% - action)`，`100%` 解析到**表格包含块**（.table-wrap 宽）而非表格自身宽 → 列宽算错（dashboard 被裁）。修法：`--data-cols` 由 JS `updateActionColWidth` 写入（`table.getBoundingClientRect().width - actionW`）。`updateActionColWidth` 树形/平铺统一为内容驱动（删 tree/flat 分支与 lastTh）。
- **Playwright 回归套件**（`scroll-test/`）：
  - `capture.js` / `capture-sub.js`：4 尺寸 × 3 滚动位置采集主表指标 + 子表阴影位置证据，输出 `report.json`/`report-sub.json` + 截图。
  - `scroll.test.js`（12）：主表 4 尺寸 × 3 位置——sticky 三列位置、表头/表体对齐、无裁剪、阴影显隐。
  - `subtable.test.js`（8）：子表解耦（主表横滚子表钉视口）、子表 sticky、**阴影位置贴齐首/末列边缘**（`--sub-first-w`==首列宽、`::before.left`==首列宽）、阴影显隐切换。
  - 复跑：`cd scroll-test && npm i && npx playwright test` → **20 passed**。
- 验证：操作列 129px 全尺寸一致、dashboard 229–259px 不裁、错位 0、余量 0；子表阴影精确贴 170px 列边。

### 后续修订 3：CSS sticky 替代 JS transform（消除抖动）
修订 2 的 JS `transform` 钉视口在 scroll 事件里更新、比原生滚动晚一帧 → 主表横滚时**子表左右抖动**，连带阴影看着没贴齐。改用纯 CSS：
- 外层 `.tree-subtable-pin { position: sticky; left: 0; width: var(--table-vw, 100%) }`（浏览器同步处理，零抖动）。因 detail `<td>`（colspan 全宽）始终宽于视口，sticky 可在整个横滚区间钉住。
- `syncSubtablePosition` 不再设 transform，只在渲染/resize 时把 `.table-wrap` clientWidth 写入 `--table-vw`（供 sticky 宽度跟随）；从主表 scroll 处理器移除调用，resize 监听器加上调用。
- 内层 `.tree-subtable`（滚动容器）仍不被 transform，sticky 与阴影（实测列宽）不受影响。

---

## 9. 当前 Git 状态（2026-07-31 核对）

```
最近提交:
  36ed764 refactor: consolidate Woqu Design System into woqu/Design-system
  6e6efe0 feat: add Woqu Design moqu cluster list page

工作区(woqu/):
  M  Design-system/02-Layout Guidelines.md
  M  Design-system/03-General.md
  M  Design-system/04-Navigation.md
  M  Design-system/05-Data Input Components.md
  M  Design-system/06-Data Display Components.md
  ?? cluster-list.html          ← 主原型，全部精修在此
  ?? list-layout-1920.html / overview-db-1920.html / *.rar / remotion-loading/ 等（与本会话无关的既有未跟踪文件）
```

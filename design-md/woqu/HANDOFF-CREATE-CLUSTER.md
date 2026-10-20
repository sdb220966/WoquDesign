# HANDOFF — create-cluster.html 拆分与三形态实现（会话交接备忘）

> 生成时间：2026-09-24 · 用途：新开 Claude 会话时先读本文件即可恢复上下文
> 前置文档：`HANDOFF.md`（更早的 cluster-list 精修会话交接）

---

## 1. 项目背景

- Woqu Design System（基于 Ant Design / OceanBase Design 自定义主题），本目录 `design-md/woqu/`。
- **cluster-list.html**：集群模块列表页原型（三 tab：集群列表/列表效果展示/集群参数模板），含 Playwright 回归 `scroll-test/`。
- **create-cluster.html**：从 cluster-list 拆分出的独立「创建集群」向导页（六步），是本会话的主要工作产物。
- 规范体系：`Design-system/00~09` 组件层 + `10/11` 页面模板层（11 = 步骤表单页模板）。

## 2. 本会话完成的改动

### 2.1 拆分

- create-cluster.html（新，约 3800 行）：六步向导独立页面（壳层 + steps-bar + step-panes + step-actions），含三架构形态联动。
- cluster-list.html：向导内容移除；「创建集群」按钮改为 `location.href = 'create-cluster.html'`；参数表 CSS/JS 保留但向导 JS（步骤/密码/参数表等）删除。
- 拆分时顺带修复两个存量 bug：向导 JS 曾内嵌于 `initClusterCard` 随 list/demo 双实例双绑（下一步跳两级、密码眼睛失效）。

### 2.2 六步实现（源文件：Figma「0221创建集群」页面 0:43561）

| 步骤 | 说明 |
|---|---|
| 1 选择一体机 | 集群部署模式 + 集群架构 radio（`name="arch-mode"`：distributed/arbiter/standalone）+ 一体机下拉 + 主机表 |
| 2 配置集群 | **三架构形态联动**（见 §3）+ 副本设置动态行表格 + OBServer&OBProxy 大卡 + 参数表 10 行 + 监控/CGroup |
| 3 ONM 配置 | ONM 可用性测试表（onm-table）+ 启用ONM 开关 |
| 4 NUMA 绑定 | NUMA 绑定设置 + 拓扑弹窗（已拆分前的实现，保留） |
| 5 负载均衡 | radio 切换 新建（3 列 940px）/外部（2 列 530px）+ 测试按钮 |
| 6 保存集群 | 只读汇总（10 章节）+ 仲裁条件章节（仲裁服务设置/备份路径设置）+ 末步按钮「保 存」 |

### 2.3 三架构形态联动（重要机制）

- 容器：`.arch-form[data-arch="distributed|arbiter|standalone"]`，hidden 切换；radio `change` 由 `syncArchForms()` 统一驱动。
- 条件章节：`.arbiter-only`（仲裁服务设置 / 备份路径设置）同一函数同步（配置步骤与汇总步骤两处）。
- 切形态**保留已填数据**（仅 hidden，不清 DOM）；初始化时执行一次联动。

### 2.4 全局标准回写（本轮全部落位）

| 标准 | 位置 |
|---|---|
| InputNumber 步进器区域 | 05 §4.2「附加尺寸（右侧步进器区域，全局标准）」 |
| Select 下拉箭头（1273585、12×12、right 10） | 05 §5.1「下拉箭头（全局标准）」 |
| Checkbox 样式 | 05 §7.1 |
| 字段下方提示词 Hint（4px/14px/N6） | 05 §9.1「字段下方提示词（Hint）全局标准」 |
| 表格行下划线 | 06 §4.4 |
| Modal 关闭图标（右上 16/16、N6） | 07 §4.4 |
| Popover 气泡（无标题、8/12 内边距、箭头对齐图标） | 07 §4.12 |
| 六大模式 + 字段扩展组件 + Checklist | 11 §3.5 / §3.3 / §6 |

## 3. 关键实现事实（新会话必读）

### 3.1 架构联动

- `syncArchForms()`：radio `change` → 切 `.arch-form[data-arch]` hidden + `.arbiter-only` hidden；初始化执行一次。
- 三形态容器在 `step-pane[data-step="1"]` 内；OBServer&OBProxy 大卡 / 参数表 / 监控 / CGroup 为三形态共享（容器外）。
- 开关点击白名单：data-step 1/2/3/4 的 `.cf-switch`（第 6 步汇总页开关保持静态）。

### 3.2 副本设置动态行表格（zone-table）

- **div flex 行**（非 table）：`.zone-row`（高 32、行距 8）、`.zone-cell`（宽 252/472/412/172/16，`min-width: 0` 必须——否则 flex min-content 死锁）。
- 行由 JS `zoneRowHTML(name, rs, priority)` 模板生成；初始行数 `data-init`；新增行 Zone 名称自动递增；删除下限 1 行。
- 行插入后必须：对新 `select.cf-select` 调 `convertCfSelect` + `renderIconPark(newRow)`。
- 主机列多选：`.zone-host-box` 点击展开 `.zone-host-dropdown`，选项点击追加 `.zone-host-tag`（去重）。

### 3.3 参数表（cf-param-table）

- `table-layout: fixed`；固定列 px（类型 70/范围 130/默认值 80/修改值 140——见 colgroup）；**名称/说明 = 剩余宽 45%/55%，由 `syncParamCols()` 以像素写入 col**。
- **基准必须取滚动容器 `param-table-scroll` 的 clientWidth（且 `max(…, 1332)`）**：col 像素会钉死表格 min-content（自引用死锁——观察表格自身永不触发，容器缩、表不缩、col 恒旧值）。表 `min-width: 1332px` + 外包 `.param-table-scroll { overflow-x: auto }`。
- 修改参数值列 = `.param-stepper`：右侧 `.stepper-btns`（16px 宽、**top:0/bottom:0 贯穿全高**、左分割线 1px N4；up/down 各半、中间横分割线 1px N4）；箭头 svg 8×8，`stepper-up svg translateY(-1px)` / `stepper-down svg translateY(1px)`；步进逻辑解析数字部分 ±1 保留单位后缀（5000ms → 5001ms）。
- 全表 14px/22px（含 th/input）；说明列 nowrap+ellipsis + `data-tooltip`（hover 走 JS Popover 全文）。
- 参数名称列 cf-tip 包 `.th-inline`（flex 真居中；`cf-tip` 的 `top:50%` hack 只适用于 flex 的 cf-label）。

### 3.4 Popover（cf-tip 帮助气泡）

- JS 委托（mouseover/mouseout）生成 `.cf-popover`（append 到 body，fixed 定位，不受 td overflow 裁剪）；`cf-tip-pop` 类禁用旧 CSS 浮层。
- 无标题；内容 = `data-tooltip` 具体说明，**缺省 = 所属 cf-label 文字 +「详细介绍」**（label 文字提取需克隆后剔除 svg/style，防 IconPark 内联样式污染）。
- 箭头与触发图标水平居中对齐（视口收拢时 JS 仍对准）。

### 3.5 设计稿笔误档案（照稿时注意）

- 「启用MUNA绑定」→ NUMA 笔误（02/05 两章节均有）；端口列占位「/data OSM 500GB」为复制残留（已按语义改 2881）；「root@sys 密码」无「确认」二字；参数类型「TIIME」为 TIME 笔误。

## 4. 验证体系（scroll-test/）

| 脚本 | 覆盖 | 断言数 |
|---|---|---|
| verify-arch.js | 三架构形态联动 + OBServer 卡 + 参数 10 行 | 21 |
| verify-numa.js | NUMA 步骤 + 窗口化列宽 | 23 |
| verify-lb.js | 负载均衡两形态 | 22 |
| verify-save.js | 保存汇总双形态 + 联动 | 14 |
| verify-onm.js | ONM 步骤（含 char-2 toggle、配置集群开关） | 18 |
| verify-zone.js | 副本动态表 + 窗口化对齐 + 主机多选 | 25 |
| verify-numa-modal.js | NUMA 拓扑弹窗 | 22 |
| verify-arch/numa/lb/save/onm/zone 全绿为基线 | | |

运行：`cd scroll-test && node verify-<name>.js`（playwright 装在 scroll-test/node_modules）。

## 5. 环境与工具

- **figmingo read.js**（插件桥读 Figma 树）：`node C:\Users\woqutech\.figmingo\read.js <PAGE_ID> - <out.json> <timeoutMs>`。**只接受 PAGE id**（如 0:43561），画板 id 会报 "not a PAGE"；画板在树 `result.tree.children`。前置：Figma 桌面端开目标文件 + 菜单运行 figmingo 插件（面板 connected）。
- **figmingo MCP 进程已杀**（2026-09-22 排障）：`mcp__figmingo__*` 工具不可用，需重启 Claude 会话恢复；重启前 read.js 直读方案可用（端口 39220 空闲时）。
- 官方 Figma MCP：Starter 计划 20 次/月已耗尽。
- 推理网关 192.168.1.63:13000 偶发 503（账号池），重试即可。

## 6. 未完成 / 待办

1. **全部改动未提交**（create-cluster.html、cluster-list.html、Design-system 多文档、scroll-test 验证脚本、CLAUDE.md、HANDOFF 本文件）——建议用户验收后整理提交。
2. 仲裁形态基本信息卡的「启用强密码」开关字段已保留——02-02 画板结构未逐字段核对（分布式/单机已核对并删除该字段），如需严格照稿需补查。
3. figmingo MCP 恢复后，`get_design_context` 可复核 05-02 等画板精确样式（当前若干视觉值来自位图量测/结构树）。
4. cluster-list.html 的 ORIG_THEAD 等常量中若出现向导残留可再清理（本轮未发现，遗留检查项）。

## 7. 新会话快速上手

1. 读本文件 + `HANDOFF.md`。
2. 打开 `create-cluster.html` / `cluster-list.html` 浏览器核验现状。
3. 需要读 Figma 源文件时：确认 Figma 桌面端与 figmingo 插件运行中 → 跑 read.js（§5 用法）。
4. 改动后跑 `scroll-test/verify-*.js` 相应脚本 + 全量回归。

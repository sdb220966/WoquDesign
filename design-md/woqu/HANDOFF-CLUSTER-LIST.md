# HANDOFF — cluster-list.html 列表页（继续修改上下文）

> 生成时间：2026-10-09 · 用途：新开 Claude 会话继续修改 cluster-list.html 时先读本文件
> 关联文档：`HANDOFF.md`（早期精修会话：固定列/滚动阴影/多选筛选沉淀）、`HANDOFF-CREATE-CLUSTER.md`（向导拆分会话）

---

## 1. 页面定位与现状

`cluster-list.html`（3207 行）= **集群模块列表页**原型，Woqu Design System 体系（AntD/OceanBase 风格 + 自定义主题 token）。

- **三 tab**：集群列表（主列表）/ 列表效果展示（JS 克隆主列表）/ 集群参数模板（空态占位）。
- **向导已拆出**：创建集群六步向导现已独立为 `create-cluster.html`；本页「创建集群」按钮（`.js-create`）直接 `location.href` 跳转。页内**不再有** view-create/步骤条/表单向导内容。
- 壳层：app-header（48px）+ app-sidebar（192px，可折叠）+ app-content；列表页保持 T 型布局，无 view-create。

## 2. 结构与关键机制（改前必读）

### 2.1 DOM 骨架

```
app-header / app-sidebar
app-content
├─ page-header（#page-title h1 = 侧边菜单名，JS 同步）
└─ view-list
   ├─ tab-nav（list / params / demo）
   ├─ tab-pane[data-tab="list"]
   │   ├─ filter-bar（标题「集群列表」+ 搜索 + OBProxy/列管理/刷新 + 新建集群 js-create）
   │   ├─ table-wrap-outer（阴影层，overflow: clip）
   │   │   └─ table-wrap（overflow-x: auto，真滚动容器）
   │   │       └─ data-table.tree-table（sticky 列 + 动态行）
   │   └─ 分页 bar
   ├─ tab-pane[data-tab="demo"]（JS 克隆 list pane）
   ├─ tab-pane[data-tab="params"]（empty-state）
└─ message-toast
```

### 2.2 核心机制

- **固定列 + 方向感知阴影**：`setupActionShadow()` 挂 `.table-wrap-outer`（外层）伪元素；JS 依 scrollLeft 切换 `has-overflow / has-left-shadow / has-right-shadow`。sticky 列：checkbox + 首列（左）、操作列（右）。规范 06 §4.7。
- **initClusterCard(pane)**：每个含 `.data-table` 的 tab-pane 一个实例（list + demo 共 2 个），各自独立状态（筛选/排序/分页/选择）。**向导 JS 已移出**——勿再内嵌进此函数（双绑教训，见 11 §3.4 脚本只绑定一次）。
- **demo 克隆**：`demoPane.innerHTML = primaryPane.innerHTML` 后重写列头/列宽（ORIG_COLGROUP/ORIG_THEAD/ORIG_COLMANAGE/ORIG_REGION_FILTER/ORIG_TOOLBAR 常量）。
- **动态行表格（zone-table）**：本页当前无（副本设置等动态表在 create-cluster）；标准见 11 §3.5 模式四。
- **convertCfSelect / renderIconPark / showToast**：页面级工具，动态插入控件后需手动对新节点再调用。
- **applyChar2**：2 字按钮加字距，用 `classList.toggle`（勿只 add）。

### 2.3 数据与确定性

- 演示数据确定性生成（禁随机）——截图对比依赖。
- 列表 88 条左右，分页 page-size 下拉 custom-select（dropup）。

## 3. 本会话对 cluster-list 的改动（已验证）

1. 向导整体移出（view-create / steps-bar / step-actions / 向导 CSS / 向导 JS 删除）。
2. `.js-create` 改为跳转 create-cluster.html。
3. 页面 CSS 中向导样式段删除；`.view-list[hidden]` 保留。
4. 回归：scroll-test 原有 22 项 + verify-onm/numa/lb/save/zone/arch/numa-modal 全绿（向导相关验证脚本针对 create-cluster.html）。

## 4. 全局组件标准（改动时遵守）

| 标准 | 规范位置 |
|---|---|
| 表格行下划线 | 06 §4.4 |
| Modal 关闭图标（右上 16/16、N6） | 07 §4.4 |
| Select 下拉箭头（1273585、12×12、right 10px） | 05 §5.1 |
| Checkbox 样式（16×16、倒角 3px、选中主色白勾） | 05 §7.1 |
| 字段下方 Hint（4px/14px/N6） | 05 §9.1 |
| InputNumber 步进器区域 | 05 §4.2 |
| Popover 气泡（无标题、8/12 内边距、箭头对齐图标） | 07 §4.12 |
| 2 字按钮字距（toggle 实现） | 03 §2.7 |
| 步骤表单六模式 / 动态行表格 | 11 §3.5 |

实现级参考：`create-cluster.html`（最新组件实现样板）。

## 5. 陷阱清单（本轮实战沉淀）

1. **同选择器重复规则**会覆盖前条（transform 丢 translateY 导致箭头不居中）——改样式先 grep 是否已有同名规则。
2. **table fixed 布局 calc 列宽失效**（均分）——列宽需 JS 像素同步，基准取**外层容器**而非表格自身（col 像素会钉死表 min-content，自引用死锁）。
3. **cf-tip 的 top:50% 居中 hack** 只适用于 flex 的 cf-label；其他容器用 flex align-items 居中并覆盖 `position: static`。
4. 动态插入控件后必须：新 `select.cf-select` → `convertCfSelect`；新图标 → `renderIconPark(scope)`。
5. 图标 hover 浮层若挂在 td/overflow:hidden 容器内会被裁剪——用 body 层 Popover（07 §4.12）。
6. IconPark 渲染后的 label.textContent 会混入内联 `<style>` 文本——提取文字需克隆后剔除 svg/style。
7. 设计稿笔误档案：MUNA→NUMA、端口占位 /data OSM 500GB、TIIME→TIME、「root@sys 密码」无「确认」——照稿时注意甄别。

## 6. 验证与工具

- 回归：`cd scroll-test && npx playwright test`（22 项，cluster-list 专属）+ `node verify-<name>.js`（create-cluster 向导/组件脚本）。
- 全绿基线：22 + arch 21 + numa 23 + lb 22 + save 14 + onm 18 + zone 25 + numa-modal 22。
- read.js 读 Figma 树：`node C:\Users\woqutech\.figmingo\read.js 0:43561 - out.json 300000`（前置：Figma 桌面端 + figmingo 插件 connected）。

## 7. 当前待办 / 注意

1. **工作区大量未提交**（cluster-list、create-cluster、Design-system 多文档、scroll-test、HANDOFF 等）——建议验收后整理提交。
2. figmingo MCP 进程已杀，`mcp__figmingo__*` 工具需重启 Claude 会话恢复；期间用 read.js 插件桥直读。
3. 官方 Figma MCP（Starter 20 次/月）已耗尽；推理网关 192.168.1.63:13000 偶发 503，重试即可。
4. `.js-create` 跳转的 create-cluster.html 与本页共享全局标准——两边组件改动需双向同步。

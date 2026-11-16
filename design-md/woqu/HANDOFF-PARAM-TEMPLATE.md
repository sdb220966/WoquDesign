# HANDOFF — param-template.html 集群参数模板列表页(继续修改上下文)

> 更新时间:2026-11-05 · 页面拆分与交互标准定稿后交接
> 用途:新开 Claude 会话继续修改 param-template.html 时先读本文件
> 关联文档:`HANDOFF-CLUSTER-LIST.md`(拆分来源页)、`HANDOFF-CREATE-CLUSTER.md`(向导)、`HANDOFF-FONT-REPLACE.md`(字体)
> 关联标准:`Design-system/20-page-patterns/22-Page Pattern - Drawer Page.md`(抽屉)、`06 §9.5`(状态点)、`06 §7`(Tooltip)、`03 §2.4`(图标动效)、`06 §4.4`(行高与分割线)、`06 §4.7.4`(滚动条)

---

## 1. 页面定位与现状

`prototypes/odm/ob-cluster/param-template/param-template.html` = **集群参数模板列表页**(20-List Page),2026-11 从 `cluster-list.html` 的 params tab 拆出为独立 HTML(壳层/tab-nav/全局样式复制,列表控制器 `initParamCard` 随迁)。

- **Tab 导航 = 跨文件跳转**:两项,**集群列表在前、集群参数模板在后**(2026-11 修复的顺序漂移 bug——两页 tab-nav 顺序与项必须一致,顺序不一致会造成「切换时 tab 前后漂移」观感)。
  - 本页:`集群列表`(data-href → `../cluster-list/cluster-list.html`)+ `集群参数模板`(active,data-tab="params")
  - cluster-list 页:`集群列表`(active)+ `集群参数模板`(data-href → `../param-template/param-template.html`)
  - 跳转委托:`document.querySelectorAll('.tab-item[data-href]').forEach(item => item.addEventListener('click', ...))`(两页均有)
- **页面标题刷新图标交互已随拆分带入**(03 §2.4 标准:hover P5 + tooltip「刷新」+ 点击 spin;tooltip 为 `.page-title-tip`,挂 body 根层 fixed z 1200,上方 8px 水平居中;spin 期间 tooltip 隐藏)。
- `status-plain` 状态点样式(06 §9.5)已随拆分带入但**本页未使用**(模板列表无健康状态列)——保留备用。

## 2. 功能清单(全部已实现并验证)

| 功能 | 说明 |
|---|---|
| 模板列表 | `initParamCard`:templates 4 条(HTAP默认参数模板,ID 15–18);名称单元格双行 + 修改/复制图标交互(rename Modal / copy-id clipboard);行操作「复制」→ 打开 copy 抽屉、「应用模板」→ 打开 apply 抽屉;列头筛选(引擎版本多选)、搜索 |
| **修改模板名称 Modal** | `#rename-modal`(07 §4.4:480 居中 top 100——2026-11-05 用户定稿由 420 加宽,✕ 右上 12px、footer 右对齐;Figma 450-28495);`setupRenameModal` IIFE:✎ 图标 `data-param-action="rename"` 触发(2026-11-05 起,原 rename toast 交互升级为弹窗);label「模板名称」(无可选标注,2026-11-05 用户定稿)+ placeholder「请输入模板名称」;预填当前名 + focus 全选、maxlength 40 + 右下计数「N / 40」(`.modal-input-count`,12px/N6/上距 4px,**已写回 05 §4.1 字数计数**)、空值校验 warning(与新建抽屉同款)、确定写回 templates + render + toast;关闭三路径(✕/遮罩/Esc) |
| **新建模板抽屉** | `#param-create-drawer`(body 层 fixed,Full 1280,右滑 0.3s);`setupCreateDrawer` IIFE:`open('create'/'copy')` 双模式——copy 模式标题「复制模板」+ 参数表预填源参数(PARAM_CATALOG 字典联动,引擎版本禁用默认 4.3);名称空校验 warning |
| **应用模板抽屉** | `#param-apply-drawer`(560 Small 档);4 个只读元信息(名称/引擎版本/参数个数/需重启,禁用 input 灰底)+ 应用至集群(可选 Select);确定 = 应用成功 toast |
| 状态筛选 | 列头「数据库引擎版本」th-filter 多选下拉(实时过滤) |
| **批量删除(二次确认)** | filter-bar「删除」按钮(.js-param-delete,勾选 ≥1 行 disabled→enabled,`updateSelectedCount` 联动,全选框带半选态);点击 → 确认 Modal `#batch-delete-modal`(420 `.modal--sm` 宽度修饰类,正文含计数,取消 + Danger 红「删除」btn-danger);确定 = splice 真删 + `state.page=1` + render + toast「删除成功」;关闭四路径(✕/取消/遮罩/Esc);删光显示空态。**2026-11-05 由「点击即删」升级为确认形态**(07 §4.6;原直接删除逻辑迁入 `setupBatchDelete`,触发 handler 只调 `batchDeleteApi.open()`) |

## 3. 关键机制与陷阱(改前必读)

- **body 层绑定幂等**:抽屉下拉绑定用自带 `bindSelect`(含 `dataset.bound` 防重,否则每次打开重绑 → toggle 两次打不开)。
- **ip-icon 尺寸 1em 机制**:svg 宽度跟随 `font-size`,改图标尺寸设容器 `font-size`(如 24×24 热区内 16px 关闭图标);热区另用 width/height。
- **行高语义**:表/行高为**纯内容高**,分割线 1px 在外(行距 = 行高 + 1);**含表头行**,全部 th/td `box-sizing: content-box`(06 §4.4/§11.2)。
- **内嵌下拉浮层**:移挂 `.drawer-body` 层(`position:relative`)按 body 布局坐标 absolute 定位(表格横滚容器会隐式纵向裁剪;fixed 受抽屉 transform 包含块偏移)——详见 22 号 §3.4,含锚定/跟随/样式类/生命周期四子规则。
- **窗口化横滚**:表格自带 `.drawer-table-scroll`(overflow-x:auto)包裹,滚动条贴表格底部;抽屉 body 的 overflow-x 仅被动兜底(22 号 §3.7)。
- **全局滚动条**:12px/N3→N5(通配选择器,06 §4.7.4),新增滚动容器零配置。
- `status-plain` 样式在文件内但未使用(拆分残留备用)——如本页未来加状态列可直接用。

## 4. 验证

- `scroll-test/capture-param-drawer.js`:60+ 断言(goto 本页;新建/复制抽屉、应用抽屉、tooltip、状态点、响应式、锁滚动全链),全绿。
- `scroll-test/verify-param-rename-modal.js`:30 断言(关闭态形态/开合四路径/420·top100·居中/z-index/预填·计数·maxlength/空值校验/确定写回列表),全绿(2026-11-05)。
- `scroll-test/verify-param-batch-delete.js`:25 断言(勾选→删除按钮 disabled 联动/半选态/弹窗形态 420+计数+btn-danger/关闭四路径/确定真删+toast+按钮复禁/删光空态),全绿(2026-11-05);截图 `batch-delete-confirm.png` / `batch-delete-empty.png`。
- `scroll-test/`(Playwright 22 项)回归全绿。

## 5. Git 与工作区

- 页面拆分后**尚未提交**的工作区包含:目录迁移(rename:`prototypes/odm/ob-cluster/` 两级结构)、cluster-list/param-template/create-cluster/remove-cluster 各页改动、规范文档更新、新增 14-Form Page 等。
- **新会话开始前建议先核对 `git status`** 并按主题整理提交(或直接沿用工作区)。

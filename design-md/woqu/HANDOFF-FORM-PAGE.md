# HANDOFF — 单页创建页(Form Page / 14 号形态)工作上下文

> 生成时间:2026-10-09 · 用途:新开 Claude 会话,用于新建或调整修改「无步骤条的单页创建」页面
> 关联文档:`Design-system/14-Page Pattern - Form Page.md`(本形态模板,规范先行草案)、`HANDOFF-CLUSTER-LIST.md`(全局标准+陷阱 §4/§5)、`HANDOFF-CREATE-CLUSTER.md`(字段实现样板)

---

## 1. 任务定位

为「**无步骤条的单页创建**」形态新建或调整页面(14 号 Page Pattern 形态):整页表单、单次提交、无步骤流转。

- **规范**:先读 `Design-system/14-Page Pattern - Form Page.md`(形态选择指引 §1.2 / 解剖图 §2 / 组装规则 §3 / 反模式 §4 / Checklist §5)。
- **状态**:14 号为「🟡 规范先行草案」——项目暂无实例;**本次实现落地后必须回填 14 §6 参考实现**,并把 Design-system/README.md 中 14 号状态从「🟡 草案」转正为「✅ 已完成」。

## 2. 可拷贝的实现源(两页,均为最新标准)

| 源 | 拷贝什么 |
|---|---|
| `remove-cluster.html`(13 Confirm 实现) | **壳层与 footer-bar 最新标准**:header/sidebar/token/滚动条全局通配(12px/N3→N5)/toast/IconPark 加载(**无 antialiased**)/footer-bar(fixed、left 216、高 64、shadow-1-up、上角 8px、横滚同步 left=216−scrollX) |
| `create-cluster.html`(11 Wizard 实现) | **表单字段实现样板**:cf-grid 栅格(min-width:0)/cf-field(label+控件)/密码显隐/Checkbox 定稿样式/InputNumber 步进器(param-stepper)/Hint(ob-hint)/字段扩展组件(端口标签块 ob-port-box+ob-port-tag、单位后缀 ob-unit-field)/Popover(JS 委托 .cf-popover+body 层,避开 td/容器裁剪)/convertCfSelect/renderIconPark/applyChar2(toggle 版) |

## 3. 单页创建与向导(11)的差异要点

| 项 | 单页创建(14) | 向导(11) |
|---|---|---|
| steps-bar / step-panes | **无**(全部字段同页) | 有 |
| 底部按钮 | 取消 + 「创 建」(单次提交) | 取消/上一步/下一步/保存(随步骤流转) |
| 模式一/二/三(11 §3.5) | 不适用(无"后续步骤/末步"概念) | 适用 |
| 单页特有 | 分区折叠(高级设置默认收起,校验失败自动展开)、dirty 二次确认、提交前整表校验+聚焦首错 | — |
| 提交 | 主按钮 loading 禁用 → 成功 Message → 返回列表 | 同,但发生在末步 |

## 4. 全局组件标准(实现时遵守,详见 HANDOFF-CLUSTER-LIST §4)

| 标准 | 规范位置 |
|---|---|
| 字段下方 Hint(4px/14px/N6) | 05 §9.1 |
| InputNumber 步进器(区域 16px、分割线 1px N4、箭头 8×8) | 05 §4.2 |
| Checkbox(16×16、倒角 3px) | 05 §7.1 |
| Select 箭头(1273585、12×12、right 10px) | 05 §5.1 |
| Popover(无标题、8/12 内边距、箭头对齐图标) | 07 §4.12 |
| footer-bar 吸底 | 03 §2.9 |
| 2 字按钮字距(toggle) | 03 §2.7 |
| 字段扩展组件(端口标签块/单位后缀) | 11 §3.3 |

## 5. 陷阱清单(全部本轮实战,详见 HANDOFF-CLUSTER-LIST §5)

1. 同选择器重复规则覆盖前条(transform 丢居中)——改样式先 grep 同名规则。
2. table fixed 布局 calc 列宽失效——JS 像素同步,基准取**外层容器**。
3. cf-tip 的 top:50% hack 仅适用 flex 的 cf-label;其他容器 flex 居中 + `position: static` 覆盖。
4. 动态插入控件后:`convertCfSelect` + `renderIconPark(scope)` 重跑。
5. hover 浮层挂 body 层(勿挂 td/overflow 容器内)。
6. IconPark 渲染后 textContent 混入内联 style——提取文字先克隆剔除 svg/style。
7. 设计稿笔误甄别:MUNA→NUMA、端口占位 /data OSM 500GB、TIIME→TIME。
8. IconPark 尺寸由容器 font-size 驱动(1em),data-ip-size 会被 CSS 覆盖——改尺寸设容器 font-size,热区另用 width/height。

## 6. 完成后回填(勿忘)

- [x] `14-Page Pattern - Form Page.md` §6:填参考实现路径 + 验证脚本;实现偏差升格为规范条目(✅ 2026-11-04,首个实例 create-alert-rule.html;偏差升格见 §6 记录)
- [x] `Design-system/README.md`:14 号状态「🟡 草案」→「✅ 已完成」(✅ 2026-11-04)
- [x] 新增验证脚本入 `scroll-test/`(命名 verify-<feature>.js),纳入回归(✅ verify-form-page.js,12 断言)

## 7. 环境速查

- figmingo read.js:`node C:\Users\woqutech\.figmingo\read.js <PAGE_ID> - out.json 300000`(只接受 PAGE id;前置 Figma 桌面端+插件运行)
- figmingo MCP:进程已杀,`mcp__figmingo__*` 需重启 Claude 会话恢复;官方 MCP Starter 20 次/月已耗尽
- 推理网关 192.168.1.63:13000 偶发 503,重试即可

## 8. 新对话启动语(复制即用)

> 读取 design-md/woqu/HANDOFF-FORM-PAGE.md(单页创建/14 号形态工作上下文)。我要新建/调整「无步骤条的单页创建」页面:〔描述页面用途与字段,或指出要调整的现有页面文件〕

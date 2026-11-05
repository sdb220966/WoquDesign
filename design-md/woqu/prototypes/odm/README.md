# ODM 原型页面地图(prototypes/odm)

> 产品 **ODM** 的可交互 HTML 原型目录。页面登记的权威索引见 [`Design-system/README.md` §3](../../Design-system/README.md);
> 落位判据(页面 vs 浮层/交互形态)见 [`Design-system/10-Interaction Paths.md` §2](../../Design-system/10-Interaction%20Paths.md) 与 CLAUDE.md 目录约定。

## 目录结构

```
odm/
├── ob-cluster/                     # 模块:OB 集群
│   ├── cluster-list/               #   tab 域「集群列表」
│   │   ├── cluster-list.html       #     列表主页面(树形主表 + 修改密码 Modal 内嵌)
│   │   ├── create-cluster.html     #     创建集群向导(跳转页)
│   │   └── remove-cluster.html     #     移除集群确认页(跳转页)
│   └── param-template/             #   tab 域「集群参数模板」
│       └── param-template.html     #     参数模板主页面(新建/复制/应用抽屉内嵌)
├── ob-tenant/                      # 模块:OB 租户(单页,无 tab)
│   └── ob-tenant.html              #     租户列表主页面
└── alert-center/                   # 模块:告警中心(侧边栏「告警中心」;当前单页)
    └── create-alert-rule.html      #     创建告警规则表单页(入口=cluster-list 页头「告警」)
```

## 页面清单

### ob-cluster — OB 集群模块

| 域(Tab) | 页面 | 形态 | 入口 | 页面模板 | 回归脚本(scroll-test/) |
|---|---|---|---|---|---|
| 集群列表 | [cluster-list.html](./ob-cluster/cluster-list/cluster-list.html) | tab 主页面 | 侧边栏「OB 集群」 | 20-List Page | scroll.test.js + subtable.test.js(22 断言)、verify-split.js(列表段) |
| 集群列表 | [create-cluster.html](./ob-cluster/cluster-list/create-cluster.html) | 跳转页·向导 | tab1 页头「创建集群」 | 21-Wizard Page | verify-split.js + verify-arch/cfinput/lb/numa/numa-modal/onm/save/zone.js |
| 集群列表 | [remove-cluster.html](./ob-cluster/cluster-list/remove-cluster.html) | 跳转页·确认 | tab1 行「更多」→「移除集群」 | 23-Confirm Page | capture-remove-cluster.js(44 断言)、render-remove-expanded.js、check-row-height.js |
| 集群参数模板 | [param-template.html](./ob-cluster/param-template/param-template.html) | tab 主页面 | cluster-list 页 tab 栏「集群参数模板」 | 20-List Page + 22-Drawer | verify-param-page.js(12 断言)、capture-param-drawer.js、capture-param-tab.js |

### alert-center — 告警中心模块

| 页面 | 形态 | 入口 | 页面模板 | 回归脚本 |
|---|---|---|---|---|
| [create-alert-rule.html](./alert-center/create-alert-rule.html) | 跳转页·表单(2026-11-04 从 cluster-list 移入;侧边栏「告警中心 > 告警配置」高亮) | cluster-list 页头「告警」按钮(跨模块入口) | 24-Form Page | verify-form-page.js(12 断言) |

### ob-tenant — OB 租户模块

| 页面 | 形态 | 入口 | 页面模板 | 回归脚本 |
|---|---|---|---|---|
| [ob-tenant.html](./ob-tenant/ob-tenant.html) | 单页列表(无 tab) | 侧边栏「OB 租户」 | 20-List Page | verify-tenant-page.js(30 断言) |

跨模块跳转:ob-tenant 页「创建集群」→ `../ob-cluster/cluster-list/create-cluster.html`;cluster-list 页头「告警」→ `../alert-center/create-alert-rule.html`。

## 内嵌浮层清单(按交互形态判据不独立成文件)

| 宿主页面 | 浮层 | 形态 |
|---|---|---|
| cluster-list.html | 修改密码 Modal(行操作「修改密码」) | Modal |
| cluster-list.html | 删除确认 Popconfirm、toast 反馈 | 轻浮层 |
| param-template.html | 新建模板抽屉(226-18821)/复制模板(250-27880)/应用模板(234-15350) | Drawer |
| param-template.html | 列头筛选下拉、多选筛选、label-help tooltip | 轻浮层 |

## 新增页面

按 CLAUDE.md「Directory Organization Convention + Page vs overlay rule」落位:内容区域被替换 → 新页面入触发它的域目录;弹窗/抽屉 → 内嵌宿主页面。登记 `Design-system/README.md` §3 后,在本 README 目录树与页面清单各补一行。

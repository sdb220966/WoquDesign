# 03 通用组件：项目实现说明

> 本文档用于补充《03 通用组件规范》中的项目级实现细节，主要覆盖 IconPark 图标接入、侧导航图标映射、Logo 资源管理与 ODM 横向 Logo 渲染规则。
>
> 通用设计原则、组件类型、尺寸、颜色与交互状态应以《03 通用组件规范》为准；本文档只说明具体项目中的资源来源、技术接入和特殊处理方式。

## 1. 文档定位

通用组件规范应描述所有内部产品都适用的设计规则，例如按钮类型、图标尺寸、颜色 Token、Logo 安全距离等。

项目实现说明用于记录某个项目或某类产品中的具体实现细节，例如：

- IconPark 图标库的加载方式
- 图标 ID 与业务含义的映射关系
- 侧导航默认态与选中态图标的切换方式
- 产品 Logo 的 IconPark ID
- ODM 横向 Logo 中指定 SVG path 的颜色处理规则
- 前端组件或 CSS 层面的落地约定

这类内容不建议放在通用规范正文中，因为它们通常只适用于当前项目，不一定适用于所有公司内部产品。

## 2. IconPark 图标库接入说明

### 2.1 图标来源

当前项目使用 IconPark 作为图标资源库。图标资源由 IconPark 生成的 JavaScript 文件提供，前端通过统一脚本加载后使用。

示例资源：

```html
<script src="https://lf1-cdn-tos.bytegoofy.com/obj/iconpark/icons_35059_998.64f51aef712aaf08450b71caa8e06d9d.js"></script>
```

如果项目需要兼容旧浏览器，可使用 ES5 版本资源：

```html
<script src="https://lf1-cdn-tos.bytegoofy.com/obj/iconpark/icons_35059_998.64f51aef712aaf08450b71caa8e06d9d.es5.js"></script>
```

### 2.2 加载原则

IconPark 图标资源应在页面渲染图标前完成加载，避免首屏出现图标缺失或闪烁。

建议：

- 在项目入口统一加载 IconPark 资源。
- 不在业务页面重复引入同一份图标脚本。
- 图标资源版本升级时，应同步更新图标 ID 映射表。
- 若采用 `defer` 或 `async`，需要确认图标渲染逻辑在资源加载完成后执行。

### 2.3 使用方式

IconPark 支持 Web Component 方式，也可以通过 JavaScript 渲染器从图标数据中注入 SVG。

当前项目建议采用统一封装方式使用图标，业务页面不直接处理 IconPark 原始数据。

推荐封装目标：

- 通过图标名称或图标 ID 渲染图标。
- 支持设置尺寸、状态、颜色和辅助类名。
- 支持侧导航默认态与选中态图标切换。
- 支持保留 IconPark 原始颜色。
- 避免在业务代码中重复书写 SVG 注入逻辑。

## 3. 侧导航图标实现规则

### 3.1 图标状态

侧导航一级菜单通常包含两套图标：

| 状态 | 图标来源 | 说明 |
|---|---|---|
| 默认态 | IconPark 灰色导航图标 | 用于菜单未选中状态 |
| 选中态 | IconPark 主色导航图标 | 用于菜单选中、当前页面状态 |

默认态和选中态建议使用不同 IconPark 图标资源，而不是通过 CSS 强行改色。

### 3.2 原色图标例外规则

通用 Icon 规范中，图标颜色通常应由设计 Token 控制，例如：

- `color.icon.default`
- `color.icon.secondary`
- `color.icon.primary`
- `color.icon.disabled`

但侧导航中的部分 IconPark 图标属于项目定制资源，已经在图标文件中定义好颜色。

因此，这类图标允许保留 IconPark 原始颜色，不再通过 `currentColor` 或主题色 Token 改写。

适用范围：

- IconPark 灰色导航图标
- IconPark 主色导航图标
- 品牌 Logo
- 产品 Logo
- 需要保留品牌识别的双色图标

不适用范围：

- 普通操作图标
- 表格行内图标
- 表单辅助图标
- 状态反馈图标
- 可跟随主题变化的功能图标

### 3.3 侧导航图标维护建议

侧导航图标应维护一份统一映射表，避免在页面中分散写死图标 ID。

建议字段：

| 字段 | 说明 |
|---|---|
| `menuKey` | 菜单唯一标识 |
| `label` | 菜单名称 |
| `defaultIconId` | 默认态图标 ID |
| `activeIconId` | 选中态图标 ID |
| `source` | 图标来源，例如 IconPark |
| `preserveColor` | 是否保留图标原始颜色 |

示例：

```js
const sideNavIcons = {
  odm: {
    label: 'ODM 云管',
    defaultIconId: '1289911',
    activeIconId: '1622924',
    source: 'IconPark',
    preserveColor: true,
  },
};
```

## 4. Logo 与品牌资产实现说明

### 4.1 Logo 来源

产品 Logo 可来自 IconPark，也可以来自品牌资产库。无论来源如何，项目内都应统一管理 Logo 资源，避免在业务页面中散落使用。

Logo 资源建议维护映射表：

| 字段 | 说明 |
|---|---|
| `productCode` | 产品代号，例如 ODM、QCP、QData Flex |
| `productName` | 产品名称 |
| `logoType` | Logo 类型，例如横向、纵向、图标型 |
| `iconId` | IconPark 图标 ID |
| `usage` | 使用场景，例如 Header、登录页、产品入口 |
| `preserveColor` | 是否保留原始颜色 |

示例：

```js
const productLogos = {
  odmHorizontal: {
    productCode: 'ODM',
    productName: 'OceanBase 一体机管理平台',
    logoType: 'horizontal',
    iconId: '1643180',
    usage: 'Header 左侧',
    preserveColor: true,
  },
};
```

### 4.2 Logo 通用渲染原则

Logo 渲染应遵循以下原则：

- 优先使用 SVG，保证不同分辨率下清晰。
- 保持原始宽高比，不拉伸、不压缩。
- 宽度由 SVG viewBox 比例自动计算，优先通过高度控制尺寸。
- 不在业务页面中直接修改 Logo path。
- 不随意替换 Logo 颜色，除非品牌规范或项目实现说明明确允许。

建议 CSS：

```css
.brand-logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-logo svg {
  display: block;
  height: 24px;
  width: auto;
}
```

## 5. ODM 横向 Logo 渲染约定

### 5.1 使用场景

ODM 横向 Logo 用于页面 Header 左侧，也可用于产品入口页中需要展示横向品牌标识的区域。

资源信息：

| 项目 | 内容 |
|---|---|
| 产品 | ODM |
| 类型 | 横向 Logo |
| IconPark ID | `1643180` |
| 推荐场景 | 页面 Header 左侧 |
| 推荐高度 | 24px |

### 5.2 为什么不放在通用规范正文中

ODM 横向 Logo 的 IconPark ID、指定 SVG path、文字 path 填充颜色等规则，只适用于 ODM 这个具体 Logo。

它们不是所有产品都需要遵守的通用设计规则，因此应放在项目实现说明中，而不是放在《通用组件规范》的正文里。

通用规范只需要说明：

- Logo 应保持清晰。
- Logo 应保持比例。
- Logo 不应随意改色。
- Logo 应使用统一资源。

ODM 的具体处理则放在本章节中说明。

### 5.3 SVG 输出规则

ODM 横向 Logo 渲染时建议遵循：

- 保留 SVG 原始 `viewBox`。
- 添加或保留 `preserveAspectRatio="xMidYMid meet"`。
- 不在 SVG 根节点写死 `width` 和 `height`。
- 通过外层 CSS 控制显示高度。
- 根节点可保留 `fill="none"`，避免默认填充覆盖 Logo 原有颜色。

### 5.4 着色规则

ODM 横向 Logo 左侧图形部分应保留 IconPark 原始颜色。

ODM 横向 Logo 右侧文字部分可按项目约定统一渲染为黑色：

| 对象 | 规则 |
|---|---|
| 左侧图形 | 保留 IconPark 原始颜色 |
| 右侧文字 | 渲染为 `#000000` |
| 识别方式 | 通过指定 wordmark path 起始指令识别 |
| ODM 横向 Logo wordmark path | `M209.06` |

处理方式：

- 如果目标 path 已有 `fill`，将其替换为 `#000000`。
- 如果目标 path 没有 `fill`，为其补充 `fill="#000000"`。
- 只处理文字 path，不处理左侧图形 path。
- 新增 Logo 时，应补充对应的 wordmark path 起始指令映射。

### 5.5 前端封装建议

建议在设计系统或项目公共组件中提供 Logo 渲染方法，例如：

```js
renderProductLogo({
  iconId: '1643180',
  height: 24,
  preserveColor: true,
  wordmarkFill: '#000000',
  wordmarkStart: 'M209.06',
});
```

业务页面只传入产品代号或 Logo 类型，不直接处理 SVG path。

推荐用法：

```html
<a class="brand-logo" aria-label="ODM 云管">
  <!-- Logo SVG 由统一组件或渲染方法注入 -->
</a>
```

不推荐：

```html
<!-- 不建议在业务页面中直接复制完整 SVG 并手动改 path -->
```

## 6. 与通用规范的关系

本文档中的实现说明应服从通用设计规范。

当通用规范和项目实现说明发生冲突时，建议按以下优先级处理：

1. 品牌资产规范优先。
2. 公司设计系统通用规范优先。
3. 项目实现说明用于解释具体产品的特殊处理。
4. 业务页面不得自行扩展新的 Logo 或图标规则。

## 7. 后续维护建议

为了保证设计和开发一致，建议后续维护以下内容：

- IconPark 图标资源版本号
- 侧导航图标 ID 映射表
- 产品 Logo ID 映射表
- Logo wordmark path 映射表
- 原色图标例外清单
- 图标资源升级记录

当 IconPark 图标资源更新时，应同步检查：

- 原有图标 ID 是否变化
- SVG path 是否变化
- ODM 横向 Logo 的 wordmark path 起始指令是否仍然有效
- 原色图标是否仍符合当前视觉规范
- 前端统一渲染方法是否需要调整

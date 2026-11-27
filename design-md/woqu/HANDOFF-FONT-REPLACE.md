# HANDOFF — Figma 字体批量替换操作手册（跨文件/新对话通用）

> 生成时间：2026-10-09 · 用途：在新文件、新对话中对任意 Figma 文件执行批量文字（字体）替换
> 沉淀自会话 `cf60c942`（0717OCeanbase一体机管理平台25 全文件 Source Sans 3 → Noto Sans SC 替换，19 页约 13,400 文本节点）

---

## 1. 适用场景

Figma 文件中文显示缺失/错乱、各机器渲染不一致——典型病因为文本使用了**不含中文字形的西文字体**（如 Source Sans 3、Roboto）。Figma 靠本机字体回退临时显示，**不会有任何告警**，需主动扫描确认。

**标准替换规则**（本项目定稿）：

- 只替换指定的问题字体家族（如 `Source Sans 3` / `Roboto`）→ `Noto Sans SC`，**其他字体家族一律不动**（防误伤组件库刻意字体）。
- 字重映射：`Bold → Noto Sans SC Bold`，其余字重 → `Noto Sans SC Regular`；逐字符区间替换（`setRangeFontName`），不破坏段内混排加粗。
- **跳过组件实例内文本**（实例由主组件统管）。

---

## 2. 前提条件（三查）

| # | 检查 | 方式 |
|---|---|---|
| 1 | Figma 桌面端运行且已打开**目标文件** | `Get-Process -Name "Figma"` |
| 2 | figmingo 插件运行中（桥挂起） | Figma 菜单 Plugins → Development → **figmingo**，面板显示 connected |
| 3 | 端口 39220 空闲 | `Get-NetTCPConnection -LocalPort 39220`（被占则杀残留进程后重试） |

---

## 3. 替换通道（按优先级）

### 通道 A：figmingo 插件桥（推荐，零限流）

**前提**：figmingo 插件已扩展两个自定义命令（本机已完成，见 §6 维护）：
- `scan_page_fonts`（参数 `pageId`）——扫描该页字体使用统计
- `replace_page_font`（参数 `pageId`）——批量替换该页文本字体

**调用方式一（新会话有 `mcp__figmingo__*` 工具时，推荐）**：

```
mcp__figmingo__execute_plugin_command
  command: "replace_page_font"
  params:  { "pageId": "<目标页面ID>" }
```

逐页调用；每次调用后用 `scan_page_fonts` 复验零残留。

**调用方式二（无 MCP 工具时，轻量驱动直连）**：

```powershell
# 驱动脚本在 %TEMP%\figmingo-font-driver.js（易失，丢失时按 §6 重建）
node "%TEMP%\figmingo-font-driver.js"   # 后台监听 39220，插件连上后按内置清单自动执行
```

**批量流程**（多页文件）：

1. `scan_page_fonts` 逐页扫描 → 输出各页字体统计与文本节点数；
2. 对含目标字体的页面逐个 `replace_page_font`；
3. 全部完成后复扫验证：目标字体 0 残留、字重映射正确（Bold 计数保留）。

### 通道 B：官方 MCP `use_figma`（消耗配额，20 次/月起）

Plugin API 脚本要点（在 `use_figma` 中执行）：

```js
// 诊断:统计页面全部文本字体
const texts = page.findAll(n => n.type === 'TEXT');
// 替换:逐节点逐段(保留混排字重,跳过实例内文本)
for (const t of texts) {
  if (t.fontName !== figma.mixed) { /* 单字体节点直接 set */ }
  else { /* 逐字符区间 setRangeFontName */ }
}
```

⚠️ Starter 套餐 20 次/月；「扫描+替换」合并为一次调用省配额。**配额耗尽时不要硬试**——换通道 A。

### 通道 C：手动（免费、立即生效）

Figma 内 Ctrl/Cmd+A 全选 → 菜单 Edit → Select all with same font（选目标字体）→ 字体面板改 Noto Sans SC。逐页执行，适合零星页面。

---

## 4. 替换后验证

1. `scan_page_fonts` 复扫：目标字体 0 残留、`Noto Sans SC | Regular/Bold` 计数与替换报告一致；
2. 长页面截图视觉抽查：布局无错位、无文本裁切、中文正常渲染；
3. REST 独立通道交叉验证（可选）：`figmingo-read.js <PAGE_ID>` 落盘树统计 fontFamily 计数。

---

## 5. 排障

| 症状 | 原因与处理 |
|---|---|
| `EADDRINUSE 39220` | 残留驱动/MCP 占用端口——`Get-NetTCPConnection -LocalPort 39220` 找 pid 杀掉重跑 |
| read.js 报 `node xxx is not a PAGE` | 传的是**画板** id——read.js 只接受**页面** id；画板在页面树的 `children` 里 |
| 插件 60s 未连接 | Figma 里插件没运行/面板已关——重跑 Development → figmingo |
| `Invalid enum value ... received 'scan_page_fonts'` | figmingo-mcp 服务器白名单缺扩展命令（npm 升级覆盖所致）——按 §6 重新打补丁 |
| 官方 MCP 限流错误 | Starter 20 次/月——换通道 A，勿硬试 |
| 推理网关 503 | 会话服务端临时问题，重试即可 |

---

## 6. 本机维护状态（2026-10-09 更新）

- **figmingo 本地补丁位置**（npm 升级 figmingo-mcp 会被覆盖，需重打）：
  - 插件端 `code.js`（**三副本**：npm 主副本 `AppData\Roaming\npm\node_modules\figmingo-mcp\plugin\` + `.figmingo\plugin\` + `Desktop\figmingo-plugin\`，**Figma 实际加载的是 npm 主副本**）——含 `scan_page_fonts` / `replace_page_font` 实现
  - 服务器 `dist/index.js` 的 `PLUGIN_COMMANDS` 数组——命令白名单（未丢失，一直有效）
- **2026-10-09 补丁重建**：09-24 的插件端补丁确已丢失（覆盖原因同上），本次重建 `scan_page_fonts` / `replace_page_font` 至三副本；另增诊断命令 `diag_fonts` / `diag_fonts2` / `diag_nodes`，为 `export_node` 增加 `svgOutlineText` 透传（导出 `<text font-family>` SVG 可直接读出字体名，用于缺字体诊断），并新增 **`fix_page_missing_fonts`**（字体身份读不出或加载失败 → 整节点设为目标字体；已用于 0826CDPControl26 文件 931 个不可解析字体节点的修复，验证通过）。
- **驱动脚本**：`%TEMP%\figmingo-font-driver.js`（易失）及通用版 `%TEMP%\figmingo-sidecar\sidecar.js`（JSONL 命令队列：写一行命令到 `cmds.jsonl`，结果追加到 `out.jsonl`，支持任意插件命令逐条驱动）。临时目录易失，丢失可重建，或改用通道 A 的 MCP 工具调用。
- **进度快照（2026-10-09 全量复核，任务完结）**：文件 `0717OCeanbase一体机管理平台25`（p0DwD6tTD7JEh2C5DcM9xp）**19 页经插件桥全量复扫，仅含 Noto Sans SC Regular/Bold，Roboto / Source Sans 3 零残留**（约 14,000 文本节点，各页 Bold 计数保留）。09-24 快照中的「控件」页 `0:79665` 待办（4 个 Roboto Regular）复核时已不存在，判定此前已完成。**无待办。**
- **2026-11-25 新文件完结**：`261105ODM`（jniQQEJW06cAUliL3SHTDa，3 页：1105概览页面 / 页面 1 / 草稿版本）全 **2,037 文本节点字体身份不可解析**（CDP 同款病例），`fix_page_missing_fonts` 一键修复 → 复扫 **2,037/2,037 可读（100%）**，全 Noto Sans SC Regular，截图视觉抽查正常。报告：`figmingo-tools/auto-font-fix-report-1795588442722.json`。当日环境坑：39220 被上午残留的旧 figmingo-mcp 实例占用，插件连错桥且 MCP 侧 `bridge_status` 假报 disconnected——杀残留进程释放端口后，经 `--pages "0:1,0:7962,0:7963"` 兜底（页面清单走 REST get_metadata depth=2 取得）完成；另遇 `list_pages` 命令触发插件断连（未复现，兜底绕过）。
- **CDP 文件同日完结**：`0826CDPControl26`（7JRaxw1XmgGaZJ2fLKjnJM，30 页）存在**名字不可解析的缺失字体**（API/SVG 层均读不出，文本全空白），用 `fix_page_missing_fonts` 全量修复 15,639 个节点 → Noto Sans SC，复扫 **15,651/15,651 可读（100%）**。注意：**多文件同时操作时，非当前文件的插件实例会抢占 39220 桥**——驱动前必须核对 hello 的 fileName + `get_file_info` 双重校验（本次险些误写 OceanBase 文件，靠校验拦下）。

---

## 7. 字体不可识别文件 · 一键修复方法（2026-10-09 沉淀）

**适用病例**：文本整片空白、`scan_page_fonts` 显示字体身份读不出（`getRangeFontName` 返回 mixed）、SVG 导出全转路径——即文件用了**本机不存在且名字无法解析**的字体。此时 §3 的 `replace_page_font` 无效（它按字体名匹配，而名字读不出），必须用 `fix_page_missing_fonts`（判定＝**身份读不出或加载失败** → 整节点设目标字体）。

**一键运行**（前提：§2 三查 + §6 补丁含 `fix_page_missing_fonts` / `list_pages`；其余 Figma 标签页的 figmingo 面板已关闭）。脚本双份存放：仓库 [figmingo-tools/auto-font-fix.js](figmingo-tools/auto-font-fix.js)（持久）与 `%TEMP%\figmingo-sidecar\`（易失副本）：

```powershell
# 先 dry-run 只扫描不改（看各页 unreadable 数量）
node "figmingo-tools\auto-font-fix.js" --expect "<目标文件名>" --dry
# 确认后正式执行 → 自动 扫描→修复→复扫→落盘 JSON 报告
node "figmingo-tools\auto-font-fix.js" --expect "<目标文件名>"
# 运行中的插件若是旧版（无 list_pages 或未做 loadAllPagesAsync）时，用页面清单兜底：
node "figmingo-tools\auto-font-fix.js" --expect "<目标文件名>" --pages "0:1,0:6105,..."
```

> 脚本通过 `require` 引用 npm 全局 figmingo-mcp 自带的 `ws` 模块，无需额外安装依赖；从任意目录运行均可。

脚本自动完成：**双重文件校验**（hello fileName + get_file_info，不符即退出不发命令）→ `list_pages` 走桥取页面清单（零 REST 配额）→ 逐页扫描算「不可读节点数」→ 仅对有残留的页执行修复 → 复扫验证 → `auto-font-fix-report-<时间戳>.json`。实测：CDP 文件 30 页 15,651 节点全流程约 4 分钟。

**实战教训（务必遵守）**：

| 陷阱 | 对策 |
|---|---|
| 其他标签页的插件实例**抢占 39220 桥**，命令会发到错误文件（node id 跨文件撞号！） | 操作前关掉所有非目标文件的 figmingo 面板；脚本已内置双重校验，文件不符拒发 |
| 侧车 `cmds.jsonl` 被清空后**行游标错位**，新命令永不发送 | 重启侧车进程（auto-font-fix.js 无此问题，不用队列文件） |
| `getLocalTextStyles()` 在动态页文档报错 | 一律用 `getLocalTextStylesAsync()`（补丁已处理） |
| REST 整文件读取 429 频发 | 页面清单走插件 `list_pages`（**必须先 `await figma.loadAllPagesAsync()`**，动态页文档不加载就读 children 会抛错）；插件实例过旧时用 `--pages` 兜底 |
| 实例内文本被修复跳过 | 主组件修复后实例文本自动跟随，复扫即可确认；仍有残留时单独处理 |
| 修复会把混排字重压平为 Regular | 缺字体场景可接受；对可读字体的文件用 §3 标准替换（保留字重映射） |

## 8. 新对话启动语（复制即用）

> 读取 design-md/woqu/HANDOFF-FONT-REPLACE.md，按手册对 Figma 文件（p0DwD6tTD7JEh2C5DcM9xp）执行字体替换：目标页面「控件」0:79665，替换 Roboto Regular → Noto Sans SC（走通道 A 插件桥）。

（2026-10-09 归档注：上启动语对应任务已完成——全文件 19 页零残留。新对话可复用通道 A 做任意页面的复扫/替换，扫描/读树用 `node %TEMP%\..\.figmingo\read.js <PAGE_ID> - out.json`。）

（若新会话无 `mcp__figmingo__*` 工具且不需写画布，扫描/读树用 `node %TEMP%\..\.figmingo\read.js <PAGE_ID> - out.json` 即可。）

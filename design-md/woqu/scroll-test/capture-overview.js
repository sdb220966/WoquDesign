/* 临时验证脚本:概览页 Dashboard(Figma 261105ODM 0:6196 / 25 号 Dashboard Page Pattern)
   断言:加载无错 / 指标卡 / 告警与诊断三栏 / 折线图×7(曲线+图例)/ 横向柱状图×4(阈值标红)/
   筛选下拉 / 分段 Tab / 帮助 tooltip / 刷新 toast / 侧边栏「概览」跳转出入口 / 窗口化横滚 */
const { chromium } = require('playwright');

const BASE = 'file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu';
const URL = BASE + '/prototypes/odm/overview/overview.html';

let pass = 0, fail = 0;
const failures = [];
function check(name, cond) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; failures.push(name); console.log('FAIL  ' + name); }
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto(URL);
  await page.waitForTimeout(1500);

  // ---- 1. 加载态 ----
  console.log('== 1. 加载态 ==');
  check('无 JS 报错', errors.length === 0);
  const title = (await page.locator('#page-title').textContent()).trim();
  check('page-title = 概览', title === '概览');
  const activeMenu = (await page.locator('.app-sidebar .menu-item.active').textContent()).trim();
  check('侧边栏「概览」active', activeMenu === '概览');

  // ---- 2. 指标卡区 ----
  console.log('== 2. 指标卡 ==');
  const cards = await page.locator('.stat-card').count();
  check('指标卡 ×4', cards === 4);
  const nums = await page.locator('.stat-num').allTextContents();
  check('总数 8/5/5/8', JSON.stringify(nums) === JSON.stringify(['8', '5', '5', '8']));
  const icons = await page.locator('.stat-icon img').count();
  check('卡片图标 ×4(img 加载)', icons === 4);
  const imgOk = await page.locator('.stat-icon img').first().evaluate(img => img.complete && img.naturalWidth > 0);
  check('图标真实解码成功', imgOk);
  const titles = await page.locator('.stat-title').allTextContents();
  check('卡标题含「OB 数据库集群」', titles[0] === 'OB 数据库集群');
  // 图标上探:图标 top 应高于卡片 top
  const overhang = await page.locator('.stat-card').first().evaluate(card => {
    const icon = card.querySelector('.stat-icon').getBoundingClientRect();
    return icon.top < card.getBoundingClientRect().top;
  });
  check('64 图标上探卡顶(icon.top < card.top)', overhang);
  // 状态点配色:健康=success,异常=error,其他=N4
  const dot1 = await page.locator('.stat-card').first().locator('.stat-dot').first().evaluate(el => getComputedStyle(el).backgroundColor);
  check('健康点 success 绿', dot1 === 'rgb(10, 193, 133)');

  // ---- 3. 告警与诊断 ----
  console.log('== 3. 告警与诊断 ==');
  const pies = await page.locator('.pie-echarts canvas').count();
  check('饼图 ECharts canvas ×2', pies === 2);
  const pieCfg = await page.evaluate(() =>
    ['pie-0', 'pie-1'].map(k => {
      const o = window.__OV_CHARTS.find(c => c.key === k).chart.getOption();
      const els = o.graphic[0].elements;
      const radius = o.series[0].radius;
      return { total: els.find(e => e.type === 'text').style.text, segs: o.series[0].data.length,
               donut: Array.isArray(radius) && radius[0] === 41 && radius[1] === 55 };
    }));
  check('饼心总数 28/24', pieCfg[0].total === '28' && pieCfg[1].total === '24');
  check('环形图内径 41 / 外径 55(环宽 14)', pieCfg.every(p => p.donut));
  check('饼图扇区 2/3(严重+警告 / +高危)', pieCfg[0].segs === 2 && pieCfg[1].segs === 3);
  const lgItems = await page.locator('.pie-legend .lg-item').count();
  check('饼图图例项 = 5(2+3)', lgItems === 5);
  const diagNums = await page.locator('.diag-num').allTextContents();
  check('性能诊断 2/1/27/12', JSON.stringify(diagNums) === JSON.stringify(['2', '1', '27', '12']));
  const colDividers = await page.locator('.ov-col + .ov-col').count();
  check('三栏竖分割线 ×2', colDividers === 2);

  // ---- 4. 折线图(ECharts) ----
  console.log('== 4. 折线图 ==');
  const lineBlocks = await page.locator('[data-line]').count();
  check('折线图块 ×7', lineBlocks === 7);
  const lineCanvas = await page.locator('[data-line] .lc-echarts canvas').count();
  check('折线 ECharts canvas ×7', lineCanvas === 7);
  const loadOpt = await page.evaluate(() => {
    const o = window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption();
    return { series: o.series.length, colors: o.series.map(s => s.lineStyle.color), xData: o.xAxis[0].data.length,
             names: o.series.map(s => s.name) };
  });
  check('系统负载 4 条曲线(含 10.73.130.145)', loadOpt.series === 4 && loadOpt.names[3] === '10.73.130.145');
  check('系列色 #3d88f2/#41d9a6/#fac357/#547199',
    JSON.stringify(loadOpt.colors) === JSON.stringify(['#3d88f2', '#41d9a6', '#fac357', '#547199']));
  check('X 轴 131 类目(0~26 步长 0.2,两端 5 null)+ 曲线 121 采样点(段距 1/20 粒度)', loadOpt.xData === 131
    && await page.evaluate(() => {
      const s = window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption().series[0];
      return s.data.length === 131 && s.data.slice(0, 5).every(v => v === null) && s.data[5] !== null;
    }));
  const ticks = await page.evaluate(() => {
    const chart = window.__OV_CHARTS.find(c => c.key === 'load').chart;
    // 131 类目方案:时间点位于类目索引 5/25/45/65/85/105/125(值 1/5/…/25)
    return [5, 25, 45, 65, 85, 105, 125].map(i => chart.convertToPixel({ xAxisIndex: 0, yAxisIndex: 0 }, [i, 0])[0]);
  });
  // 段距相等:6 段差值 < 1px;段距落在 80~160 区间
  const segs = ticks.slice(1).map((x, i) => +(x - ticks[i]).toFixed(1));
  check('7 刻度 6 段段距相等(±1px)', Math.max(...segs) - Math.min(...segs) < 1);
  check('段距落在 80~160px 区间', segs[0] >= 80 && segs[0] <= 160);
  const tickInsetL = +(ticks[0] - 80).toFixed(1), tickInsetR = +(672 - ticks[6]).toFixed(1);
  check('首尾刻度内缩 ≈24px(22~25)', tickInsetL >= 22 && tickInsetL <= 25 && tickInsetR >= 22 && tickInsetR <= 25);
  const cpuOpt = await page.evaluate(() => {
    const o = window.__OV_CHARTS.find(c => c.key === 'cpu-pct').chart.getOption();
    return { yMax: o.yAxis[0].max, yInterval: o.yAxis[0].interval };
  });
  check('CPU 使用率 Y 轴 0–2.5 步长 0.5(6 档)', cpuOpt.yMax === 2.5 && cpuOpt.yInterval === 0.5);
  const lgRows = await page.locator('[data-line="qps"] .lg-row').count();
  check('QPS 图例 = 表头 + 3 主机行', lgRows === 4);
  const lgHeadColor = await page.locator('[data-line="qps"] .lg-row.lg-head .lg-stats span').first().evaluate(el => getComputedStyle(el).color);
  check('图例统计头主色', lgHeadColor === 'rgb(0, 90, 255)');
  const qpsLegend1 = await page.locator('[data-line="qps"] .lg-row').nth(1).locator('.lg-stats span').first().textContent();
  check('QPS 图例 Mean 4571.8(照稿)', qpsLegend1 === '4571.8');
  // 列宽口径:每列 = 行宽 14%(min 80)
  const statCols = await page.evaluate(() => {
    const row = document.querySelector('[data-line="qps"] .lg-row:not(.lg-head)');
    const rowW = row.getBoundingClientRect().width;
    const spans = [...row.querySelectorAll('.lg-stats span')].map(s => s.getBoundingClientRect().width);
    return { rowW, spans, expect: +(rowW * 0.14).toFixed(1) };
  });
  check('统计列宽 = 行宽 14%(±1px)',
    statCols.spans.every(w => Math.abs(w - statCols.expect) <= 1));
  check('统计列最小 80px(1280 视口下再验)', statCols.spans.every(w => w >= 80));

  // ---- 5. 柱状图(ECharts,阈值标红) ----
  console.log('== 5. 柱状图 ==');
  const barBlocks = await page.locator('[data-bar]').count();
  check('柱状图块 ×4', barBlocks === 4);
  const barCanvas = await page.locator('[data-bar] .bc-echarts canvas').count();
  check('柱状 ECharts canvas ×4', barCanvas === 4);
  const cpuBar = await page.evaluate(() => {
    const c = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc');
    const s = c.chart.getOption().series[0];
    const tracks = c.chart.getOption().graphic[0].elements.filter(e => e.id.indexOf('bar-track-') === 0);
    return { values: s.data.map(d => d.value), colors: s.data.map(d => d.itemStyle.color),
             barWidth: s.barWidth, tracks, labelPos: s.label.position };
  });
  check('CPU 分配率 86.4% 标红', cpuBar.values[1] === 86.4 && cpuBar.colors[1] === '#f53f3f');
  check('CPU 分配率 51.4% 主色蓝', cpuBar.values[0] === 51.4 && cpuBar.colors[0] === '#005aff');
  check('barWidth 随行数取分配表值(2 行 → 42)', cpuBar.barWidth === 42);
  check('条轨 graphic 自绘,行数与数据一致(透明 N1 合成色)',
    cpuBar.tracks.length === cpuBar.values.length &&
    cpuBar.tracks.every(t => t.style.fill.replace(/\s/g, '') === 'rgba(222,232,245,0.3)' && t.shape.height === 42));
  check('条尾值标签右置', cpuBar.labelPos === 'right');
  // hover 高亮带:第二行(86.4% 标红行)hover → 条轨 N2 且上下各外扩 8px(58 高)
  // (mouse.move 不会自动滚动,先滚入视口)
  await page.locator('[data-bar="cpu-alloc"]').scrollIntoViewIfNeeded();
  const hoverPt = await page.evaluate(() => {
    const c = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc');
    const r = c.chart.getDom().getBoundingClientRect();
    const cy = c.chart.convertToPixel({ yAxisIndex: 0 }, 1);
    return { x: r.x + 140 + (r.width - 140) * 0.5, y: r.y + cy };
  });
  await page.mouse.move(10, 10);
  await page.mouse.move(hoverPt.x, hoverPt.y, { steps: 3 });
  await page.waitForTimeout(250);
  const hovTracks = await page.evaluate(() => {
    const els = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc').chart.getOption().graphic[0].elements;
    return {
      tracks: els.filter(e => e.id.indexOf('bar-track-') === 0),
      hits: els.filter(e => e.id.indexOf('bar-hit-') === 0),
      band: els.find(e => e.id === 'bar-hover-band')
    };
  });
  check('hover 外扩带 透明 N2 合成色,上下各外扩 8px(58 高)',
    hovTracks.band && hovTracks.band.style.fill.replace(/\s/g, '') === 'rgba(205,215,228,0.3)' &&
    hovTracks.band.shape.height === 58 && hovTracks.band.invisible === false);
  check('hover 行条轨隐藏(外扩带单层接管,整带均一 N2)',
    hovTracks.tracks[1].invisible === true && hovTracks.tracks[0].invisible === false);
  check('hit 层恒可见(全透明,条轨隐藏后整行 hit 不丢)',
    hovTracks.hits.length === 2 && hovTracks.hits.every(h => h.invisible !== true));
  await page.mouse.move(10, 10);
  await page.waitForTimeout(250);
  const idleTracks = await page.evaluate(() => {
    const els = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc').chart.getOption().graphic[0].elements;
    return { tracks: els.filter(e => e.id.indexOf('bar-track-') === 0), band: els.find(e => e.id === 'bar-hover-band') };
  });
  check('移出后外扩带隐藏、条轨复位', idleTracks.band.invisible === true &&
    idleTracks.tracks.every(t => t.invisible !== true &&
      t.style.fill.replace(/\s/g, '') === 'rgba(222,232,245,0.3)'));
  // 灰轨区(柱条右侧、行右缘 20px 内)也应触发整行 hover(条轨 = hit 区)
  const greyPt = await page.evaluate(() => {
    const c = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc');
    const r = c.chart.getDom().getBoundingClientRect();
    const x1 = c.chart.convertToPixel({ xAxisIndex: 0 }, 100);
    const cy = c.chart.convertToPixel({ yAxisIndex: 0 }, 0);
    return { x: r.x + x1 - 20, y: r.y + cy };
  });
  await page.mouse.move(greyPt.x, greyPt.y, { steps: 3 });
  await page.waitForTimeout(250);
  const greyBand = await page.evaluate(() => {
    const els = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc').chart.getOption().graphic[0].elements;
    return els.find(e => e.id === 'bar-hover-band');
  });
  check('灰轨区(柱条右侧)hover 同样触发外扩带', greyBand && greyBand.invisible === false);
  const memBar = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'mem-alloc').chart.getOption().series[0].data.map(d => d.itemStyle.color));
  check('内存分配率 82.4/89.6 双红', memBar.every(c => c === '#f53f3f'));
  const diskBar = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'disk-usage').chart.getOption().series[0].data.map(d => d.itemStyle.color));
  check('数据盘 5.4/1.4 主色蓝', diskBar.every(c => c === '#005aff'));
  const gridStep = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'cpu-alloc').chart.getOption().xAxis[0].interval);
  check('竖网格线每 20%(6 条)', gridStep === 20);
  // 最右侧 100% 轴线距容器右缘 24px;网格线与「100%」标签像素可绘制(不裁切)
  const rightAxis = await page.evaluate(() => {
    const c = window.__OV_CHARTS.find(c => c.key === 'cpu-alloc');
    const dom = c.chart.getDom();
    const w = dom.getBoundingClientRect().width;
    const x1 = c.chart.convertToPixel({ xAxisIndex: 0 }, 100);
    const cv = dom.querySelector('canvas');
    const ctx2 = cv.getContext('2d');
    const s = cv.width / w;
    const near = (x, y, r, g, b, tol) => {
      const d = ctx2.getImageData(Math.round(x * s), Math.round(y * s), 1, 1).data;
      return Math.abs(d[0] - r) < tol && Math.abs(d[1] - g) < tol && Math.abs(d[2] - b) < tol;
    };
    let lineHit = false;
    for (let dx = -3; dx <= 3 && !lineHit; dx++)
      for (let y = 10; y < 175 && !lineHit; y += 5) if (near(x1 + dx, y, 227, 231, 237, 8)) lineHit = true;
    let labelHit = false;
    for (let x = x1 - 22; x <= x1 + 22 && !labelHit; x += 2)
      for (let y = 183; y <= 203 && !labelHit; y += 2) if (near(x, y, 107, 119, 142, 30)) labelHit = true;
    return { x1, w, lineHit, labelHit };
  });
  check('最右侧 100% 网格线距右缘 24px 且可绘制', Math.round(rightAxis.x1) === Math.round(rightAxis.w - 24) && rightAxis.lineHit);
  check('「100%」轴标签完整绘制(右侧不裁切)', rightAxis.labelHit);

  // ---- 6. 筛选下拉(文字态触发器) ----
  console.log('== 6. 筛选下拉 ==');
  const firstDd = page.locator('.ov-dd').first();
  await firstDd.locator('.ov-dd-trigger').click();
  await page.waitForTimeout(150);
  check('下拉面板展开', await firstDd.locator('.ov-dd-panel').isVisible());
  await firstDd.locator('.ov-dd-option').nth(1).click();
  await page.waitForTimeout(150);
  const ddText = (await firstDd.locator('.dd-text').textContent()).trim();
  check('选项回填触发器文案', ddText === '一体机-01');
  check('选后面板收起', !(await firstDd.locator('.ov-dd-panel').isVisible()));
  // Esc 收起 + 点空白收起
  await firstDd.locator('.ov-dd-trigger').click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  check('Esc 收起', !(await firstDd.locator('.ov-dd-panel').isVisible()));

  // ---- 7. 分段 Tab ----
  console.log('== 7. 分段 Tab ==');
  // 作用域 [data-seg]:区块内还有主机标识 mini-seg,不能裸选 .ov-seg
  const seg = page.locator('[data-mon="cpu"] .ov-seg[data-seg]');
  await seg.locator('.ov-seg-item').nth(1).click();
  const segActive = (await seg.locator('.ov-seg-item.active').textContent()).trim();
  check('分段 Tab active 切换', segActive === '磁盘与文件系统性能');
  await page.waitForTimeout(400); // 陷阱 8:transition all .15s,样式采样须避开中间值
  const segActiveBg = await seg.locator('.ov-seg-item.active').evaluate(el => getComputedStyle(el).backgroundColor);
  check('active 白底', segActiveBg === 'rgb(255, 255, 255)');
  const toolBtnText = (await page.locator('[data-mon="cpu"] .ov-tool-btn').textContent()).replace(/\s+/g, '');
  // 此刻磁盘 Tab 已 active(nth(1) 点击后),徽标 = 磁盘清单 10 项
  check('已选图表徽标随 Tab 清单联动(磁盘 Tab → 10)', toolBtnText.includes('已选图表') && toolBtnText.includes('10'));

  // ---- 7.5 Tab 数据集联动(design Tab02) ----
  console.log('== 7.5 Tab 数据集联动 ==');
  const diskTitles = await page.evaluate(() =>
    [...document.querySelectorAll('[data-grid="cpu"] .ct-text')].map(e => e.textContent));
  check('磁盘 Tab:切换为十图数据集(延迟×2+IOPS×2+吞吐×2+文件系统/inode+OSM×2)',
    JSON.stringify(diskTitles) === JSON.stringify(['磁盘 IO 延迟（读）', '磁盘 IO 延迟（写）', '磁盘读 IOPS', '磁盘写 IOPS',
      '磁盘读吞吐', '磁盘写吞吐', '文件系统使用率', 'inode 使用率', 'OSM 存储池碎片化程度', 'OSM 存储池使用率']));
  check('磁盘 Tab:主机标识 mini-seg 显示', await page.locator('[data-mon="cpu"] .host-flag').isVisible());
  const diskY = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'disk-io-read').chart.getOption().yAxis[0].max);
  check('磁盘 IO 延迟（读）Y 上限 2ms(照稿)', diskY === 2);
  await page.locator('.ov-seg-item[data-tab="tenant"]').click();
  await page.waitForTimeout(400);
  const tenantInfo = await page.evaluate(() => {
    const bars = window.__OV_CHARTS.filter(c => c.section === 'res');
    const ds = bars.find(c => c.key === 't-dataspace').chart.getOption();
    return {
      titles: [...document.querySelectorAll('[data-grid="res"] .ct-text')].map(e => e.textContent),
      dsMax: ds.xAxis[0].max, dsVals: ds.series[0].data.map(d => d.value),
      cpuVals: bars.find(c => c.key === 't-cpu').chart.getOption().series[0].data.map(d => d.value)
    };
  });
  check('租户 Tab:四图切换为租户资源数据集',
    JSON.stringify(tenantInfo.titles) === JSON.stringify(['CPU 消耗比', '内存消耗比', '数据空间占用量（GiB）', '日志盘使用率']));
  check('租户 Tab:数据空间 GiB 轴 0~0.10 + 照稿值 0.01/0.09',
    tenantInfo.dsMax === 0.1 && JSON.stringify(tenantInfo.dsVals) === JSON.stringify([0.09, 0.01]));
  check('租户 Tab:CPU 消耗比照稿 86.4/51.4',
    JSON.stringify(tenantInfo.cpuVals) === JSON.stringify([51.4, 86.4]));
  check('租户 Tab:租户筛选+已选图表显示', await page.locator('section[data-mon="res"] [data-tab-extra]').isVisible());
  await page.locator('.ov-seg-item[data-tab="db"]').click();
  await page.waitForTimeout(400);
  const dbInfo = await page.evaluate(() => ({
    titles: [...document.querySelectorAll('[data-grid="perf"] .ct-text')].map(e => e.textContent),
    lockY: window.__OV_CHARTS.find(c => c.key === 'd-lockwt').chart.getOption().yAxis[0].max
  }));
  check('数据库性能 Tab:六图(含活跃会话数/响应时间/锁等待)',
    dbInfo.titles.length === 6 && dbInfo.titles.includes('活跃会话数') && dbInfo.titles.includes('锁等待时间'));
  check('锁等待时间 Y 上限 12µs(照稿)', dbInfo.lockY === 12);
  // 复位三区默认态,后续断言(9/9.5/9.6)基于 Tab01 默认数据集
  await page.locator('.ov-seg-item[data-tab="cpu-mem"]').click();
  await page.locator('.ov-seg-item[data-tab="cluster"]').click();
  await page.locator('.ov-seg-item[data-tab="proxy"]').click();
  await page.waitForTimeout(400);
  check('三区复位默认 Tab(图表 13)', await page.evaluate(() => window.__OV_CHARTS.length) === 13);

  // ---- 7.6 已选图表 hover 下拉面板 ----
  console.log('== 7.6 已选图表面板 ==');
  const selBtn = page.locator('[data-mon="cpu"] .ov-tool-btn').first();
  await selBtn.hover();
  await page.waitForTimeout(300);
  check('hover 展开下拉面板', await selBtn.evaluate(el => el.classList.contains('open')));
  const selInfo = await selBtn.evaluate(el => {
    const panel = el.querySelector('.ov-sel-panel');
    const cs = getComputedStyle(panel);
    const grid = getComputedStyle(panel.querySelector('.ov-sel-grid'));
    return {
      items: panel.querySelectorAll('.ov-sel-item[data-item]').length,
      checked: panel.querySelectorAll('.ov-sel-item[data-item].checked').length,
      cols: grid.gridTemplateColumns.split(' ').length,
      radius: cs.borderRadius, shadow: cs.boxShadow.slice(0, 40), w: Math.round(panel.getBoundingClientRect().width)
    };
  });
  check('面板 4 项全选(CPU与内存清单),3 列网格', selInfo.items === 4 && selInfo.checked === 4 && selInfo.cols === 3);
  check('徽标与面板勾选数联动一致(初始)', (await selBtn.locator('.tool-count').textContent()).trim() === String(selInfo.checked));
  check('清单内容 = 系统负载/CPU 使用率/可用物理内存/内存使用率',
    (await selBtn.evaluate(el => [...el.querySelectorAll('.ov-sel-item[data-item]')].map(i => i.dataset.item))).join() ===
    ['系统负载', 'CPU 使用率', '可用物理内存', '内存使用率'].join());
  check('面板皮肤 = 体系标准(白底 LG 圆角 shadow-2-down 574 宽)',
    selInfo.radius === '8px' && selInfo.shadow.indexOf('rgba(19, 29, 48') >= 0 && selInfo.w === 574);
  const headDiv = await selBtn.evaluate(el => {
    const cs = getComputedStyle(el.querySelector('.ov-sel-head'));
    return { bb: cs.borderBottomWidth + ' ' + cs.borderBottomStyle, bc: cs.borderBottomColor };
  });
  check('全选行下分割线 1px N3', headDiv.bb === '1px solid' && headDiv.bc === 'rgb(227, 231, 237)');
  // 取消一项 → 应用 → 徽标 3
  await selBtn.locator('.ov-sel-item[data-item="系统负载"]').click();
  await selBtn.locator('.ov-sel-btn.primary').click();
  await page.waitForTimeout(150);
  check('取消勾选 系统负载 + 应用 → 徽标 3',
    (await selBtn.locator('.tool-count').textContent()).trim() === '3');
  // 重新展开 → 勾回 → 「取消」还原(徽标仍 3)
  await selBtn.hover();
  await page.waitForTimeout(250);
  await selBtn.locator('.ov-sel-item[data-item="系统负载"]').click();
  check('工作副本勾选生效(3+1)', await selBtn.evaluate(el =>
    el.querySelectorAll('.ov-sel-item[data-item].checked').length) === 4);
  await selBtn.locator('.ov-sel-btn.default').click();
  await page.waitForTimeout(150);
  check('「取消」还原已应用集(徽标仍 3)', (await selBtn.locator('.tool-count').textContent()).trim() === '3');
  // 切磁盘 Tab → 徽标与清单切为 10 项
  await page.locator('.ov-seg-item[data-tab="disk-fs"]').click();
  await page.waitForTimeout(300);
  check('切磁盘 Tab → 徽标 10', (await selBtn.locator('.tool-count').textContent()).trim() === '10');
  await selBtn.hover();
  await page.waitForTimeout(250);
  const diskItems = await selBtn.evaluate(el => ({
    n: el.querySelectorAll('.ov-sel-item[data-item]').length,
    first: el.querySelector('.ov-sel-item[data-item]').dataset.item,
    last: [...el.querySelectorAll('.ov-sel-item[data-item]')].pop().dataset.item
  }));
  check('磁盘 Tab 清单 10 项(磁盘 IO 延迟（读）→ OSM 存储池使用率)',
    diskItems.n === 10 && diskItems.first === '磁盘 IO 延迟（读）' && diskItems.last === 'OSM 存储池使用率');
  // 应用过滤联动:磁盘 Tab 下取消「磁盘写吞吐」→ 应用 → 图表 10→9
  await selBtn.locator('.ov-sel-item[data-item="磁盘写吞吐"]').click();
  await selBtn.locator('.ov-sel-btn.primary').click();
  await page.waitForTimeout(400);
  check('应用过滤:取消「磁盘写吞吐」→ 磁盘图 10→9',
    await page.evaluate(() => document.querySelectorAll('[data-grid="cpu"] .chart-block').length) === 9);
  check('应用后徽标 = 9', (await selBtn.locator('.tool-count').textContent()).trim() === '9');
  // 勾回 + 应用 → 恢复 10
  await selBtn.hover();
  await page.waitForTimeout(250);
  await selBtn.locator('.ov-sel-item[data-item="磁盘写吞吐"]').click();
  await selBtn.locator('.ov-sel-btn.primary').click();
  await page.waitForTimeout(400);
  check('恢复勾选 → 磁盘图回 10',
    await page.evaluate(() => document.querySelectorAll('[data-grid="cpu"] .chart-block').length) === 10);
  const ellip = await selBtn.evaluate(el => {
    const long = [...el.querySelectorAll('.ov-sel-item[data-item]')].find(i => i.dataset.item === 'OSM 存储池碎片化程度');
    const lbl = long.querySelector('.lbl');
    const cs = getComputedStyle(lbl);
    const widest = Math.max(...[...el.querySelectorAll('.lbl')].map(l => l.scrollWidth));
    return { ov: cs.overflow, to: cs.textOverflow, min0: cs.minWidth, title: long.title,
             widest, col: long.closest('.ov-sel-grid').querySelector('.ov-sel-item').getBoundingClientRect().width };
  });
  check('文字超宽省略机制(overflow hidden + ellipsis + min-width 0),title 全名',
    ellip.ov === 'hidden' && ellip.to === 'ellipsis' && ellip.min0 === '0px' &&
    ellip.title === 'OSM 存储池碎片化程度' && ellip.widest <= ellip.col + 24);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  await page.locator('.ov-seg-item[data-tab="cpu-mem"]').click();
  await page.waitForTimeout(300);
  // Esc 收起
  await selBtn.hover();
  await page.waitForTimeout(250);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  check('Esc 收起面板', !(await selBtn.evaluate(el => el.classList.contains('open'))));
  // 恢复「系统负载」勾选(此前取消应用的项),使后续 9/9.5/9.6 段默认数据集完整;
  // 先移开鼠标再 hover(Esc 后指针仍在按钮内,mouseenter 不会重触发)
  await page.mouse.move(10, 10);
  await page.waitForTimeout(200);
  await selBtn.hover();
  await page.waitForTimeout(250);
  await selBtn.locator('.ov-sel-item[data-item="系统负载"]').click();
  await selBtn.locator('.ov-sel-btn.primary').click();
  await page.waitForTimeout(300);
  check('恢复系统负载 → cpu 区回 4 图',
    await page.evaluate(() => document.querySelectorAll('[data-grid="cpu"] .chart-block').length) === 4);
  await page.mouse.move(10, 10);

  // ---- 8. 帮助图标 tooltip ----
  console.log('== 8. 帮助 tooltip ==');
  // 陷阱 ×2:① 本页滚动容器是 .app-content(非 window),window.scrollTo 无效;
  // ② locator.hover() 的 scrollIntoView 产生的 scroll 事件延迟派发,会在
  // mouseenter 设好 100ms showTimer 之后到达 → scroll-hide 清掉定时器。
  // → 先滚容器到顶、等 scroll 事件结算,再纯 mouse.move 到量好的坐标
  await page.evaluate(() => { const ac = document.querySelector('.app-content'); if (ac) ac.scrollTop = 0; });
  await page.waitForTimeout(250);
  const helpPt = await page.locator('.ov-col-title .label-help').first().evaluate(el => {
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await page.mouse.move(helpPt.x, helpPt.y);
  await page.waitForTimeout(400);
  const tipShown = await page.locator('#label-help-tip.show').count();
  check('hover 100ms 后 tooltip 显示', tipShown === 1);
  const tipText = (await page.locator('#label-help-tip').textContent()).trim();
  check('tooltip 文案 = data-tip', tipText === '当前未恢复告警按严重程度的分布统计');

  // ---- 9. 刷新交互 ----
  console.log('== 9. 刷新 ==');
  await page.mouse.move(10, 300);
  await page.locator('.page-title-icon').click();
  await page.waitForTimeout(200);
  check('点击 spin 动画类挂载', await page.locator('.page-title-icon.spinning').count() === 1);
  await page.waitForTimeout(700);
  check('toast「页面已刷新」', (await page.locator('#msg-text').textContent()).trim() === '页面已刷新');
  check('刷新后曲线仍在(ECharts 重绘)', (await page.locator('[data-line] .lc-echarts canvas').count()) === 7);

  // ---- 9.5 图表 tooltip(ECharts 原生) ----
  console.log('== 9.5 tooltip ==');
  const lcBox = await page.locator('[data-line="load"] .lc-echarts canvas').boundingBox();
  await page.mouse.move(lcBox.x + lcBox.width / 2, lcBox.y + lcBox.height / 2);
  await page.waitForTimeout(400);
  const chartTip = await page.evaluate(() => {
    const t = [...document.querySelectorAll('div')].find(d => d.style.position === 'absolute' && d.textContent.includes('10.73.130.136'));
    return t ? t.textContent : '';
  });
  check('axis tooltip 显示主机名与数值', chartTip.includes('10.73.130.136'));
  await page.mouse.move(10, 10);

  // ---- 9.6 图例开关(参考页 monitor/cluster「数据库性能」折线交互:点击 = 隐藏该条) ----
  console.log('== 9.6 图例开关 ==');
  const lgRowsEx = page.locator('[data-line="load"] .lg-row:not(.lg-head)');
  await lgRowsEx.nth(1).click();
  await page.waitForTimeout(300);
  const afterHide = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption().series.map(x => x.data.some(v => v !== null)));
  check('点击第 2 行隐藏该条(4 系列)', JSON.stringify(afterHide) === JSON.stringify([true, false, true, true]));
  check('隐藏行弱化 lg-dim ×1', (await page.locator('[data-line="load"] .lg-row.lg-dim').count()) === 1);
  await lgRowsEx.nth(0).click();
  await page.waitForTimeout(300);
  const two = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption().series.map(x => x.data.some(v => v !== null)));
  check('第 1 行也隐藏(多行可同时隐藏)', JSON.stringify(two) === JSON.stringify([false, false, true, true]));
  check('隐藏行弱化 lg-dim ×2', (await page.locator('[data-line="load"] .lg-row.lg-dim').count()) === 2);
  await lgRowsEx.nth(1).click();
  await page.waitForTimeout(300);
  const restored1 = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption().series.map(x => x.data.some(v => v !== null)));
  check('再点第 2 行恢复(仅第 1 行仍隐藏)', JSON.stringify(restored1) === JSON.stringify([false, true, true, true]));
  check('弱化类计数同步(×1)', (await page.locator('[data-line="load"] .lg-row.lg-dim').count()) === 1);
  await lgRowsEx.nth(0).click();
  await page.waitForTimeout(300);
  const allShown = await page.evaluate(() =>
    window.__OV_CHARTS.find(c => c.key === 'load').chart.getOption().series.map(x => x.data.some(v => v !== null)));
  check('全部恢复', JSON.stringify(allShown) === JSON.stringify([true, true, true, true]));
  check('弱化类清空', (await page.locator('[data-line="load"] .lg-row.lg-dim').count()) === 0);

  // ---- 9.7 图例滚动条组件规范(06 §4.7.4) ----
  console.log('== 9.7 图例滚动条 ==');
  const sbStyle = await page.evaluate(() => {
    const body = document.querySelector('[data-line="qps"] .lg-body');
    const thumb = getComputedStyle(body, '::-webkit-scrollbar-thumb');
    const track = getComputedStyle(body, '::-webkit-scrollbar-track');
    const bar = getComputedStyle(body, '::-webkit-scrollbar');
    return { w: bar.width, thumbBg: thumb.backgroundColor, thumbRadius: thumb.borderRadius, trackBg: track.backgroundColor,
             gutter: getComputedStyle(body).scrollbarGutter };
  });
  check('滚动条宽 12px', sbStyle.w === '12px');
  check('thumb N3 rgb(227,231,237)', sbStyle.thumbBg === 'rgb(227, 231, 237)');
  check('thumb 圆角 6px', sbStyle.thumbRadius === '6px');
  check('轨道透明', sbStyle.trackBg === 'rgba(0, 0, 0, 0)');
  check('gutter stable(常驻右缘 20px 区)', sbStyle.gutter === 'stable');
  const thumbBox = await page.evaluate(() => {
    const body = document.querySelector('[data-line="qps"] .lg-body');
    const t = getComputedStyle(body, '::-webkit-scrollbar-thumb');
    return { borderLR: t.borderLeftWidth + '/' + t.borderRightWidth, clip: t.backgroundClip };
  });
  check('thumb 8px 居中(border 左右 2px + padding-box 裁切)',
    thumbBox.borderLR === '2px/2px' && thumbBox.clip === 'padding-box');

  // ---- 9.8 下钻抽屉(design 0:1768) ----
  console.log('== 9.8 下钻抽屉 ==');
  const loadBlk = page.locator('[data-line="load"]');
  await loadBlk.scrollIntoViewIfNeeded();
  await loadBlk.locator('.chart-tool[title="下钻"]').click();
  await page.waitForTimeout(500);
  check('下钻图标 → 抽屉+遮罩展开', await page.evaluate(() =>
    document.getElementById('drill-drawer').classList.contains('open') &&
    document.getElementById('drill-mask').classList.contains('show')));
  check('抽屉标题 = 图表名 + 下钻分析', (await page.locator('#drill-title').textContent()) === '系统负载下钻分析');
  const drillInfo = await page.evaluate(() => ({
    charts: window.__DRILL_CHARTS.length,
    titles: [...document.querySelectorAll('#drill-charts .ct-text')].map(e => e.textContent),
    hosts: [...document.querySelectorAll('.ds-item')].map(e => e.textContent),
    legend: document.querySelector('#drill-charts .lg-row:not(.lg-head) .lg-name').textContent.trim(),
    w: document.getElementById('drill-drawer').getBoundingClientRect().width,
    series: window.__DRILL_CHARTS[0].getOption().series.length,
    lock: document.querySelector('.app-content').style.overflow
  }));
  check('抽屉四图(系统负载/CPU 使用率/可用物理内存/内存使用率)',
    drillInfo.charts === 4 && JSON.stringify(drillInfo.titles) === JSON.stringify(['系统负载', 'CPU 使用率', '可用物理内存', '内存使用率']));
  check('细分列表 4 主机(136/137/143/149),单系列图例 = 当前主机',
    JSON.stringify(drillInfo.hosts) === JSON.stringify(['10.73.130.136', '10.73.130.137', '10.73.130.143', '10.73.130.149']) &&
    drillInfo.legend === '10.73.130.136' && drillInfo.series === 1);
  check('抽屉宽 1080,底页滚动锁定', drillInfo.w === 1080 && drillInfo.lock === 'hidden');
  await page.locator('.ds-item[data-host="10.73.130.143"]').click();
  await page.waitForTimeout(400);
  check('切换主机 → 图例/系列跟随', await page.evaluate(() =>
    document.querySelector('#drill-charts .lg-row:not(.lg-head) .lg-name').textContent.trim() === '10.73.130.143' &&
    window.__DRILL_CHARTS[0].getOption().series[0].name === '10.73.130.143'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('Esc 关闭 + 解锁滚动', await page.evaluate(() =>
    !document.getElementById('drill-drawer').classList.contains('open') &&
    document.querySelector('.app-content').style.overflow === ''));
  // 筛选卡(05 §9.3):label 右对齐 116 / 下拉框 / 时间范围组件
  await loadBlk.locator('.chart-tool[title="下钻"]').click();
  await page.waitForTimeout(500);
  const fcInfo = await page.evaluate(() => ({
    align: getComputedStyle(document.querySelector('.df-label')).textAlign,
    labelW: document.querySelector('.df-label').getBoundingClientRect().width,
    rangerH: document.querySelector('.df-ranger').getBoundingClientRect().height,
    tagBg: getComputedStyle(document.querySelector('.ranger-tag')).backgroundColor,
    tagColor: getComputedStyle(document.querySelector('.ranger-tag')).color,
    times: [...document.querySelectorAll('.ranger-input')].map(e => e.textContent.trim())
  }));
  check('筛选卡 label 116 右对齐', fcInfo.align === 'right' && fcInfo.labelW === 116);
  check('时间范围组件 ob-date-ranger 形态(34 高 + 快捷标签 #e2e8f3/#5c6b8a + 起止时间)',
    fcInfo.rangerH === 34 && fcInfo.tagBg === 'rgb(226, 232, 243)' && fcInfo.tagColor === 'rgb(92, 107, 138)' &&
    fcInfo.times[0] === '2026年11月26日 12:57:00' && fcInfo.times[1] === '2026年11月26日 13:51:00');
  const ddEl = page.locator('.df-input').first();
  await ddEl.click();
  await page.waitForTimeout(250);
  check('筛选卡下拉框展开(select-option 面板)', await ddEl.evaluate(el => el.classList.contains('open')) &&
    (await ddEl.locator('.df-dd-option').count()) === 4);
  const ddStyle = await ddEl.evaluate(el => {
    const caret = el.querySelector('.df-caret');
    const cSvg = caret.querySelector('svg');
    const panel = el.querySelector('.df-dd-panel');
    const opt = panel.querySelector('.df-dd-option');
    const pcs = getComputedStyle(panel);
    const ocs = getComputedStyle(opt);
    return {
      svg: !!cSvg, svgW: cSvg ? Math.round(cSvg.getBoundingClientRect().width) : 0,
      color: getComputedStyle(caret).color,
      pw: Math.round(panel.getBoundingClientRect().width),
      iw: Math.round(el.getBoundingClientRect().width),
      radius: pcs.borderRadius, shadow: pcs.boxShadow.slice(0, 40),
      optH: Math.round(opt.getBoundingClientRect().height), optPad: ocs.padding, optRadius: ocs.borderRadius
    };
  });
  check('caret = IconPark 1273585 14×14 N6', ddStyle.svg && ddStyle.svgW === 14 && ddStyle.color === 'rgb(133, 144, 164)');
  check('下拉面板与控件等宽', ddStyle.pw === ddStyle.iw);
  check('面板照 ant-select 实测(radius 8/三层阴影/选项 32·5 12·radius 4)',
    ddStyle.radius === '8px' && ddStyle.shadow.indexOf('54, 69, 99') >= 0 &&
    ddStyle.optH === 32 && ddStyle.optPad === '5px 12px' && ddStyle.optRadius === '4px');
  // 单选回填(一体机选择)
  await ddEl.locator('.df-dd-option').nth(2).click();
  await page.waitForTimeout(150);
  check('选项回填 + 收起', (await ddEl.locator('.df-value').textContent()) === '10.10.90.78' &&
    !(await ddEl.evaluate(el => el.classList.contains('open'))));
  // 多选下拉(主机选择):勾选切换 + tag 回显 + ✕ 删除联动
  const ddMulti = page.locator('.df-input[data-multi]').first();
  await ddMulti.click();
  await page.waitForTimeout(250);
  await ddMulti.locator('.df-dd-option').nth(1).click();
  await page.waitForTimeout(150);
  await ddMulti.locator('.df-dd-option').nth(2).click();
  await page.waitForTimeout(150);
  const multiAdd = await ddMulti.evaluate(el => ({
    open: el.classList.contains('open'),
    tags: [...el.querySelectorAll('.df-tag:not(.df-tag-rest)')].map(t => t.childNodes[0].textContent),
    rest: (el.querySelector('.df-tag-rest') || {}).textContent || null,
    checks: el.querySelectorAll('.df-dd-option.selected').length
  }));
  check('多选:点两项勾选,面板保持打开,3 选中(2 tag + 折叠 +1)',
    multiAdd.open && multiAdd.checks === 3 &&
    JSON.stringify(multiAdd.tags) === JSON.stringify(['10.10.167.190', '10.10.90.78']) && multiAdd.rest === '+ 1');
  await ddMulti.locator('.df-dd-option').nth(1).click();
  await page.waitForTimeout(150);
  const multiDesel = await ddMulti.evaluate(el => ({
    tags: [...el.querySelectorAll('.df-tag:not(.df-tag-rest)')].map(t => t.childNodes[0].textContent),
    rest: (el.querySelector('.df-tag-rest') || {}).textContent || null,
    checks: el.querySelectorAll('.df-dd-option.selected').length
  }));
  check('再点已选项 → 取消勾选(剩 2 选中全部可见)',
    multiDesel.checks === 2 &&
    JSON.stringify(multiDesel.tags) === JSON.stringify(['10.10.167.190', '10.10.90.80']) && multiDesel.rest === null);
  await ddMulti.locator('.df-tag .tag-x').first().click();
  await page.waitForTimeout(150);
  const tagXState = await ddMulti.evaluate(el => ({
    tags: [...el.querySelectorAll('.df-tag')].map(t => t.childNodes[0].textContent),
    checks: el.querySelectorAll('.df-dd-option.selected').length
  }));
  check('tag ✕ 删除 → 面板勾选同步', tagXState.tags.length === 1 && tagXState.checks === 1);
  // 超宽折叠:压窄输入 → 逐档摘除 + 「+N」(照 ant-select-selection-overflow)
  await ddMulti.evaluate(el => { el.style.flex = 'none'; el.style.width = '200px'; });
  await ddMulti.locator('.df-dd-option').nth(3).click();
  await page.waitForTimeout(200);
  const ovState = await ddMulti.evaluate(el => {
    const tags = [...el.querySelectorAll('.df-tag:not(.df-tag-rest)')].map(t => t.childNodes[0].textContent);
    const rest = el.querySelector('.df-tag-rest');
    return { tags, restText: rest ? rest.textContent.trim() : null, restTitle: rest ? rest.title : null,
      fits: el.querySelector('.df-tags').scrollWidth <= el.querySelector('.df-tags').clientWidth + 1 };
  });
  check('超宽折叠:1 tag + 「+ 1」,title 提示隐藏项,不再溢出',
    ovState.tags.length === 1 && ovState.restText === '+ 1' &&
    ovState.restTitle === '10.10.90.92' && ovState.fits);
  await ddMulti.evaluate(el => { el.style.flex = ''; el.style.width = ''; });
  // 注:不按 Esc —— 抽屉层也监听 Esc,会把整个下钻抽屉关掉;后续点外自然收起多选面板
  // 时间选择统一面板:左「最近时间」9 预设 + 右日历,同面板联动
  // 作用域限定筛选卡(放大弹窗内也有同名 .ranger-tag,且隐藏会导致等待)
  const tagEl = page.locator('.drill-filter .ranger-tag');
  await tagEl.click();
  await page.waitForTimeout(300);
  const calInfo = await page.evaluate(() => ({
    open: document.querySelector('.df-ranger').classList.contains('cal-open'),
    w: Math.round(document.querySelector('.ranger-cal-panel').getBoundingClientRect().width),
    presetsW: Math.round(document.querySelector('.cal-presets').getBoundingClientRect().width),
    cellW: Math.round(document.querySelector('.cf-cell').getBoundingClientRect().width),
    presets: document.querySelectorAll('.cal-preset').length,
    firstPreset: document.querySelector('.cal-preset').textContent,
    cells: document.querySelectorAll('.cal-day').length,
    head: document.querySelector('.cal-view').textContent,
    activePreset: (document.querySelector('.cal-preset.active') || {}).textContent || '',
    inputs: [...document.querySelectorAll('.cf-date, .cf-time')].map(i => ({ ph: i.placeholder, y: Math.round(i.getBoundingClientRect().y - document.querySelector('.ranger-cal-panel').getBoundingClientRect().y) })),
    calY: Math.round(document.querySelector('.cal-head').getBoundingClientRect().y - document.querySelector('.ranger-cal-panel').getBoundingClientRect().y)
  }));
  check('统一面板:437 宽 = 预设列 128 + 日历 42 格(2026年11月)',
    calInfo.open && calInfo.w === 437 && calInfo.presetsW === 128 && calInfo.cellW === 128 &&
    calInfo.presets === 9 && calInfo.firstPreset === '近 5 分钟' &&
    calInfo.cells === 42 && calInfo.head === '2026年11月' && calInfo.activePreset === '');
  check('日期时间输入区在日历上方(标签 开始/结束日期 + 开始/结束时间)',
    calInfo.inputs.length === 4 &&
    calInfo.inputs.filter(i => i.ph === '请选择日期').length === 2 &&
    calInfo.inputs.filter(i => i.ph === '请选择时间').length === 2 &&
    calInfo.inputs.every(i => i.y < calInfo.calY));
  await page.locator('.cal-preset[data-preset="近 10 分钟"]').click();
  await page.waitForTimeout(200);
  const presetState = await page.evaluate(() => {
    const s = document.querySelectorAll('.ranger-input')[0].textContent.trim();
    const m = s.match(/(\d+)年(\d+)月(\d+)日\s+(\d+):(\d+):(\d+)/);
    const ts = m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime() : 0;
    return {
      tag: document.querySelector('.ranger-tag').textContent.trim(),
      closed: !document.querySelector('.df-ranger').classList.contains('cal-open'),
      delta: Date.now() - ts
    };
  });
  check('点预设「近 10 分钟」→ 标签联动 + now-10min 回填 + 收起',
    presetState.tag === '近 10 分钟' && presetState.closed && presetState.delta > 9 * 60e3 && presetState.delta < 11 * 60e3);
  // 手动选日期 + 底部时刻选择/取消确定(准提交:确定才生效)
  await page.locator('.ranger-input').first().click();
  await page.waitForTimeout(300);
  await page.locator('.cal-day[data-d="20"][data-in="true"]').click();
  await page.waitForTimeout(150);
  await page.locator('.cal-day[data-d="25"][data-in="true"]').click();
  await page.waitForTimeout(200);
  const midState = await page.evaluate(() => {
    const labels = [...document.querySelectorAll('.cf-cell label')].map(l => l.textContent);
    const i0 = document.querySelector('.cf-date');
    const r0 = i0.getBoundingClientRect();
    return {
      open: document.querySelector('.df-ranger').classList.contains('cal-open'),
      timeInputs: document.querySelectorAll('.cf-time').length,
      dateInputs: document.querySelectorAll('.cf-date').length,
      btns: document.querySelectorAll('.cf-btn.default, .cf-btn.primary').length,
      labels,
      w: Math.round(r0.width), h: Math.round(r0.height)
    };
  });
  check('选完日期面板保持打开,输入区(日期×2+时间×2)在上方 + 底部取消/确定',
    midState.open && midState.timeInputs === 2 && midState.dateInputs === 2 && midState.btns === 2);
  check('四个标签显示(开始日期/开始时间/结束日期/结束时间),输入 128×32',
    JSON.stringify(midState.labels) === JSON.stringify(['开始日期', '开始时间', '结束日期', '结束时间']) &&
    midState.w === 128 && midState.h === 32);
  // 时间选择组件:点「开始时间」输入 → 时/分/秒三列,选值更新
  await page.locator('.cf-time[data-side="start"]').click();
  await page.waitForTimeout(300);
  const tpInfo = await page.evaluate(() => ({
    open: !!document.querySelector('.cf-time-pop.open'),
    cols: document.querySelectorAll('.cf-time-pop.open .cf-col').length,
    opts: document.querySelectorAll('.cf-time-pop.open .cf-opt').length
  }));
  check('点开始时间 → 时间选择组件(3 列 24+60+60 项)', tpInfo.open && tpInfo.cols === 3 && tpInfo.opts === 144);
  await page.locator('.cf-time-pop.open .cf-col[data-u="h"] .cf-opt[data-v="8"]').click();
  await page.waitForTimeout(150);
  await page.locator('.cf-time-pop.open .cf-col[data-u="m"] .cf-opt[data-v="30"]').click();
  await page.waitForTimeout(150);
  await page.locator('.cf-time-pop.open .cf-col[data-u="s"] .cf-opt[data-v="0"]').click();
  await page.waitForTimeout(150);
  check('选时 08 + 分 30 + 秒 00 → 输入值 08:30:00',
    (await page.locator('.cf-time[data-side="start"]').inputValue()) === '08:30:00');
  await page.locator('.cf-btn.primary').click();
  await page.waitForTimeout(200);
  check('确定后生效 2026年11月20日 08:30:00',
    (await page.evaluate(() => document.querySelectorAll('.ranger-input')[0].textContent.trim())) === '2026年11月20日 08:30:00');
  // 取消:重开改日期后取消 → 回退不变
  await page.locator('.ranger-input').first().click();
  await page.waitForTimeout(300);
  await page.locator('.cal-day[data-d="10"][data-in="true"]').click();
  await page.waitForTimeout(150);
  await page.locator('.cf-btn.default').click();
  await page.waitForTimeout(200);
  const cancelState = await page.evaluate(() => ({
    closed: !document.querySelector('.df-ranger').classList.contains('cal-open'),
    s: document.querySelectorAll('.ranger-input')[0].textContent.trim()
  }));
  check('「取消」丢弃待提交(区间不变)', cancelState.closed && cancelState.s.startsWith('2026年11月20日 '));
  await page.keyboard.press('Escape');   // 关下钻抽屉(此处 Esc 目标 = 抽屉)
  await page.waitForTimeout(300);

  // ---- 9.9 图表放大查看弹窗(design 0:2154) ----
  console.log('== 9.9 图表放大弹窗 ==');
  await loadBlk.locator('.chart-tool[title="展开"]').click();
  await page.waitForTimeout(500);
  const zoomInfo = await page.evaluate(() => ({
    show: document.getElementById('zoom-mask').classList.contains('show'),
    title: document.getElementById('zoom-title').textContent,
    series: window.__ZOOM_CHART.getOption().series.length,
    yMax: window.__ZOOM_CHART.getOption().yAxis[0].max,
    legendRows: document.querySelectorAll('#zoom-legend .lg-row:not(.lg-head)').length,
    modalW: Math.round(document.querySelector('.zoom-modal').getBoundingClientRect().width),
    lock: document.querySelector('.app-content').style.overflow,
    navs: document.querySelectorAll('.zr-nav').length,
    tag: document.querySelector('.zoom-ranger .ranger-tag').textContent.trim()
  }));
  check('点展开图标 → 放大弹窗(1200 宽居中,标题 = 图表名,底页锁定)',
    zoomInfo.show && zoomInfo.title === '系统负载' && zoomInfo.modalW === 1200 &&
    zoomInfo.lock === 'hidden');
  check('图表同源(4 系列/Y 上限 8)+ 图例 4 行 + 时间框(§6.3 组件,默认近 1 小时,往后置灰)',
    zoomInfo.series === 4 && zoomInfo.yMax === 8 && zoomInfo.legendRows === 4 &&
    zoomInfo.navs === 2 && zoomInfo.tag === '近 1 小时' &&
    await page.evaluate(() => document.querySelector('.zoom-ranger .zr-nav[data-nav="1"]').classList.contains('disabled')));
  // 往前平移一格 → 标签转「自定义」、「往后」恢复可用
  await page.locator('.zoom-ranger .zr-nav[data-nav="-1"]').click();
  await page.waitForTimeout(200);
  const navState = await page.evaluate(() => ({
    tag: document.querySelector('.zoom-ranger .ranger-tag').textContent.trim(),
    nextEnabled: !document.querySelector('.zoom-ranger .zr-nav[data-nav="1"]').classList.contains('disabled')
  }));
  check('往前平移一格 → 「自定义」+「往后」恢复可用', navState.tag === '自定义' && navState.nextEnabled);
  // 点标签 → 统一时间面板(§6.3 组件复用)
  await page.locator('.zoom-ranger .ranger-tag').click();
  await page.waitForTimeout(300);
  check('时间框点标签 → 统一选择面板展开', await page.evaluate(() =>
    document.querySelector('.zoom-ranger').classList.contains('cal-open') &&
    document.querySelectorAll('.zoom-ranger .cal-preset').length === 9));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  check('Esc 关闭 + 解锁', await page.evaluate(() =>
    !document.getElementById('zoom-mask').classList.contains('show') &&
    document.querySelector('.app-content').style.overflow === ''));
  await page.locator('[data-line="cpu-pct"] .chart-tool[title="展开"]').click();
  await page.waitForTimeout(400);
  check('其他图展开跟随(CPU 使用率,Y 上限 2.5)', await page.evaluate(() =>
    document.getElementById('zoom-title').textContent === 'CPU 使用率' &&
    window.__ZOOM_CHART.getOption().yAxis[0].max === 2.5));
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');

  // ---- 10. 侧边栏跳转出入口 ----
  console.log('== 10. 导航 ==');
  const obHref = await page.locator('.app-sidebar .menu-item[data-href]').first().getAttribute('data-href');
  check('概览页「OB 集群」data-href', obHref === '../ob-cluster/cluster-list/cluster-list.html');
  await page.locator('.app-sidebar .menu-item[data-href]').first().click();
  await page.waitForURL(/cluster-list\.html/);
  check('概览 → 集群列表跳转', page.url().includes('cluster-list.html'));
  // 反向:集群列表 → 概览
  await page.waitForTimeout(800);
  const ovItem = page.locator('.app-sidebar .menu-item[data-href="../../overview/overview.html"]');
  check('集群列表有「概览」入口', (await ovItem.count()) === 1);
  await ovItem.click();
  await page.waitForURL(/overview\/overview\.html/);
  check('集群列表 → 概览跳转', page.url().includes('overview/overview.html'));
  // 第三入口:ob-tenant → 概览
  await page.goto(BASE + '/prototypes/odm/ob-tenant/ob-tenant.html');
  await page.waitForTimeout(1000);
  const tenantOv = page.locator('.app-sidebar .menu-item[data-href="../overview/overview.html"]');
  check('租户页有「概览」入口', (await tenantOv.count()) === 1);

  // ---- 11. 窗口化:横向滚动阈值 1280(与其他模块页面一致) ----
  console.log('== 11. 窗口化 ==');
  await page.goto(URL);
  await page.waitForTimeout(1200);
  const w1680 = await page.evaluate(() => window.__OV_CHARTS.find(c => c.key === 'load').chart.getWidth());
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(800);
  const fit1280 = await page.locator('.app-content').evaluate(el => el.scrollWidth <= el.clientWidth + 1);
  check('1280 视口内容区无横向滚动(流体收缩)', fit1280);
  const w1280 = await page.evaluate(() => window.__OV_CHARTS.find(c => c.key === 'load').chart.getWidth());
  check('ECharts 随容器 resize(472 < 1680 宽)', w1280 < w1680 && w1280 >= 380);
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.waitForTimeout(800);
  const docScroll = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth
  }));
  check('<1280 视口出现文档级横向滚动(body min-width)', docScroll.sw > docScroll.cw);
  await page.setViewportSize({ width: 1680, height: 1077 });
  await page.waitForTimeout(500);
  const noOverflow = await page.locator('.app-content').evaluate(el => el.scrollWidth <= el.clientWidth + 1);
  check('1680 视口无横向溢出', noOverflow);

  // ---- 12. 截图 ----
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'overview.png', fullPage: true });
  console.log('\nscreenshot: scroll-test/overview.png');
  console.log('\nRESULT: pass=' + pass + ' fail=' + fail + (fail ? '\n  - ' + failures.join('\n  - ') : ''));
  await browser.close();
  process.exit(fail ? 1 : 0);
})();

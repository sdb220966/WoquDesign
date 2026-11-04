// capture.js — Playwright 采集 cluster-list.html 主表横向滚动指标
// 4 视口尺寸 × 3 滚动位置,截图 + 指标 JSON,自动检测错位/遮挡/裁剪
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const PAGE_URL = 'file:///c:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html';
const OUT_DIR = __dirname;
const SHOT_DIR = path.join(OUT_DIR, 'screenshots');

const SIZES = [
  { name: '1920x900', w: 1920, h: 900 },
  { name: '1680x900', w: 1680, h: 900 },
  { name: '1440x900', w: 1440, h: 900 },
  {name: '1280x720', w: 1280, h: 720 },
];
const POSITIONS = [
  { name: '0', frac: 0 },
  { name: '50', frac: 0.5 },
  { name: '100', frac: 1.0 },
];

if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const report = { page: PAGE_URL, runs: [] };

  for (const size of SIZES) {
    const page = await browser.newPage({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
    await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
    // 等行渲染 + IconPark 注入
    await page.waitForSelector('.data-table.tree-table tbody tr.tree-parent');
    await page.waitForTimeout(800);

    for (const pos of POSITIONS) {
      // 滚动主表 .table-wrap 到指定比例
      await page.evaluate((frac) => {
        const wrap = document.querySelector('.table-wrap');
        if (!wrap) return;
        const max = wrap.scrollWidth - wrap.clientWidth;
        wrap.scrollLeft = Math.round(max * frac);
      }, pos.frac);
      await page.waitForTimeout(250);

      const shot = path.join(SHOT_DIR, `${size.name}_scroll${pos.name}.png`);
      await page.screenshot({ path: shot, fullPage: false });

      // 采集指标 + 检测问题
      const data = await page.evaluate(() => {
        const wrap = document.querySelector('.table-wrap');
        const outer = document.querySelector('.table-wrap-outer');
        const table = document.querySelector('.data-table.tree-table');
        if (!wrap || !table) return { error: 'no table' };
        const cs = (el) => {
          const s = getComputedStyle(el);
          return { position: s.position, left: s.left, right: s.right, zIndex: s.zIndex, overflow: s.overflow, overflowX: s.overflowX, whiteSpace: s.whiteSpace, background: s.backgroundColor };
        };
        const rect = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width), y: Math.round(r.y) }; };
        const ths = Array.from(table.querySelectorAll('thead th'));
        const firstRow = table.querySelector('tbody tr.tree-parent');
        const tds = firstRow ? Array.from(firstRow.querySelectorAll('td')) : [];
        const thInfo = ths.map((th, i) => ({ idx: i, text: (th.textContent || '').trim().slice(0, 20), rect: rect(th), cs: cs(th), clipped: (getComputedStyle(th).whiteSpace === 'nowrap' && th.scrollWidth > th.clientWidth + 1) }));
        const tdInfo = tds.map((td, i) => ({ idx: i, text: (td.textContent || '').trim().slice(0, 20), rect: rect(td), cs: cs(td), clipped: (getComputedStyle(td).whiteSpace === 'nowrap' && td.scrollWidth > td.clientWidth + 1) }));
        // 表头/表体同列错位检测(非 sticky 列 x 应一致;sticky 列 th/td 都钉在同位置)
        const misalign = [];
        for (let i = 0; i < Math.min(thInfo.length, tdInfo.length); i++) {
          const dx = Math.abs(thInfo[i].rect.x - tdInfo[i].rect.x);
          if (dx > 1) misalign.push({ col: i, th_x: thInfo[i].rect.x, td_x: tdInfo[i].rect.x, dx });
        }
        // sticky 覆盖检测:中间列 rect 是否被首/末 sticky 列遮挡( sticky 在上层,看 x 区间重叠 )
        const stickyCover = [];
        const first = thInfo[0], second = thInfo[1], lastT = thInfo[thInfo.length - 1];
        for (let i = 2; i < thInfo.length - 1; i++) {
          const c = thInfo[i].rect;
          if (first && c.x < first.rect.right && c.x >= first.rect.x) stickyCover.push({ col: i, by: 'first', col_x: c.x, firstRight: first.rect.right });
          if (second && c.x < second.rect.right && c.x >= second.rect.x) stickyCover.push({ col: i, by: 'second', col_x: c.x, secondRight: second.rect.right });
          if (lastT && c.right > lastT.rect.x) stickyCover.push({ col: i, by: 'last', col_right: c.right, lastX: lastT.rect.x });
        }
        return {
          wrap: { clientWidth: wrap.clientWidth, scrollWidth: wrap.scrollWidth, scrollLeft: wrap.scrollLeft, maxScroll: wrap.scrollWidth - wrap.clientWidth },
          outerCs: cs(outer),
          stickyLeftWidth: outer.style.getPropertyValue('--sticky-left-width'),
          actionColWidth: outer.style.getPropertyValue('--action-col-width'),
          firstColWidth: outer.style.getPropertyValue('--first-col-width'),
          colCount: thInfo.length,
          thead: thInfo,
          firstRow: tdInfo,
          issues: { misalign, stickyCover, clippedThs: thInfo.filter(t => t.clipped).map(t => t.idx), clippedTds: tdInfo.filter(t => t.clipped).map(t => t.idx) },
        };
      });

      report.runs.push({ size: size.name, scroll: pos.name, screenshot: path.basename(shot), ...data });
      process.stdout.write(`  ${size.name} @ ${pos.name}%: scrollLeft=${data.wrap ? data.wrap.scrollLeft : '?'} issues=${data.issues ? JSON.stringify(data.issues) : '?'}\n`);
    }
    await page.close();
  }

  fs.writeFileSync(path.join(OUT_DIR, 'report.json'), JSON.stringify(report, null, 2));
  await browser.close();
  process.stdout.write(`\nDONE → ${path.join(OUT_DIR, 'report.json')} + screenshots/\n`);
})();

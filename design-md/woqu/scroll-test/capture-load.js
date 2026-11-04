// capture-load.js — 抓"刚加载"时 th-expand 与首列之间的白色空隙
const { chromium } = require('@playwright/test');
const path = require('path');
const PAGE_URL = 'file:///c:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html';
const SHOT = path.join(__dirname, 'screenshots');
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h] of [['1280', 1280, 720], ['1920', 1920, 900]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(PAGE_URL, { waitUntil: 'domcontentloaded' });
    // 立即截(不等 JS rAF)
    await p.screenshot({ path: `${SHOT}/load_${name}_t0.png`, fullPage: false });
    // 再取表头区域 + th-expand/首列几何
    const d = await p.evaluate(() => {
      const ths = [...document.querySelectorAll('.data-table thead th')];
      const exp = ths[0], first = ths[1];
      const cs = (el) => { const s = getComputedStyle(el); return { bg: s.backgroundColor, pos: s.position, left: s.left }; };
      return {
        expand: { rect: { x: Math.round(exp.getBoundingClientRect().x), right: Math.round(exp.getBoundingClientRect().right), w: Math.round(exp.getBoundingClientRect().width) }, cs: cs(exp) },
        first: { rect: { x: Math.round(first.getBoundingClientRect().x), w: Math.round(first.getBoundingClientRect().width) }, cs: cs(first), txt: first.textContent.trim().slice(0,8) },
        gap: Math.round(first.getBoundingClientRect().x - exp.getBoundingClientRect().right),
        firstColW: document.querySelector('.table-wrap-outer').style.getPropertyValue('--first-col-width') || '(unset)',
        dataCols: document.querySelector('.data-table').style.getPropertyValue('--data-cols') || '(unset, CSS default)',
      };
    });
    console.log(`${name} t0: expand right=${d.expand.rect.right} first.x=${d.first.rect.x} GAP=${d.gap} | firstColW=${d.firstColW} dataCols=${d.dataCols} | expand.bg=${d.expand.cs.bg} first.bg=${d.first.cs.bg}`);
    await p.waitForTimeout(800);
    const d2 = await p.evaluate(() => {
      const ths = [...document.querySelectorAll('.data-table thead th')];
      return { gap: Math.round(ths[1].getBoundingClientRect().x - ths[0].getBoundingClientRect().right), firstColW: document.querySelector('.table-wrap-outer').style.getPropertyValue('--first-col-width') };
    });
    console.log(`${name} t800: GAP=${d2.gap} firstColW=${d2.firstColW}`);
    await p.screenshot({ path: `${SHOT}/load_${name}_t800.png`, fullPage: false });
    await p.close();
  }
  await b.close();
})();

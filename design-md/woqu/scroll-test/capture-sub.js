// capture-sub.js — 子表(嵌套表格)视觉证据采集:展开首行,子表内部滚到 50%,
// 截图显示双侧阴影贴齐首/末列边缘;并记录阴影计算位置 vs 列宽。
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const PAGE_URL = 'file:///c:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html';
const SHOT_DIR = path.join(__dirname, 'screenshots');
const SIZES = [
  { name: '1920x900', w: 1920, h: 900 },
  { name: '1440x900', w: 1440, h: 900 },
  { name: '1280x720', w: 1280, h: 720 },
];
if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const size of SIZES) {
    const page = await browser.newPage({ viewport: { width: size.w, height: size.h } });
    await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
    await page.waitForSelector('.data-table tbody tr.tree-parent');
    await page.waitForTimeout(600);
    // 展开首行
    await page.locator('.data-table tbody tr.tree-parent .tree-caret').first().click();
    await page.waitForSelector('.tree-subtable');
    await page.waitForTimeout(500);
    // 子表内部滚到 50%(双侧阴影都应显示)
    await page.evaluate(() => {
      const s = document.querySelector('.tree-subtable');
      if (s) s.scrollLeft = Math.round((s.scrollWidth - s.clientWidth) / 2);
    });
    await page.waitForTimeout(300);
    const shot = path.join(SHOT_DIR, `sub_${size.name}_sub50.png`);
    await page.screenshot({ path: shot, fullPage: false });
    const m = await page.evaluate(() => {
      const sub = document.querySelector('.tree-subtable');
      const ths = [...sub.querySelectorAll('thead th')];
      return {
        firstW: Math.round(ths[0].getBoundingClientRect().width),
        lastW: Math.round(ths[ths.length-1].getBoundingClientRect().width),
        subFirstW: sub.style.getPropertyValue('--sub-first-w'),
        subLastW: sub.style.getPropertyValue('--sub-last-w'),
        beforeLeft: getComputedStyle(sub, '::before').left,
        afterRight: getComputedStyle(sub, '::after').right,
        hasLeft: sub.classList.contains('has-sub-left-shadow'),
        hasRight: sub.classList.contains('has-sub-right-shadow'),
      };
    });
    report.push({ size: size.name, screenshot: path.basename(shot), ...m });
    process.stdout.write(`  ${size.name}: firstW=${m.firstW}(var ${m.subFirstW}, ::before.left ${m.beforeLeft}) | lastW=${m.lastW}(var ${m.subLastW}, ::after.right ${m.afterRight}) | L=${m.hasLeft} R=${m.hasRight}\n`);
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname, 'report-sub.json'), JSON.stringify(report, null, 2));
  await browser.close();
  process.stdout.write(`\nDONE → screenshots/sub_*.png + report-sub.json\n`);
})();

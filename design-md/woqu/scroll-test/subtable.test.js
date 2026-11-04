// subtable.test.js — cluster-list.html 子表(嵌套表格)解耦 + sticky + 阴影 回归测试
// 重点:子表阴影挂在【非滚动外层 .tree-subtable-pin】,子表内部横滚时阴影不跟随移动、贴齐首/末列边缘。
const { test, expect } = require('@playwright/test');

const PAGE_URL = 'file:///c:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html';
const SIZES = [
  { name: '1440x900', w: 1440, h: 900 },
  { name: '1280x720', w: 1280, h: 720 },
];

async function expandFirstRow(page) {
  await page.locator('.data-table tbody tr.tree-parent .tree-caret').first().click();
  await page.waitForSelector('.tree-subtable');
  await page.waitForTimeout(500);
}

// 阴影 ::before/::after 与 --sub-first-w/--sub-last-w、has-sub-*-shadow 都挂在 pin 上
async function subMetrics(page) {
  return await page.evaluate(() => {
    const sub = document.querySelector('.tree-subtable');
    const pin = document.querySelector('.tree-subtable-pin');
    const wrap = document.querySelector('.table-wrap');
    if (!sub || !pin) return { error: 'no subtable' };
    const ths = Array.from(sub.querySelectorAll('thead th'));
    const first = ths[0], last = ths[ths.length - 1];
    const pinRect = pin.getBoundingClientRect();
    const cs = (el, pseudo) => getComputedStyle(el, pseudo);
    const before = cs(pin, '::before');   // 阴影挂在 pin
    const after = cs(pin, '::after');
    return {
      hasError: false,
      pinX: Math.round(pinRect.x),
      wrapX: Math.round(wrap.getBoundingClientRect().x),
      subClientW: sub.clientWidth,
      subMaxScroll: sub.scrollWidth - sub.clientWidth,
      firstSticky: cs(first).position, firstLeft: cs(first).left,
      lastSticky: cs(last).position, lastRight: cs(last).right,
      firstW: Math.round(first.getBoundingClientRect().width),
      lastW: Math.round(last.getBoundingClientRect().width),
      // sticky 列边缘视口坐标(应不随子表内部滚动而变)
      firstRightVp: Math.round(first.getBoundingClientRect().right),
      lastLeftVp: Math.round(last.getBoundingClientRect().left),
      // 阴影变量 + 伪元素位置(都在 pin)
      subFirstW: pin.style.getPropertyValue('--sub-first-w'),
      subLastW: pin.style.getPropertyValue('--sub-last-w'),
      beforeLeft: before.left,
      afterRight: after.right,
      hasLeftShadow: pin.classList.contains('has-sub-left-shadow'),
      hasRightShadow: pin.classList.contains('has-sub-right-shadow'),
    };
  });
}

for (const size of SIZES) {
  test.describe(`子表 @ ${size.name}`, () => {
    let page;
    test.beforeAll(async ({ browser }) => {
      page = await browser.newPage({ viewport: { width: size.w, height: size.h } });
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      await page.waitForSelector('.data-table tbody tr.tree-parent');
      await page.waitForTimeout(600);
      await expandFirstRow(page);
    });
    test.afterAll(async () => { if (page) await page.close(); });

    test('解耦:主表横滚时子表钉视口(不左右移)', async () => {
      const x0 = (await subMetrics(page)).pinX;
      for (const frac of [0.5, 1]) {
        await page.evaluate((f) => { const w = document.querySelector('.table-wrap'); w.scrollLeft = Math.round((w.scrollWidth - w.clientWidth) * f); }, frac);
        await page.waitForTimeout(200);
        const x = (await subMetrics(page)).pinX;
        const wrapX = (await subMetrics(page)).wrapX;
        expect(Math.abs(x - wrapX), `主表 scrollLeft=${frac} 时子表钉 wrap 左缘`).toBeLessThanOrEqual(1);
      }
      await page.evaluate(() => { document.querySelector('.table-wrap').scrollLeft = 0; });
      await page.waitForTimeout(200);
    });

    test('sticky:首列 left:0、操作列 right:0,且有自身横滚', async () => {
      const m = await subMetrics(page);
      expect(m.firstSticky).toBe('sticky'); expect(m.firstLeft).toBe('0px');
      expect(m.lastSticky).toBe('sticky'); expect(m.lastRight).toBe('0px');
      expect(m.subMaxScroll, '子表有横滚空间').toBeGreaterThan(1);
    });

    test('阴影位置:变量实测且贴齐首/末列边缘(挂在 pin)', async () => {
      const m = await subMetrics(page);
      expect(m.subFirstW, '--sub-first-w 已设').toBeTruthy();
      expect(m.subLastW, '--sub-last-w 已设').toBeTruthy();
      expect(Math.abs(parseInt(m.subFirstW) - m.firstW), '--sub-first-w==首列宽').toBeLessThanOrEqual(1);
      expect(Math.abs(parseInt(m.subLastW) - m.lastW), '--sub-last-w==末列宽').toBeLessThanOrEqual(1);
      expect(Math.abs(parseInt(m.beforeLeft) - parseInt(m.subFirstW)), '::before.left==首列宽').toBeLessThanOrEqual(1);
      expect(Math.abs(parseInt(m.afterRight) - parseInt(m.subLastW)), '::after.right==末列宽').toBeLessThanOrEqual(1);
    });

    test('阴影不随子表滚动条移动(关键:子表内部横滚后,首/末列边缘视口坐标不变)', async () => {
      const m0 = await subMetrics(page);
      const fr0 = m0.firstRightVp, ll0 = m0.lastLeftVp, pinX0 = m0.pinX;
      // 子表内部滚到 100%
      await page.evaluate(() => { const s = document.querySelector('.tree-subtable'); s.scrollLeft = s.scrollWidth - s.clientWidth; });
      await page.waitForTimeout(250);
      const m1 = await subMetrics(page);
      // 阴影挂在非滚动 pin:子表内部横滚时,首列右边缘/操作列左边缘(= 阴影位置)应保持不变
      expect(Math.abs(m1.firstRightVp - fr0), '子表滚到右:首列右边缘(左阴影位置)不变').toBeLessThanOrEqual(1);
      expect(Math.abs(m1.lastLeftVp - ll0), '子表滚到右:操作列左边缘(右阴影位置)不变').toBeLessThanOrEqual(1);
      expect(Math.abs(m1.pinX - pinX0), '子表滚动时 pin 不移').toBeLessThanOrEqual(1);
      // 滚到中间
      await page.evaluate(() => { const s = document.querySelector('.tree-subtable'); s.scrollLeft = Math.round((s.scrollWidth - s.clientWidth) / 2); });
      await page.waitForTimeout(250);
      const m2 = await subMetrics(page);
      expect(Math.abs(m2.firstRightVp - fr0), '中间:首列右边缘不变').toBeLessThanOrEqual(1);
    });

    test('阴影显隐:内部横滚时左/右阴影正确切换', async () => {
      // 复位子表滚动(上一条用例可能已滚动到中间/右)
      await page.evaluate(() => { const s = document.querySelector('.tree-subtable'); if (s) s.scrollLeft = 0; });
      await page.waitForTimeout(200);
      const m0 = await subMetrics(page);
      expect(m0.hasRightShadow, '初始:右阴影显示').toBe(true);
      expect(m0.hasLeftShadow, '初始:左阴影隐藏').toBe(false);
      await page.evaluate(() => { const s = document.querySelector('.tree-subtable'); s.scrollLeft = s.scrollWidth - s.clientWidth; });
      await page.waitForTimeout(200);
      const m1 = await subMetrics(page);
      expect(m1.hasLeftShadow, '滚到右:左阴影显示').toBe(true);
      expect(m1.hasRightShadow, '滚到右:右阴影隐藏').toBe(false);
      await page.evaluate(() => { document.querySelector('.tree-subtable').scrollLeft = 0; });
      await page.waitForTimeout(200);
    });
  });
}

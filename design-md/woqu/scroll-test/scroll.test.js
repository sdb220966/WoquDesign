// scroll.test.js — cluster-list.html 主表横向滚动回归测试
// 锁定当前正确行为:4 窗口尺寸 × 3 滚动位置,断言 sticky 列位置、表头/表体对齐、无裁剪、阴影显隐。
const { test, expect } = require('@playwright/test');

const PAGE_URL = 'file:///c:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html';
const SIZES = [
  { name: '1920x900', w: 1920, h: 900 },
  { name: '1680x900', w: 1680, h: 900 },
  { name: '1440x900', w: 1440, h: 900 },
  { name: '1280x720', w: 1280, h: 720 },
];
const POSITIONS = [
  { name: '0%', frac: 0 },
  { name: '50%', frac: 0.5 },
  { name: '100%', frac: 1.0 },
];

for (const size of SIZES) {
  test.describe(`主表横向滚动 @ ${size.name}`, () => {
    let page;
    test.beforeAll(async ({ browser }) => {
      page = await browser.newPage({ viewport: { width: size.w, height: size.h } });
      await page.goto(PAGE_URL, { waitUntil: 'networkidle' });
      await page.waitForSelector('.data-table.tree-table tbody tr.tree-parent');
      await page.waitForTimeout(800); // 等 IconPark 注入
    });
    test.afterAll(async () => { if (page) await page.close(); });

    for (const pos of POSITIONS) {
      test(`滚动 ${pos.name}: sticky 列位置正确、表头/表体对齐、无裁剪`, async () => {
        const d = await page.evaluate((frac) => {
          const wrap = document.querySelector('.table-wrap');
          const max = wrap.scrollWidth - wrap.clientWidth;
          wrap.scrollLeft = Math.round(max * frac);
          return { set: wrap.scrollLeft, max };
        }, pos.frac);
        await page.waitForTimeout(200);

        const m = await page.evaluate(() => {
          const wrap = document.querySelector('.table-wrap');
          const outer = document.querySelector('.table-wrap-outer');
          const table = document.querySelector('.data-table.tree-table');
          const ths = Array.from(table.querySelectorAll('thead th'));
          const firstRow = table.querySelector('tbody tr.tree-parent');
          const tds = Array.from(firstRow.querySelectorAll('td'));
          const cs = (el) => { const s = getComputedStyle(el); return { position: s.position, left: s.left, right: s.right, zIndex: s.zIndex, whiteSpace: s.whiteSpace }; };
          return {
            scrollLeft: wrap.scrollLeft,
            maxScroll: wrap.maxScroll || (wrap.scrollWidth - wrap.clientWidth),
            firstColW: outer.style.getPropertyValue('--first-col-width'),
            first: { cs: cs(ths[0]), rect_x: Math.round(ths[0].getBoundingClientRect().x), rect_w: Math.round(ths[0].getBoundingClientRect().width) },
            second: { cs: cs(ths[1]), rect_x: Math.round(ths[1].getBoundingClientRect().x) },
            last: { cs: cs(ths[ths.length - 1]) },
            align: ths.map((th, i) => Math.abs(Math.round(th.getBoundingClientRect().x) - Math.round(tds[i].getBoundingClientRect().x))),
            clipped: ths.concat(tds).filter(el => getComputedStyle(el).whiteSpace === 'nowrap' && el.scrollWidth > el.clientWidth + 1).length,
            hasRightShadow: outer.classList.contains('has-right-shadow'),
            hasLeftShadow: outer.classList.contains('has-left-shadow'),
            wrapRight: Math.round(wrap.getBoundingClientRect().right),
            lastRectRight: Math.round(ths[ths.length-1].getBoundingClientRect().right),
          };
        });

        // 1) scrollLeft 已设置到位(maxScroll=0 时三档都是 0)
        const expected = Math.round(d.max * pos.frac);
        expect(m.scrollLeft, 'scrollLeft').toBe(expected);

        // 2) 首列(expand)sticky left:0
        expect(m.first.cs.position, '首列 sticky').toBe('sticky');
        expect(m.first.cs.left, '首列 left:0').toBe('0px');

        // 3) 第 2 列(OB集群)sticky left = 首列宽
        expect(m.second.cs.position, 'OB集群 sticky').toBe('sticky');
        expect(m.second.cs.left, 'OB集群 left=首列宽').toBe(m.firstColW);

        // 4) 操作列 sticky right:0,且右边缘贴合 .table-wrap 右边缘
        expect(m.last.cs.position, '操作列 sticky').toBe('sticky');
        expect(m.last.cs.right, '操作列 right:0').toBe('0px');
        expect(m.lastRectRight, '操作列右边缘贴合 wrap 右边缘').toBe(m.wrapRight);

        // 5) 表头/表体同列 x 对齐(无错位)
        const misaligned = m.align.filter(dx => dx > 1).length;
        expect(misaligned, '表头/表体错位列数').toBe(0);

        // 6) 无字段被裁(white-space:nowrap 的单元 scrollWidth ≤ clientWidth)
        expect(m.clipped, '被裁单元数').toBe(0);

        // 7) 阴影显隐:有横滚时,左阴影=已右滚(scrollLeft>1)、右阴影=未到右(scrollLeft<max-1)
        if (d.max > 1) {
          expect(m.hasLeftShadow, '左阴影(scrollLeft>1)').toBe(m.scrollLeft > 1);
          expect(m.hasRightShadow, '右阴影(scrollLeft<max-1)').toBe(m.scrollLeft < d.max - 1);
        }
      });
    }
  });
}

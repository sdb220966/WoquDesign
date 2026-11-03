const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }
  await page.goto('http://10.10.210.169:18080/host?tab=host', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(6000);

  // 1) collapsed 图标样式
  const collapsed = await page.evaluate(() => {
    const el = document.querySelector('.ant-table-row-expand-icon.ant-table-row-expand-icon-collapsed');
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      w: +r.width.toFixed(1), h: +r.height.toFixed(1),
      border: cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor,
      bg: cs.backgroundColor, radius: cs.borderRadius,
      before: (() => { const b = getComputedStyle(el, '::before'); return { content: b.content, w: b.width, h: b.height, bg: b.backgroundColor, pos: b.position, top: b.top, left: b.left, transform: b.transform.slice(0, 40) }; })(),
      after: (() => { const b = getComputedStyle(el, '::after'); return { content: b.content, w: b.width, h: b.height, bg: b.backgroundColor, pos: b.position, top: b.top, left: b.left, transform: b.transform.slice(0, 40) }; })(),
      transition: cs.transition.slice(0, 80),
      margin: cs.margin
    };
  });
  console.log('COLLAPSED:', JSON.stringify(collapsed, null, 1));

  // 2) 点击展开 → expanded 样式 + 行内容动画观察
  await page.locator('.ant-table-row-expand-icon-collapsed').first().click();
  await page.waitForTimeout(120);
  const midAnim = await page.evaluate(() => {
    const el = document.querySelector('.ant-table-row-expand-icon-expanded');
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { transition: cs.transition.slice(0, 80), transform: cs.transform.slice(0, 60) };
  });
  await page.waitForTimeout(500);
  const expanded = await page.evaluate(() => {
    const el = document.querySelector('.ant-table-row-expand-icon-expanded');
    if (!el) return null;
    const cs = getComputedStyle(el);
    const before = getComputedStyle(el, '::before');
    const after = getComputedStyle(el, '::after');
    return {
      before: { content: before.content, transform: before.transform.slice(0, 60), opacity: before.opacity },
      after: { content: after.content, transform: after.transform.slice(0, 60), opacity: after.opacity },
      transition: cs.transition.slice(0, 80)
    };
  });
  console.log('EXPANDED:', JSON.stringify(expanded, null, 1));
  console.log('MID_ANIM:', JSON.stringify(midAnim));

  // 3) 展开行(子内容)出现方式:是否有动画类
  const rowAnim = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('tr')].filter(tr => /expand-row|expanded-row|ant-table-expanded-row/.test(tr.className));
    return rows.slice(0, 2).map(r => {
      const cs = getComputedStyle(r);
      return { cls: r.className.toString().slice(0, 80), display: cs.display, anim: cs.animationName, trans: cs.transition.slice(0, 50) };
    });
  });
  console.log('EXPAND_ROW:', JSON.stringify(rowAnim, null, 1));

  // 4) 收起 → 图标回转
  await page.locator('.ant-table-row-expand-icon-expanded').first().click();
  await page.waitForTimeout(400);
  const back = await page.evaluate(() => {
    const el = document.querySelector('.ant-table-row-expand-icon-collapsed');
    return el ? 'back-to-collapsed' : 'still-expanded';
  });
  console.log('AFTER_COLLAPSE:', back);
  await page.screenshot({ path: 'ref-expand-icon.png' });
  await browser.close();
})();

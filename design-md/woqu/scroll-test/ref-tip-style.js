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
  await page.goto('http://10.10.210.169:18080/cluster?tab=list', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(6000);
  const box = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2);
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await page.mouse.move(box.x, box.y);
  await page.waitForTimeout(600);
  const tip = await page.evaluate(() => {
    const tip = document.querySelector('.ant-tooltip');
    if (!tip) return null;
    const inner = tip.querySelector('.ant-tooltip-inner');
    const arrow = tip.querySelector('.ant-tooltip-arrow');
    const cs = getComputedStyle(inner);
    const num = v => { const p = parseFloat(v); return isNaN(p) ? v : +p.toFixed(1); };
    return {
      text: (tip.textContent || '').trim(),
      inner: {
        bg: cs.backgroundColor, color: cs.color, fontSize: cs.fontSize, lineHeight: cs.lineHeight,
        padding: cs.padding, radius: cs.borderRadius, textAlign: cs.textAlign,
        boxShadow: cs.boxShadow.slice(0, 80),
        w: num(cs.width), h: num(cs.height),
        font: cs.fontFamily.slice(0, 50)
      },
      arrow: arrow ? { w: num(getComputedStyle(arrow).width), h: num(getComputedStyle(arrow).height), bg: getComputedStyle(arrow).backgroundColor, transform: getComputedStyle(arrow).transform.slice(0, 50), pos: getComputedStyle(arrow).position, top: getComputedStyle(arrow).top, left: getComputedStyle(arrow).left } : null,
      tipPos: getComputedStyle(tip).position,
      tipTop: num(getComputedStyle(tip).top), tipLeft: num(getComputedStyle(tip).left)
    };
  });
  console.log('TIP_STYLE:', JSON.stringify(tip, null, 1));
  await page.screenshot({ path: 'ref-tooltip-style.png', clip: { x: box.x - 150, y: box.y - 130, width: 400, height: 220 } });
  await browser.close();
})();

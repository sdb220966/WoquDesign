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
  await page.goto('http://10.10.210.169:18080/cluster?tab=list', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(6000);

  const find = () => page.evaluate(() => [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2 && getComputedStyle(e.querySelector('.anticon') || e).color === 'rgb(92, 107, 138)'));

  // 1) 结构 + 父链 + computed
  const dump = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2);
    if (!el) return null;
    const chain = [];
    let e = el;
    for (let i = 0; i < 5 && e; i++) {
      const cs = getComputedStyle(e);
      const r = e.getBoundingClientRect();
      chain.push({ tag: e.tagName, cls: (e.className || '').toString().slice(0, 70), display: cs.display, cursor: cs.cursor, bg: cs.backgroundColor, radius: cs.borderRadius, padding: cs.padding, rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, transition: cs.transition.slice(0, 70) });
      e = e.parentElement;
    }
    const icon = el.querySelector('.anticon');
    const ics = getComputedStyle(icon);
    const descId = el.getAttribute('aria-describedby');
    const desc = descId ? document.getElementById(descId) : null;
    return { chain, icon: { fontSize: ics.fontSize, color: ics.color, transition: ics.transition.slice(0, 70) }, svg: el.querySelector('svg') ? el.querySelector('svg').outerHTML.slice(0, 200) : null, descText: desc ? (desc.textContent || '').trim() : null, descCls: desc ? desc.className.toString().slice(0, 80) : null };
  });
  console.log('STRUCT:', JSON.stringify(dump, null, 1));

  // 2) hover:样式变化 + tooltip 出现
  const box = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2);
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await page.mouse.move(box.x, box.y);
  await page.waitForTimeout(500);
  const hover = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2);
    const cs = getComputedStyle(el);
    const icon = getComputedStyle(el.querySelector('.anticon'));
    const tip = document.querySelector('.ant-tooltip');
    return { elColor: cs.color, elBg: cs.backgroundColor, elCursor: cs.cursor, iconColor: icon.color, iconTransform: icon.transform.slice(0, 40), tooltip: tip ? { cls: tip.className.toString().slice(0, 90), text: (tip.textContent || '').trim(), visible: !tip.className.includes('hidden') } : null };
  });
  console.log('HOVER:', JSON.stringify(hover, null, 1));
  await page.screenshot({ path: 'ref-refresh-hover.png', clip: { x: box.x - 120, y: box.y - 80, width: 420, height: 160 } });

  // 3) 点击 → 旋转/加载动画(分时刻采样 icon transform + spin 类)
  await page.mouse.click(box.x, box.y);
  const samples = [];
  for (const t of [60, 150, 300, 600]) {
    await page.waitForTimeout(t === 60 ? 60 : t - samples.reduce((a, s) => Math.max(a, s.t), 0));
    const s = await page.evaluate(ts => {
      const el = [...document.querySelectorAll('span')].find(e => (e.className || '').toString().includes('affix___') && (e.getAttribute('aria-describedby') || '').length > 2);
      const icon = el.querySelector('.anticon');
      const ics = getComputedStyle(icon);
      const anims = icon.getAnimations().map(a => ({ name: a.animationName || '?', cur: a.currentTime }));
      return { t: ts, transform: ics.transform.slice(0, 50), spinCls: (icon.className || '').toString().includes('spin'), anims };
    }, t);
    samples.push(Object.assign({ t: s.t }, s));
  }
  console.log('CLICK_SAMPLES:', JSON.stringify(samples, null, 1));
  await page.screenshot({ path: 'ref-refresh-click.png', clip: { x: box.x - 120, y: box.y - 80, width: 420, height: 160 } });
  await browser.close();
})();

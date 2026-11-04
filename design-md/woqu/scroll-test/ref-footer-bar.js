/* 临时脚本:实测 OCP 参考页 /cluster/new 的 ant-pro-footer-bar(底部操作栏)样式 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 900 } });

  await page.goto('http://10.10.210.169:18080/login', { timeout: 60000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }

  await page.goto('http://10.10.210.169:18080/cluster/new', { timeout: 60000, waitUntil: 'domcontentloaded' }).catch(() => {});
  try {
    await page.waitForSelector('.ant-pro-footer-bar', { timeout: 30000 });
  } catch (e) {
    console.log(JSON.stringify({ error: 'no .ant-pro-footer-bar found', url: page.url(), title: await page.title() }));
    await page.screenshot({ path: 'ref-footer-debug.png' });
    await browser.close();
    return;
  }
  await page.waitForTimeout(3000);

  const data = await page.evaluate(() => {
    const bar = document.querySelector('.ant-pro-footer-bar');
    const cs = getComputedStyle(bar);
    const r = bar.getBoundingClientRect();
    const out = {
      self: {
        cls: bar.className,
        rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
        position: cs.position, inset: cs.left + ' / ' + cs.right + ' / ' + cs.top + ' / ' + cs.bottom,
        padding: cs.padding, margin: cs.margin,
        background: cs.backgroundColor, backgroundImage: cs.backgroundImage.slice(0, 60),
        backdropFilter: cs.backdropFilter, boxShadow: cs.boxShadow.slice(0, 80),
        borderTop: cs.borderTopWidth + ' ' + cs.borderTopColor,
        display: cs.display, justifyContent: cs.justifyContent, alignItems: cs.alignItems,
        flexWrap: cs.flexWrap, zIndex: cs.zIndex, boxSizing: cs.boxSizing
      },
      parent: (() => { const p = bar.parentElement; const pcs = getComputedStyle(p); const pr = p.getBoundingClientRect(); return { cls: String(p.className).slice(0, 60), rect: { w: Math.round(pr.width), h: Math.round(pr.height) }, position: pcs.position }; })(),
      children: Array.from(bar.children).map(c => {
        const ccs = getComputedStyle(c); const cr = c.getBoundingClientRect();
        return { tag: c.tagName.toLowerCase(), cls: String(c.className).slice(0, 50), rect: { x: Math.round(cr.x), y: Math.round(cr.y), w: Math.round(cr.width), h: Math.round(cr.height) }, margin: ccs.margin, display: ccs.display };
      })
    };
    // 内容主体容器的 padding(对照 footer 与内容的左右对齐)
    const main = document.querySelector('.ant-pro-page-container, main, .ant-layout-content');
    if (main) { const mcs = getComputedStyle(main); const mr = main.getBoundingClientRect(); out.main = { cls: String(main.className).slice(0, 60), rect: { x: Math.round(mr.x), w: Math.round(mr.width) }, padding: mcs.padding }; }
    return out;
  });

  console.log(JSON.stringify(data, null, 2));
  await page.screenshot({ path: 'ref-footer-bar.png', clip: { x: 0, y: 700, width: 1680, height: 200 } });
  await browser.close();
})();

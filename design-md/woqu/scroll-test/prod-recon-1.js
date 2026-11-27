/* 夜间盘点管线 - 侦察:登录后抓侧边栏菜单树 + 「概览」「OB集群」首屏(只读)
   凭据走环境变量 PROD_PASS,不落盘 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1680, height: 1077 } });
  const page = await ctx.newPage();

  await page.goto('http://10.10.210.67:21080/#/login', { timeout: 15000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  await page.fill('#username', 'admin');
  await page.fill('#password', process.env.PROD_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await page.screenshot({ path: 'prod-probe-fail.png' }); await browser.close(); return; }
  console.log('LOGIN_OK', page.url());

  // ---- 侧边栏菜单树 ----
  const menu = await page.evaluate(() => {
    const walk = (el, depth, out) => {
      if (depth > 4) return;
      for (const c of el.children) {
        const cls = (c.className || '').toString();
        const txt = [...c.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('').trim();
        const isMenuItem = /menu|nav|sider|sidebar|item/i.test(cls) && c.children.length <= 4;
        if (txt && (isMenuItem || c.tagName === 'A')) {
          const r = c.getBoundingClientRect();
          if (r.width > 0 && r.x < 260 && txt.length <= 20) out.push({ d: depth, t: txt, cls: cls.slice(0, 50), x: Math.round(r.x), y: Math.round(r.y) });
        }
        walk(c, depth + 1, out);
      }
    };
    const out = [];
    walk(document.body, 0, out);
    return out;
  });
  console.log('MENU:', JSON.stringify(menu, null, 0).slice(0, 3000));

  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'prod-ov-0-landing.png' });
  console.log('LANDING_URL:', page.url());

  await browser.close();
})();

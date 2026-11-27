/* 夜间盘点管线 - 侦察2:「概览」+「OB集群」DOM 信息架构提取(只读,不点击写操作)
   凭据走环境变量 PROD_PASS,不落盘 */
const { chromium } = require('playwright');

// 通用信息架构提取:标题/tab/筛选/表格列/按钮/卡片
const EXTRACT = () => {
  const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim();
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const out = { title: '', tabs: [], filters: [], buttons: [], tables: [], cards: [], selects: [], url: location.hash };
  const h1 = document.querySelector('h1, [class*="page-title"], [class*="pageTitle"]');
  if (h1) out.title = txt(h1).slice(0, 30);
  document.querySelectorAll('[class*="tab" i]').forEach(el => {
    const t = txt(el);
    if (t && t.length <= 12 && vis(el) && el.children.length <= 3 && !/tabpane|tabpanel|content/i.test(el.className)) {
      const r = el.getBoundingClientRect();
      out.tabs.push({ t, y: Math.round(r.y), cls: el.className.toString().slice(0, 40) });
    }
  });
  document.querySelectorAll('input').forEach(el => {
    if (!vis(el)) return;
    out.filters.push({ ph: el.placeholder || '', type: el.type, cls: el.className.toString().slice(0, 40) });
  });
  document.querySelectorAll('button').forEach(el => {
    if (!vis(el)) return;
    const t = txt(el);
    if (t) out.buttons.push({ t: t.slice(0, 16), cls: el.className.toString().slice(0, 50) });
  });
  document.querySelectorAll('select').forEach(el => {
    if (!vis(el)) return;
    out.selects.push({ opts: [...el.options].slice(0, 6).map(o => o.text) });
  });
  document.querySelectorAll('[class*="custom-select"], [class*="select-trigger"], .qcp-select').forEach(el => {
    if (!vis(el)) return;
    out.selects.push({ t: txt(el).slice(0, 30), cls: el.className.toString().slice(0, 50) });
  });
  document.querySelectorAll('table').forEach(tb => {
    const heads = [...tb.querySelectorAll('thead th')].map(th => txt(th)).filter(Boolean);
    const rows = tb.querySelectorAll('tbody tr').length;
    if (heads.length || rows) out.tables.push({ heads, rows, cls: tb.className.toString().slice(0, 40) });
  });
  document.querySelectorAll('[class*="card"]:not([class*="card-body"]):not([class*="card-foot"])').forEach(el => {
    if (!vis(el)) return;
    const t = txt(el);
    if (t && t.length < 60) out.cards.push(t.slice(0, 50));
  });
  out.tabs = out.tabs.slice(0, 12);
  out.buttons = out.buttons.slice(0, 40);
  out.filters = out.filters.slice(0, 20);
  out.cards = [...new Set(out.cards)].slice(0, 30);
  return out;
};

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
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }
  console.log('LOGIN_OK');

  // ---- 概览页 ----
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'prod-ov-full.png', fullPage: true });
  console.log('=== OVERVIEW ===');
  console.log(JSON.stringify(await page.evaluate(EXTRACT), null, 1));

  // ---- OB 集群 ----
  const m = page.locator('text=/^\\s*OB 集群/').first();
  await m.click({ timeout: 5000 }).catch(async e => {
    console.log('MENU_CLICK_FALLBACK', e.message.slice(0, 80));
    await page.evaluate(() => {
      const el = [...document.querySelectorAll('li, span, a, div')].find(x => (x.textContent || '').trim() === 'OB 集群' && x.children.length === 0);
      if (el) el.click();
    });
  });
  await page.waitForTimeout(3500);
  await page.screenshot({ path: 'prod-cluster-0.png' });
  console.log('=== CLUSTER ===', page.url());
  console.log(JSON.stringify(await page.evaluate(EXTRACT), null, 1));

  await browser.close();
})();

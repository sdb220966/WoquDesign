/* 夜间盘点管线 - 侦察3:OB集群模块深挖(只读)
   集群列表行结构/行操作/分页 + 集群参数模板 tab。不点击任何写操作按钮 */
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
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }

  await page.goto('http://10.10.210.67:21080/#/hub/cluster-db/instance/list', { timeout: 15000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(3500);

  // ---- 集群列表:行结构与行操作 ----
  const rows = await page.evaluate(() => {
    const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim();
    const out = { rowSample: [], expandBtns: 0, pagination: '', rowActions: [] };
    const trs = [...document.querySelectorAll('table tbody tr')];
    out.rowSample = trs.slice(0, 4).map(tr => ({
      cls: tr.className.toString().slice(0, 60),
      cells: [...tr.querySelectorAll('td')].slice(0, 12).map(td => txt(td).slice(0, 40))
    }));
    out.expandBtns = document.querySelectorAll('[class*="expand"], [aria-expanded], [class*="row-expand"]').length;
    const pg = document.querySelector('[class*="pagination"]');
    out.pagination = pg ? txt(pg).slice(0, 120) : '(none)';
    return out;
  });
  console.log('CLUSTER_ROWS:', JSON.stringify(rows, null, 1));

  // 第一行操作列内容(hover 触发,不点击)
  const firstRow = page.locator('table tbody tr').first();
  await firstRow.hover().catch(() => {});
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'prod-cluster-row-hover.png' });
  const acts = await page.evaluate(() => {
    const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim();
    return [...document.querySelectorAll('table tbody tr:first-child a, table tbody tr:first-child button, table tbody tr:first-child [class*="action"]')].map(el => txt(el).slice(0, 12)).filter(Boolean);
  });
  console.log('ROW_ACTIONS:', JSON.stringify(acts));

  // ---- 切「集群参数模板」tab ----
  await page.locator('.qcp-tabs-tab', { hasText: '集群参数模板' }).first().click({ timeout: 5000 }).catch(e => console.log('TAB_FAIL', e.message.slice(0, 80)));
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'prod-param-0.png' });
  const param = await page.evaluate(() => {
    const txt = el => (el.textContent || '').replace(/\s+/g, ' ').trim();
    const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const out = { url: location.hash, buttons: [], filters: [], tables: [] };
    document.querySelectorAll('button').forEach(el => { if (vis(el)) { const t = txt(el); if (t) out.buttons.push(t.slice(0, 16)); } });
    document.querySelectorAll('input').forEach(el => { if (vis(el)) out.filters.push({ ph: el.placeholder, type: el.type }); });
    document.querySelectorAll('table').forEach(tb => {
      const heads = [...tb.querySelectorAll('thead th')].map(th => txt(th)).filter(Boolean);
      const r0 = tb.querySelector('tbody tr');
      out.tables.push({ heads, rowCount: tb.querySelectorAll('tbody tr').length, row0: r0 ? [...r0.querySelectorAll('td')].slice(0, 12).map(td => txt(td).slice(0, 30)) : [] });
    });
    out.buttons = [...new Set(out.buttons)].slice(0, 30);
    return out;
  });
  console.log('PARAM_TAB:', JSON.stringify(param, null, 1));

  await browser.close();
})();

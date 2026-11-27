/* 夜间盘点管线 - 探测脚本:登录页结构(只读)
   目标:http://10.10.210.67:21080 (admin) — 凭据走环境变量,不落盘 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1680, height: 1077 } });
  const page = await ctx.newPage();
  try {
    await page.goto('http://10.10.210.67:21080/#/hub/ob-overview', { timeout: 15000, waitUntil: 'domcontentloaded' });
  } catch (e) {
    console.log('NAV_FAIL:', e.message.slice(0, 200));
    await browser.close();
    return;
  }
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'prod-probe-0.png' });
  console.log('URL:', page.url());
  console.log('TITLE:', await page.title());

  // 登录页表单结构探测
  const form = await page.evaluate(() => {
    const pick = el => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0) return null;
      return { tag: el.tagName, type: el.type || '', ph: el.placeholder || '', id: el.id || '', cls: (el.className || '').toString().slice(0, 80) };
    };
    const inputs = [...document.querySelectorAll('input')].map(pick).filter(Boolean);
    const btns = [...document.querySelectorAll('button, [role="button"], .ant-btn')].map(el => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0) return null;
      return { tag: el.tagName, text: (el.textContent || '').trim().slice(0, 24), type: el.type || '', cls: (el.className || '').toString().slice(0, 80) };
    }).filter(Boolean);
    return { inputs, btns, bodyCls: document.body.className.slice(0, 120) };
  });
  console.log('FORM:', JSON.stringify(form, null, 1));
  await browser.close();
})();

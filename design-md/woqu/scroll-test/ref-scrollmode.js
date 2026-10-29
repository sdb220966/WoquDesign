const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 800, height: 461 } });
  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }
  await page.goto('http://10.10.210.169:18080/tenant?tab=parameterTemplate', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(4500);
  await page.evaluate(() => document.querySelectorAll('[class*="newFeatures"]').forEach(e => e.remove()));
  await page.getByText('新建参数模板', { exact: true }).first().click({ force: true, timeout: 5000 });
  await page.waitForTimeout(900);

  const info = await page.evaluate(() => {
    const drawer = document.querySelector('.ant-drawer');
    const scrollables = [];
    drawer.querySelectorAll('*').forEach(el => {
      if (el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 30) {
        const cs = getComputedStyle(el);
        scrollables.push({
          cls: (el.className || '').toString().slice(0, 70),
          clientH: el.clientHeight, scrollH: el.scrollHeight,
          overflowY: cs.overflowY, position: cs.position
        });
      }
    });
    const wrapper = document.querySelector('.ant-drawer-content-wrapper');
    // 滚轮打在真实滚动容器上再测
    return { scrollables, wrapperRect: { top: Math.round(wrapper.getBoundingClientRect().top), h: Math.round(wrapper.getBoundingClientRect().height) }, wrapperPos: getComputedStyle(wrapper).position, wrapperParent: wrapper.parentElement.className.toString().slice(0, 60) };
  });
  console.log(JSON.stringify(info, null, 1));

  // 对真实滚动容器滚轮测试
  const res = await page.evaluate(async () => {
    const drawer = document.querySelector('.ant-drawer');
    let target = null;
    drawer.querySelectorAll('*').forEach(el => { if (!target && el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 30) target = el; });
    if (!target) return { found: false };
    const before = target.scrollTop;
    target.scrollTop = 99999;
    await new Promise(r => setTimeout(r, 100));
    return { found: true, cls: target.className.toString().slice(0, 60), scrolledTo: target.scrollTop, moved: target.scrollTop !== before };
  });
  console.log('SCROLL_TEST:', JSON.stringify(res));
  await page.screenshot({ path: 'ref-scrollmode-461.png' });
  await browser.close();
})();

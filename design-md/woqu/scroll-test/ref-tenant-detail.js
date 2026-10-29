/* 补充探测:动画 CSS 参数 / 表格列宽策略 / 表单列策略 / 滚动临界 / footer 结构 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1680, height: 1077 } });
  const page = await ctx.newPage();

  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }

  await page.goto('http://10.10.210.169:18080/tenant?tab=parameterTemplate', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(4500);

  // 打开抽屉
  await page.getByText('新建参数模板', { exact: true }).first().click();
  await page.waitForTimeout(800);

  // 1) 动画参数:content-wrapper 的 transition/transform
  const anim = await page.evaluate(() => {
    const w = document.querySelector('.ant-drawer-content-wrapper');
    const cs = getComputedStyle(w);
    const r = w.getBoundingClientRect();
    const footer = document.querySelector('.ant-drawer-footer');
    return {
      cls: w.className.toString(),
      rect: { x: Math.round(r.x), w: Math.round(r.width) },
      transform: cs.transform,
      transition: cs.transition,
      transitionDuration: cs.transitionDuration,
      transitionTiming: cs.transitionTimingFunction,
      footer: footer ? { display: getComputedStyle(footer).display, h: footer.getBoundingClientRect().height, text: (footer.textContent || '').trim().slice(0, 40) } : null,
      headerH: Math.round(document.querySelector('.ant-drawer-header')?.getBoundingClientRect().height || 0),
      bodyPadding: getComputedStyle(document.querySelector('.ant-drawer-body')).padding
    };
  });
  console.log('ANIM:', JSON.stringify(anim, null, 1));

  // 2) 表格列宽策略:@1680
  const cols = async () => page.evaluate(() => {
    const ths = Array.from(document.querySelectorAll('.ant-drawer-body thead th'));
    return ths.map(th => {
      const cs = getComputedStyle(th);
      return { text: (th.textContent || '').trim().slice(0, 8), w: Math.round(th.getBoundingClientRect().width), styleW: th.style.width || null };
    });
  });
  console.log('COLS_1680:', JSON.stringify(await cols()));

  // 3) 表单列策略:第一行 Form item 的宽度序列
  const formItems = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.ant-drawer-body .ant-form-item')).slice(0, 6).map(fi => {
      const r = fi.getBoundingClientRect();
      const label = fi.querySelector('.ant-form-item-label label');
      const ctrl = fi.querySelector('.ant-form-item-control');
      return {
        label: label ? (label.textContent || '').trim() : '',
        itemW: Math.round(r.width),
        ctrlW: ctrl ? Math.round(ctrl.getBoundingClientRect().width) : 0,
        rowCls: fi.parentElement.className.toString().slice(0, 60),
        colCls: (fi.closest('[class*="col"]') || {}).className?.toString().slice(0, 60) || ''
      };
    });
  });
  console.log('FORM_ITEMS:', JSON.stringify(formItems, null, 1));

  // 4) 滚动临界:逐步缩窄
  for (const w of [1280, 1024, 900, 800, 700, 600]) {
    await page.setViewportSize({ width: w, height: 700 });
    await page.waitForTimeout(400);
    const st = await page.evaluate(() => {
      const body = document.querySelector('.ant-drawer-body');
      const table = document.querySelector('.ant-drawer-body table');
      const wrapper = document.querySelector('.ant-drawer-content-wrapper');
      const input = document.querySelector('.ant-drawer-body input.ant-input, .ant-drawer-body .ant-input');
      return {
        wrapperW: Math.round(wrapper.getBoundingClientRect().width),
        bodyScrollX: body.scrollWidth > body.clientWidth + 1,
        tableW: Math.round(table.getBoundingClientRect().width),
        inputW: input ? Math.round(input.getBoundingClientRect().width) : null
      };
    });
    console.log(`W${w}:`, JSON.stringify(st));
    await page.screenshot({ path: `ref-w${w}.png` });
  }

  await browser.close();
})();

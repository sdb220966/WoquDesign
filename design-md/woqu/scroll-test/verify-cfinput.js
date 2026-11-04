/* cf-input 样式修复验证 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file:///' + path.resolve('..').split(path.sep).join('/') + '/prototypes/odm/ob-cluster/cluster-list/create-cluster.html');
  await page.waitForTimeout(800);

  // 第一个 .cf-input 在第 2 步 pane(隐藏但已挂载,getComputedStyle 可用)
  const s0 = await page.locator('.cf-input').first().evaluate(el => {
    const c = getComputedStyle(el);
    return { h: c.height, border: c.borderTopWidth, radius: c.borderRadius, fs: c.fontSize, bg: c.backgroundColor };
  });
  console.log('plain input :', JSON.stringify(s0));

  await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  const s1 = await page.locator('.js-pwd-input').evaluate(el => {
    const c = getComputedStyle(el);
    return { h: c.height, border: c.borderTopWidth, radius: c.borderRadius, fs: c.fontSize, padR: c.paddingRight };
  });
  console.log('pwd input   :', JSON.stringify(s1));

  const sel = await page.locator('.step-pane[data-step="1"] .cf-custom-select .select-trigger').first().evaluate(el => {
    const c = getComputedStyle(el);
    return { h: c.height, border: c.borderTopWidth };
  });
  console.log('select trig :', JSON.stringify(sel));

  const pass = s0.h === '32px' && s0.fs === '14px' && s0.border === '1px'
    && s1.h === '32px' && s1.border === '1px' && s1.radius !== '0px' && s1.padR === '40px';
  console.log(pass ? 'PASS: cf-input 样式已恢复' : 'FAIL: 样式仍异常');
  console.log(errors.length ? 'JS errors: ' + errors.join('; ') : 'JS errors: none');
  await browser.close();
})();

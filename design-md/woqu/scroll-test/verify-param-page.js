/* verify-param-page.js — 集群参数模板独立页回归(2026-11-04 tab 拆分后)
   运行: node verify-param-page.js (在 scroll-test/ 下,复用已装的 playwright)
   覆盖: 页面加载零 JS 错误 / 行渲染 / 新建抽屉开合(Esc) / 应用抽屉 / pwd-modal 归属断言(本页应为 0) */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1000 } });
  const url = 'file:///' + path.resolve(__dirname, '../prototypes/odm/ob-cluster/param-template/param-template.html').replace(/\\/g, '/');
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  let fail = 0;
  const ok = (name, cond) => { if (!cond) fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };

  await page.goto(url);
  await page.waitForTimeout(1500); // IconPark bundle 加载

  ok('title=集群参数模板', (await page.title()).includes('集群参数模板'));
  ok('page-title h1=OB 集群(壳层同步)', (await page.locator('#page-title').textContent()).trim() === 'OB 集群');
  ok('tab-pane active 唯一', await page.locator('.tab-pane.active').count() === 1);
  ok('参数模板行已渲染', await page.locator('.tab-pane tbody tr').count() > 0);
  ok('总数角标存在', await page.locator('.js-param-total').count() === 1);
  ok('跨域 tab 链接指向集群列表', (await page.locator('.tab-item[data-href]').getAttribute('data-href')) === '../cluster-list/cluster-list.html');

  // 新建模板抽屉:打开 → 遮罩 → Esc 关闭
  await page.locator('.js-param-create').click();
  await page.waitForTimeout(500);
  ok('新建抽屉打开', await page.locator('#param-create-drawer').isVisible());
  ok('抽屉打开时遮罩可见', await page.locator('#param-create-mask').isVisible());
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  ok('Esc 关闭抽屉', await page.evaluate(() => !document.getElementById('param-create-drawer').classList.contains('open')));

  // 应用模板抽屉:行操作「应用」
  const applyBtn = page.locator('.js-param-tbody .btn-text').filter({ hasText: '应用' }).first();
  if (await applyBtn.count()) {
    await applyBtn.click(); await page.waitForTimeout(500);
    ok('应用抽屉打开', await page.locator('#param-apply-drawer').isVisible());
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  } else ok('应用触发按钮存在(行内)', await page.locator('.js-param-tbody [data-row-action], .js-param-tbody .btn-text').count() > 0);

  // pwd-modal 归属断言:本页应为 0
  ok('pwd-modal 残留=0(归属 list 域)', await page.locator('#pwd-modal').count() === 0);
  ok('list 域死引用=0(无 js-create/js-remove)', await page.locator('.js-create, .more-menu').count() === 0);

  ok('零 JS 错误', errors.length === 0);
  if (errors.length) console.log('JS ERRORS:\n' + errors.join('\n'));

  console.log(fail ? `\n${fail} FAIL` : '\nALL PASS');
  await browser.close();
  process.exit(fail ? 1 : 0);
})();

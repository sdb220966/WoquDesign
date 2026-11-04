/* 拆分验证:create-cluster.html 独立向导页 + cluster-list.html 跳转
   运行: node verify-split.js (在 scroll-test/ 下,复用已装的 playwright) */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const base = 'file:///' + path.resolve('..').replace(/\\/g, '/');
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  const ok = (name, cond) => console.log((cond ? 'PASS ' : 'FAIL ') + name);

  /* ---------- create-cluster.html ---------- */
  await page.goto(base + '/prototypes/odm/ob-cluster/create-cluster.html');
  await page.waitForTimeout(900);
  ok('title=创建集群', (await page.title()).includes('创建集群'));
  ok('page-title h1=创建集群', (await page.locator('#page-title').textContent()).trim() === '创建集群');
  ok('返回箭头可见', await page.locator('.js-page-back').isVisible());
  ok('6 个步骤', await page.locator('#steps-bar .step-item').count() === 6);
  ok('初始在第 1 步', await page.locator('.step-pane.active').getAttribute('data-step') === '0');
  ok('原生 cf-select 已清零', await page.locator('#view-create select.cf-select').count() === 0);
  ok('custom-select 已转换 ≥6 个', await page.locator('.cf-custom-select').count() >= 6);
  ok('吸底操作栏可见', await page.locator('#step-actions-bar').isVisible());
  ok('取消按钮文案=取消(char-2)', (await page.locator('.js-step-prev').textContent()).trim() === '取消'
     && await page.locator('.js-step-prev').evaluate(el => el.classList.contains('char-2')));

  // 旧 bug 验证:下一步只前进 1 步(双绑时会跳 2 步)
  await page.locator('.js-step-next').click();
  ok('下一步 → 第 2 步(修复跳两级)', await page.locator('.step-pane.active').getAttribute('data-step') === '1');
  ok('上一步按钮文案切换', (await page.locator('.js-step-prev').textContent()).trim() === '上一步');
  ok('步骤 1 标记完成(√)', await page.locator('#steps-bar .step-item[data-step="0"].done').count() === 1);

  // 旧 bug 验证:密码显im切换生效(双绑时会来回翻转)
  // 2026-11-04: 第 2 步现有 3 种部署形态的密码框(各 wrap 内独立配对),取第一对验证
  const pwdBefore = await page.locator('.js-pwd-input').first().getAttribute('type');
  await page.locator('.js-pwd-toggle').first().click();
  const pwdAfter = await page.locator('.js-pwd-input').first().getAttribute('type');
  ok('密码显隐切换生效', pwdBefore === 'password' && pwdAfter === 'text');

  // 步骤条点击回跳
  await page.locator('.step-item[data-step="0"]').click();
  ok('点击步骤条回第 1 步', await page.locator('.step-pane.active').getAttribute('data-step') === '0');

  // 下拉开合 + 选中
  await page.locator('.cf-custom-select .select-trigger').first().click();
  ok('下拉可展开', await page.locator('.cf-custom-select.open').count() > 0);
  await page.locator('.cf-custom-select .select-option').nth(1).click();
  ok('选中后收起', await page.locator('.cf-custom-select.open').count() === 0);

  // 第 1 步「取消」→ 返回列表页
  await page.locator('.js-step-prev').click();
  await page.waitForTimeout(500);
  ok('取消 → 回 cluster-list.html', page.url().endsWith('cluster-list.html'));

  /* ---------- cluster-list.html ---------- */
  await page.goto(base + '/prototypes/odm/ob-cluster/cluster-list.html');
  await page.waitForTimeout(900);
  ok('列表页标题=集群列表', (await page.title()).includes('集群列表'));
  ok('view-create 已移除', await page.locator('#view-create').count() === 0);
  ok('列表行已渲染', await page.locator('.tab-pane[data-tab="list"] .data-table tbody tr').count() > 0);
  ok('page-title h1=OB 集群', (await page.locator('#page-title').textContent()).trim() === 'OB 集群');

  // demo tab 克隆正常
  await page.locator('.tab-item[data-tab="demo"]').click();
  await page.waitForTimeout(300);
  ok('demo tab 有独立列表', await page.locator('.tab-pane[data-tab="demo"] .data-table tbody tr').count() > 0);

  // 创建集群 → 跳转新页
  await page.locator('.tab-item[data-tab="list"]').click();
  await page.waitForTimeout(300);
  await page.locator('.js-create').first().click();
  await page.waitForTimeout(500);
  ok('创建集群 → 跳 create-cluster.html', page.url().endsWith('create-cluster.html'));

  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

/* 保存集群汇总页(06)实现验证:架构联动 + 章节回显 + 末步按钮 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file:///' + path.resolve('..').split(path.sep).join('/') + '/prototypes/odm/ob-cluster/cluster-list/create-cluster.html');
  await page.waitForTimeout(900);

  const ok = (name, cond) => console.log((cond ? 'PASS ' : 'FAIL ') + name);
  const cards = () => page.locator('.step-pane[data-step="5"] > .cf-card:visible').count();

  // 默认架构=分布式 → 06-01 形态(10 个可见章节,仲裁独有 2 卡隐藏)
  for (let i = 0; i < 5; i++) await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  ok('当前在第 6 步', await page.locator('.step-pane.active').getAttribute('data-step') === '5');
  ok(`分布式形态 10 个章节 (实测 ${await cards()})`, (await cards()) === 10);
  ok('仲裁服务设置隐藏', !(await page.locator('.step-pane[data-step="5"] .arbiter-only').first().isVisible()));
  ok('末步按钮文案=保 存 且 char-2', (await page.locator('.js-step-next').textContent()).trim() === '保存'
     && await page.locator('.js-step-next').evaluate(el => el.classList.contains('char-2')));

  // 章节回显抽查
  const pane = page.locator('.step-pane[data-step="5"]');
  ok('基本信息: OB Cluster1', (await pane.locator('.sum-value').first().textContent()) === 'OB Cluster1');
  ok('副本设置表 3 行', await pane.locator('.numa-table, .sum-table').count() >= 4
     && (await pane.locator('table').nth(0).locator('tbody tr').count()) === 3);
  ok('参数表 8 行', (await page.locator('.step-pane[data-step="5"] table').nth(2).locator('tbody tr').count()) === 8);
  ok('LB 汇总含网关列 10.10.90.254', (await pane.locator('.sum-table').last().textContent()).includes('10.10.90.254'));
  ok('推送OCP 密码掩码', (await pane.locator('.sum-value').last().textContent()) === '******');

  // 长页面:底部操作栏 fixed 吸底
  const sab = await page.locator('.step-actions').evaluate(el => getComputedStyle(el).position);
  ok('底部操作栏 fixed 吸底', sab === 'fixed');

  // 截图:分布式形态整页
  await page.locator('.step-pane[data-step="5"]').screenshot({ path: 'save-step-distributed.png' });

  // 回第 1 步切仲裁架构,再回第 6 步 → 06-02 形态(12 个章节)
  await page.locator('.js-step-prev').click();
  for (let i = 0; i < 4; i++) await page.locator('.js-step-prev').click();
  await page.waitForTimeout(200);
  await page.locator('input[name="arch-mode"][value="arbiter"]').check();
  for (let i = 0; i < 5; i++) await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  ok(`仲裁形态 12 个章节 (实测 ${await cards()})`, (await cards()) === 12);
  ok('仲裁服务设置章节显示', await page.locator('.step-pane[data-step="5"] .arbiter-only').first().isVisible());
  const arbText = await page.locator('.step-pane[data-step="5"] .arbiter-only').first().textContent();
  ok('仲裁章节含 主机/服务端口 2882', arbText.includes('10.10.100.41(QOB1)') && arbText.includes('2882'));
  ok('备份路径 /hanan', (await page.locator('.step-pane[data-step="5"] .arbiter-only').nth(1).textContent()).includes('/hanan'));

  await page.locator('.step-pane[data-step="5"]').screenshot({ path: 'save-step-arbiter.png' });
  console.log('截图: save-step-distributed.png / save-step-arbiter.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

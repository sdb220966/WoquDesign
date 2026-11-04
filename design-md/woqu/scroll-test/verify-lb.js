/* 负载均衡配置步骤(05)实现验证 */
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
  for (let i = 0; i < 4; i++) await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  const pane = page.locator('.step-pane[data-step="4"]');
  ok('当前在第 5 步', await page.locator('.step-pane.active').getAttribute('data-step') === '4');

  // 卡片与启用行
  ok('卡片标题=负载均衡配置', (await pane.locator('.cf-title').textContent()).trim() === '负载均衡配置');
  ok('无（可选）标注', await pane.locator('.cf-optional').count() === 0);
  ok('启用文案=启用负载均衡：(纠正MUNA笔误)', (await pane.locator('.numa-enable .onm-enable-label').textContent()) === '启用负载均衡：');
  const sw = pane.locator('.cf-switch').first();
  await sw.click();
  ok('开关可切换', await sw.evaluate(el => !el.classList.contains('on')));
  await sw.click();

  // radio
  ok('两个负载均衡方式选项', await pane.locator('input[name="lb-mode"]').count() === 2);
  ok('默认选中 新建负载均衡', await pane.locator('input[name="lb-mode"][value="create"]').isChecked());

  // 新建形态(三列)
  const create = page.locator('#lb-create');
  ok('新建表格可见', await create.isVisible());
  ok('新建表头三列', await create.locator('th').count() === 3);
  ok('网口值 bond0', (await create.locator('tbody input').nth(0).inputValue()) === 'bond0');
  ok('IP值 10.10.90.11', (await create.locator('tbody input').nth(1).inputValue()) === '10.10.90.11');
  ok('端口值 2881', (await create.locator('tbody input').nth(2).inputValue()) === '2881');
  const mw = await create.locator('.lb-table').evaluate(t => Math.round(t.getBoundingClientRect().width));
  ok(`新建表宽≈940 (实测 ${mw})`, Math.abs(mw - 940) <= 1);
  const mh = await create.locator('tbody tr').first().evaluate(tr => tr.getBoundingClientRect().height);
  ok(`行高≈38 (实测 ${mh})`, Math.abs(mh - 38) <= 1.5);

  // 外部形态(两列)
  ok('外部表格默认隐藏', !(await page.locator('#lb-external').isVisible()));
  await pane.locator('input[name="lb-mode"][value="external"]').check();
  await page.waitForTimeout(200);
  ok('切外部后新建隐藏', !(await create.isVisible()));
  ok('外部表格可见', await page.locator('#lb-external').isVisible());
  const ext = page.locator('#lb-external');
  ok('外部表头两列', await ext.locator('th').count() === 2);
  const ew = await ext.locator('.lb-table').evaluate(t => Math.round(t.getBoundingClientRect().width));
  ok(`外部表宽≈530 (实测 ${ew})`, Math.abs(ew - 530) <= 1);
  ok('外部行 IP 值保留', (await ext.locator('tbody input').nth(0).inputValue()) === '10.10.90.11');

  // 截图:外部形态
  await page.screenshot({ path: 'lb-step-external.png', clip: { x: 192, y: 100, width: 1488, height: 560 } });
  // 切回新建
  await pane.locator('input[name="lb-mode"][value="create"]').check();
  await page.waitForTimeout(200);
  await page.screenshot({ path: 'lb-step-create.png', clip: { x: 192, y: 100, width: 1488, height: 560 } });
  ok('切回新建恢复', await create.isVisible());

  ok('测试按钮 char-2', await pane.locator('.lb-test-btn').evaluate(el => el.classList.contains('char-2')));
  console.log('截图: lb-step-create.png / lb-step-external.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

/* 配置集群(02)三架构形态联动验证 */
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
  // 进入第 2 步
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  const pane = page.locator('.step-pane[data-step="1"]');
  const form = arch => page.locator(`.arch-form[data-arch="${arch}"]`);
  const visible = loc => loc.isVisible();

  ok('默认显示 分布式形态', await visible(form('distributed')));
  ok('仲裁/单机默认隐藏', !(await visible(form('arbiter'))) && !(await visible(form('standalone'))));

  // 分布式形态内容
  ok('[分布式] 基本信息含 OBProxy 软件包', await form('distributed').locator('.cf-field-obproxy').count() === 1);
  ok('[分布式] 副本 3 个 Zone 行', await form('distributed').locator('.zone-tr').count() === 3);

  // 共享 OBServer 大卡: 三列字段/端口标签块/QOB 分组表
  ok('OBServer 子区标题 ×5', await pane.locator('.ob-subtitle').count() === 5);
  ok('端口标签块 ×5 (SQL4+RPC4+OBProxy1)', await pane.locator('.ob-port-tag').count() === 9);
  ok('QOB 分组 ×2', await pane.locator('.ob-qob-title').count() === 2);
  ok('存储表 ×2', await pane.locator('.ob-store-table').count() === 2);
  ok('单位字段(G) ×4', await pane.locator('.ob-unit').count() === 4);
  ok('推荐值/最大值提示 ×3', await pane.locator('.ob-hint').count() === 3);
  ok('参数表 10 行', (await pane.locator('.cf-param-table tbody tr').count()) === 10);
  ok('参数表含 memory_reserved 行', (await pane.locator('.cf-param-table').textContent()).includes('memory_reserved'));

  // 切架构需回第 1 步(radio 在选择一体机 pane 内)
  const switchArch = async (value) => {
    await page.locator('.js-step-prev').click();
    await page.waitForTimeout(150);
    await page.locator(`input[name="arch-mode"][value="${value}"]`).check();
    await page.locator('.js-step-next').click();
    await page.waitForTimeout(200);
  };

  // 切仲裁
  await switchArch('arbiter');
  ok('[切仲裁] 仲裁形态显示', await visible(form('arbiter')));
  ok('[切仲裁] 分布式隐藏', !(await visible(form('distributed'))));
  ok('[切仲裁] OBServer 大卡仍可见(共享)', await pane.locator('.ob-subtitle').first().isVisible());
  ok('[切仲裁] 保存页仲裁章节联动', !(await page.locator('.arbiter-only').first().isVisible()));

  // 切单机
  await switchArch('standalone');
  await page.waitForTimeout(100);
  ok('[切单机] 单机形态显示', await visible(form('standalone')));
  ok('[切单机] 基本信息标题=一体机基本信息', (await form('standalone').locator('.cf-title').first().textContent()) === '一体机基本信息');
  ok('[切单机] 无 OBProxy 软件包字段', await form('standalone').locator('.cf-field-obproxy').count() === 0);
  ok('[切单机] 副本 1 个 Zone 行', await form('standalone').locator('.zone-tr').count() === 1);
  ok('[切单机] 保存页仲裁章节隐藏', !(await page.locator('.arbiter-only').first().isVisible()));

  // 单机形态截图
  await page.screenshot({ path: 'arch-standalone.png', clip: { x: 192, y: 100, width: 1488, height: 780 } });
  // 分布式形态截图
  await switchArch('distributed');
  await page.waitForTimeout(200);
  await page.screenshot({ path: 'arch-distributed.png', clip: { x: 192, y: 100, width: 1488, height: 780 } });
  console.log('截图: arch-distributed.png / arch-standalone.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

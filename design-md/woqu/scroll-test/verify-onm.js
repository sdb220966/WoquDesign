/* ONM 配置步骤(03)实现验证 */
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
  const activeStep = () => page.locator('.step-pane.active').getAttribute('data-step');

  // 前进到第 3 步(ONM)
  await page.locator('.js-step-next').click();
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  ok('当前在第 3 步', await activeStep() === '2');

  // 卡片结构
  ok('卡片标题=ONM设置', (await page.locator('.step-pane[data-step="2"] .cf-title').textContent()).trim() === 'ONM设置');
  ok('「(可选)」标注存在', await page.locator('.step-pane[data-step="2"] .cf-optional').count() === 1);
  ok('小节标题=ONM可用性测试', (await page.locator('.step-pane[data-step="2"] .cf-section-title').textContent()).trim() === 'ONM可用性测试');

  // 原生 select 已被运行时转换器转为 custom-select
  ok('ONM 内无原生 select', await page.locator('.step-pane[data-step="2"] select.cf-select').count() === 0);
  ok('ONM custom-select=3 个', await page.locator('.step-pane[data-step="2"] .cf-custom-select').count() === 3);

  // 默认值
  ok('服务端主机默认 172.16.130.11', (await page.locator('.step-pane[data-step="2"] .cf-custom-select').nth(0).locator('.select-text').textContent()) === '172.16.130.11');
  ok('客户端主机默认 172.16.130.12', (await page.locator('.step-pane[data-step="2"] .cf-custom-select').nth(1).locator('.select-text').textContent()) === '172.16.130.12');
  ok('端口输入=33333', await page.locator('.step-pane[data-step="2"] .cf-input').inputValue() === '33333');
  ok('客户端端口下拉默认 /data OSM 500GB', (await page.locator('.step-pane[data-step="2"] .cf-custom-select').nth(2).locator('.select-text').textContent()) === '/data OSM 500GB');

  // 下拉开合
  await page.locator('.step-pane[data-step="2"] .cf-custom-select .select-trigger').first().click();
  ok('ONM 下拉可展开', await page.locator('.step-pane[data-step="2"] .cf-custom-select.open').count() === 1);
  await page.locator('.step-pane[data-step="2"] .cf-custom-select').first().locator('.select-option').nth(2).click();
  ok('选中后收起且文案更新', await page.locator('.step-pane[data-step="2"] .cf-custom-select.open').count() === 0
     && (await page.locator('.step-pane[data-step="2"] .cf-custom-select').first().locator('.select-text').textContent()) === '172.16.130.13');

  // 测试按钮 2 字间距
  ok('测试按钮含 char-2', await page.locator('.onm-test-btn').evaluate(el => el.classList.contains('char-2')));

  // 开关切换
  const sw = page.locator('.step-pane[data-step="2"] .cf-switch').first();
  ok('ONM 开关初始为开', await sw.evaluate(el => el.classList.contains('on')));
  await sw.click();
  ok('点击后关闭', await sw.evaluate(el => !el.classList.contains('on')));
  await sw.click();
  ok('再点恢复开启', await sw.evaluate(el => el.classList.contains('on')));

  // 配置集群(02)的开关可点击 — 分布式/单机基本信息已无开关字段,切到仲裁形态测 CGroup 开关
  await page.locator('.js-step-prev').click();
  await page.waitForTimeout(150);
  await page.locator('.js-step-prev').click();
  await page.waitForTimeout(150);
  await page.locator('input[name="arch-mode"][value="arbiter"]').check();
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(200);
  const sw2 = page.locator('.step-pane[data-step="1"] .cf-switch').first();
  const before = await sw2.evaluate(el => el.classList.contains('on'));
  await sw2.click();
  const after = await sw2.evaluate(el => el.classList.contains('on'));
  ok('配置集群开关可切换', before !== after);
  await sw2.click();
  ok('开关恢复原状态', await sw2.evaluate(el => el.classList.contains('on')) === before);
  await page.locator('.js-step-next').click();

  // 截图供目验
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'onm-step-result.png', clip: { x: 192, y: 0, width: 1488, height: 700 } });
  console.log('截图: scroll-test/onm-step-result.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

/* NUMA 拓扑弹窗(04-02)实现验证 */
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
  for (let i = 0; i < 3; i++) await page.locator('.js-step-next').click();
  await page.waitForTimeout(200);

  // 打开弹窗
  await page.locator('.numa-topo-link').first().click();
  await page.waitForTimeout(300);
  const modal = page.locator('#numa-topo-modal');
  ok('弹窗已显示', await modal.isVisible());
  const r = await modal.evaluate(m => {
    const rect = m.querySelector('.numa-modal').getBoundingClientRect();
    return { top: Math.round(rect.top), w: Math.round(rect.width), h: Math.round(rect.height),
             centerX: Math.round(rect.left + rect.width / 2) };
  });
  ok(`距顶 100 (实测 ${r.top})`, r.top === 100);
  ok(`宽 796 (实测 ${r.w})`, r.w === 796);
  ok(`高 469 (实测 ${r.h})`, r.h === 469);
  ok('水平居中', Math.abs(r.centerX - 840) <= 1);
  ok('标题正确', (await modal.locator('.numa-modal-title').textContent()) === '查看主机NUMA拓扑');

  // Node 卡片内容
  ok('NUMA Node-0 标题', (await modal.locator('.numa-node-title').textContent()) === 'NUMA Node-0');
  ok('总内存 382.49 GB', (await modal.locator('.numa-info-pair').nth(0).textContent()) === '总内存：382.49 GB');
  ok('空闲内存 345.58 GB', (await modal.locator('.numa-info-pair').nth(1).textContent()) === '空闲内存：345.58 GB');
  ok('进度条填充 78%', await modal.locator('.numa-progress-fill').evaluate(el => el.style.width === '78%'));
  ok('使用率文案 78%', (await modal.locator('.numa-progress-pct').textContent()) === '78%');
  const cpuCount = await modal.locator('.numa-cpu').count();
  ok(`CPU 核 40 块 (实测 ${cpuCount})`, cpuCount === 40);
  const cpuNums = await modal.locator('.numa-cpu').allTextContents();
  ok('核心编号 0-39 齐全', cpuNums.map(Number).sort((a, b) => a - b).every((v, i) => v === i));
  ok('核心块尺寸 54x28', await modal.locator('.numa-cpu').first().evaluate(el => {
    const b = el.getBoundingClientRect(); return Math.abs(b.width - 54) <= 1 && Math.abs(b.height - 28) <= 1;
  }));

  // 操作区
  ok('跳过此步', (await modal.locator('.js-topo-skip').textContent()) === '跳过此步');
  ok('上一步', (await modal.locator('.numa-modal-actions [data-close]').textContent()) === '上一步');
  ok('下一步禁用', await modal.locator('.numa-modal-actions .btn-primary').isDisabled());

  // 关闭交互:图标
  await modal.locator('.numa-modal-close').click();
  ok('关闭图标可关闭', !(await modal.isVisible()));
  // 遮罩点击
  await page.locator('.numa-topo-link').first().click();
  await page.mouse.click(100, 450);
  ok('遮罩点击可关闭', !(await modal.isVisible()));
  // Esc
  await page.locator('.numa-topo-link').first().click();
  await page.keyboard.press('Escape');
  ok('Esc 可关闭', !(await modal.isVisible()));
  // 跳过此步 → toast
  await page.locator('.numa-topo-link').first().click();
  await modal.locator('.js-topo-skip').click();
  await page.waitForTimeout(200);
  ok('跳过此步 → toast 提示', await page.locator('.message-toast.show').isVisible());
  ok('跳过后弹窗关闭', !(await modal.isVisible()));

  await page.locator('.numa-topo-link').first().click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'numa-modal-result.png' });
  console.log('截图: scroll-test/numa-modal-result.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

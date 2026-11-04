/* 副本设置动态增减(02)验证 — div flex 行 + 主机多选下拉 */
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
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  const form = page.locator('.arch-form[data-arch="distributed"]');

  // 结构(div flex 行)
  ok('分布式副本表可见', await form.locator('.zone-table').isVisible());
  ok('列头 5 cell', await form.locator('.zone-head .zone-cell').count() === 5);
  ok('初始 3 行', await form.locator('.zone-tr').count() === 3);
  ok('首行 Zone 名称=Zone 1', (await form.locator('.zone-name-input').first().inputValue()) === 'Zone 1');
  ok('删除 icon ID=1263581', await form.locator('.zone-del').first().getAttribute('data-ip') === '1263581');
  ok('删除 icon ×3', await form.locator('.zone-del').count() === 3);
  ok('新增按钮存在', await form.locator('.js-zone-add').isVisible());

  // 行高 32 + 行距 8(量测相邻两行)
  const gap = await page.locator('.zone-tr').nth(0).evaluate((r1, r2s) => {
    const r2 = document.querySelectorAll('.zone-tr')[r2s].getBoundingClientRect();
    const a = r1.getBoundingClientRect();
    return { h: a.height, mb: +(r2.top - a.bottom).toFixed(1) };
  }, 1);
  ok(`行高 32 (实测 ${gap.h})`, Math.abs(gap.h - 32) <= 0.5);
  ok(`行距 8 (实测 ${gap.mb})`, Math.abs(gap.mb - 8) <= 0.5);

  // 主机多选下拉
  const hostBox = form.locator('.zone-host-box').first();
  ok('初始主机标签 1 块', await hostBox.locator('.zone-host-tag').count() === 1);
  await hostBox.click();
  ok('点击展开下拉(3 选项)', await hostBox.locator('.zone-host-option').count() === 3
     && await hostBox.locator('.zone-host-dropdown').isVisible());
  await hostBox.locator('.zone-host-option').nth(1).click();
  ok('选中后标签变 2 块且含 QOB3', await hostBox.locator('.zone-host-tag').count() === 2
     && (await hostBox.locator('.zone-host-tag').nth(1).textContent()).includes('（QOB3）'));
  ok('标签 1px 边框', await hostBox.locator('.zone-host-tag').first().evaluate(el => getComputedStyle(el).borderTopWidth === '1px'));
  await page.mouse.click(100, 100);
  ok('点击外部收起', !(await hostBox.locator('.zone-host-dropdown').isVisible()));

  // RootService 下拉(convertCfSelect)
  const rs = form.locator('.zone-tr').first().locator('.cf-custom-select').first();
  ok('RS 下拉已转换', await rs.count() === 1);
  await rs.locator('.select-trigger').click();
  await rs.locator('.select-option').nth(1).click();
  ok('RS 选择后更新', (await rs.locator('.select-text').textContent()).includes('（QOB3）'));

  // 删除/新增
  await form.locator('.zone-tr').nth(1).locator('.zone-del').click();
  ok('删除后剩 2 行', await form.locator('.zone-tr').count() === 2);
  await form.locator('.js-zone-add').click();
  await page.waitForTimeout(200);
  ok('新增后 3 行且 Zone 名称递增 Zone 3', await form.locator('.zone-tr').count() === 3
     && (await form.locator('.zone-name-input').last().inputValue()) === 'Zone 3');
  const newRowSel = form.locator('.zone-tr').last().locator('.cf-custom-select').first();
  ok('新行 select 已转换', await newRowSel.count() === 1);
  ok('新行删除 icon 已渲染', await form.locator('.zone-tr').last().locator('.zone-del').evaluate(el => el.innerHTML.includes('<svg')));

  // 删到下限
  await form.locator('.zone-tr').last().locator('.zone-del').click();
  await form.locator('.zone-tr').last().locator('.zone-del').click();
  ok('删除不低于 1 行', await form.locator('.zone-tr').count() === 1);

  // 单机形态
  await page.locator('.js-step-prev').click();
  await page.waitForTimeout(150);
  await page.locator('input[name="arch-mode"][value="standalone"]').check();
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(200);
  const st = page.locator('.arch-form[data-arch="standalone"]');
  ok('[单机] 1 行', await st.locator('.zone-tr').count() === 1);
  ok('[单机] 无新增按钮', await st.locator('.js-zone-add').count() === 0);
  ok('[单机] 主机标签框 1 标签', await st.locator('.zone-host-tag').count() === 1);

  // 仲裁形态
  await page.locator('.js-step-prev').click();
  await page.waitForTimeout(150);
  await page.locator('input[name="arch-mode"][value="arbiter"]').check();
  await page.locator('.js-step-next').click();
  await page.waitForTimeout(200);
  ok('[仲裁] 3 行 + 新增按钮', await page.locator('.arch-form[data-arch="arbiter"] .zone-tr').count() === 3
     && await page.locator('.arch-form[data-arch="arbiter"] .js-zone-add').isVisible());

  await page.screenshot({ path: 'zone-table-result.png', clip: { x: 192, y: 240, width: 1488, height: 420 } });
  console.log('截图: zone-table-result.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

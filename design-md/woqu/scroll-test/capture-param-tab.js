/* 临时验证脚本:集群参数模板 tab(Figma 170-2 + 列头筛选修订)
   截图 + 断言:行数 / 删除联动 / 列头 th-filter 下拉 / 多选筛选 / 斑马纹 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE:', m.text()); });

  await page.goto('file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list.html');
  await page.waitForTimeout(1500);
  await page.click('.tab-item[data-tab="params"]');
  await page.waitForTimeout(600);

  const pane = page.locator('.tab-pane[data-tab="params"]');
  const rows = await pane.locator('tbody tr:not(.tree-detail)').count();
  const total = (await pane.locator('.js-param-total').textContent()).trim();
  const delDisabled = await pane.locator('.js-param-delete').isDisabled();
  const filterBarSelects = await pane.locator('.filter-bar .custom-select').count();
  const thFilterIcons = await pane.locator('thead .th-filter-icon').count();

  // 勾选联动
  await pane.locator('tbody tr:first-child .row-check').check();
  const delEnabledAfterCheck = !(await pane.locator('.js-param-delete').isDisabled());

  // 列头筛选:点击图标 → 下拉 fixed 打开 → 选 4.4(实时过滤)→ 重置
  await pane.locator('thead .th-filter-icon').first().click();
  await page.waitForTimeout(200);
  const dropdownVisible = await pane.locator('.js-param-filter .select-dropdown').isVisible();
  const dropdownPos = await pane.locator('.js-param-filter .select-dropdown').evaluate(el => getComputedStyle(el).position);
  await pane.locator('.js-param-filter .select-option[data-value="4.4"]').click();
  const triggerText = (await pane.locator('.js-param-filter .select-text').textContent()).trim();
  const totalAfterSelect = (await pane.locator('.js-param-total').textContent()).trim();
  const footerHasSel = await pane.locator('.js-param-filter .select-dropdown-footer').evaluate(el => el.classList.contains('has-selection'));
  await pane.locator('.js-param-filter .select-footer-reset').click();
  const triggerAfterReset = (await pane.locator('.js-param-filter .select-text').textContent()).trim();
  const totalAfterReset = (await pane.locator('.js-param-total').textContent()).trim();

  await page.mouse.click(10, 600); // 收起下拉
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'param-tab.png' });

  const zebraBg = await pane.locator('tbody tr:nth-child(2) td:nth-child(3)').evaluate(el => getComputedStyle(el).backgroundColor);

  console.log(JSON.stringify({
    rows, total, delDisabled, delEnabledAfterCheck,
    filterBarSelects, thFilterIcons,
    dropdownVisible, dropdownPos, triggerText, totalAfterSelect, footerHasSel,
    triggerAfterReset, totalAfterReset, zebraBg
  }, null, 2));
  await browser.close();
})();

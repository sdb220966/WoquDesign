/* 临时验证脚本:移除集群确认页(Figma 414-16114)
   截图 + 断言:面包屑 / 警告条 / 描述列表 / 两个表格与分页 /
   OB 子块 / Switch / 底部按钮 / 返回跳转 / 更多菜单入口跳转 */
const { chromium } = require('playwright');

const BASE = 'file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE:', m.text()); });

  // ---- 1. 入口:cluster-list 更多菜单 → 移除集群 跳转 ----
  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/cluster-list.html');
  await page.waitForTimeout(1500);
  await page.locator('[data-row-action="more"]').first().click();
  await page.waitForTimeout(300);
  const menuItemVisible = await page.locator('.more-menu.open .more-menu-item[data-action="remove"]').isVisible();
  await page.locator('.more-menu.open .more-menu-item[data-action="remove"]').click();
  await page.waitForURL(/remove-cluster\.html/);
  const enteredViaMenu = page.url().includes('remove-cluster.html');

  // ---- 2. 页面加载态 ----
  await page.waitForTimeout(1500);
  const title = (await page.locator('#page-title').textContent()).trim();
  const backIconVisible = await page.locator('.js-page-back').isVisible();
  const crumbs = await page.locator('.breadcrumb .crumb-link').allTextContents();
  const crumbCurrent = (await page.locator('.breadcrumb .crumb-current').textContent()).trim();
  const alertLines = await page.locator('.alert-warning .alert-content div').count();
  const alertBg = await page.locator('.alert-warning').evaluate(el => getComputedStyle(el).backgroundColor);
  const alertBorder = await page.locator('.alert-warning').evaluate(el => getComputedStyle(el).borderColor);
  const cards = await page.locator('.app-content > .card').count();
  const cardTitles = await page.locator('.section-title').allTextContents();
  const descItems = await page.locator('.desc-grid .desc-item').count();
  const descCols = await page.locator('.desc-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);

  // ---- 3. 主机列表表 ----
  const hostRows = await page.locator('.host-table tbody tr').count();
  const hostThH = await page.locator('.host-table thead th').first().evaluate(el => el.getBoundingClientRect().height);
  const hostRowH = await page.locator('.host-table tbody tr').first().evaluate(el => el.getBoundingClientRect().height);
  const ipTags = await page.locator('.host-table .ip-tag').count();
  const zebraBg = await page.locator('.host-table tbody tr:nth-child(2) td:nth-child(3)').evaluate(el => getComputedStyle(el).backgroundColor);

  // ---- 4. 分页(prev/next disabled + page-size dropup) ----
  const prevDisabled = await page.locator('.card:has(.host-table) .page-btn.icon-only').first().isDisabled();
  const nextDisabled = await page.locator('.card:has(.host-table) .page-btn.icon-only').nth(1).isDisabled();
  const pageActive = (await page.locator('.card:has(.host-table) .page-btn.active').textContent()).trim();
  const pageSizeDropup = await page.locator('.card:has(.host-table) .page-size').evaluate(el => el.classList.contains('dropup'));
  await page.locator('.card:has(.host-table) .page-size .select-trigger').click();
  await page.waitForTimeout(200);
  const pageSizeOpen = await page.locator('.card:has(.host-table) .page-size').evaluate(el => el.classList.contains('open'));
  const dropUp = await page.locator('.card:has(.host-table) .page-size .select-dropdown').evaluate(el => {
    const d = el.getBoundingClientRect(); const t = el.closest('.custom-select').getBoundingClientRect();
    return d.bottom <= t.top + 4; // dropdown 在 trigger 上方
  });
  await page.locator('.card:has(.host-table) .page-size .select-option[data-value="20"]').click();
  const pageSizeAfter = (await page.locator('.card:has(.host-table) .page-size .select-text').textContent()).trim();
  await page.mouse.click(10, 300);
  await page.waitForTimeout(200);

  // ---- 5. OB 子块 ----
  const obBlocks = await page.locator('.ob-block').count();
  const obHeadBg = await page.locator('.ob-block-head').first().evaluate(el => getComputedStyle(el).backgroundColor);
  const obItemsFirstRow = await page.locator('.ob-block').first().locator('.ob-block-row').first().locator('.ob-item').count();
  const obProxyItems = await page.locator('.ob-block').first().locator('.ob-block-row').nth(1).locator('.ob-item').count();

  // ---- 6. Switch ----
  const switchOnBefore = await page.locator('.js-remove-appliance').evaluate(el => el.classList.contains('on'));
  const switchBgOn = await page.locator('.js-remove-appliance').evaluate(el => getComputedStyle(el).backgroundColor);
  await page.locator('.js-remove-appliance').click();
  await page.waitForTimeout(250);
  const switchOnAfter = await page.locator('.js-remove-appliance').evaluate(el => el.classList.contains('on'));
  const switchAriaAfter = await page.locator('.js-remove-appliance').getAttribute('aria-checked');
  await page.locator('.js-remove-appliance').click(); // 恢复 on
  await page.waitForTimeout(250);

  // ---- 7. 按钮 char-2 + 取消返回 ----
  const cancelChar2 = await page.locator('.js-cancel').evaluate(el => el.classList.contains('char-2'));
  const submitChar2 = await page.locator('.js-submit').evaluate(el => el.classList.contains('char-2'));
  const footerRight = await page.locator('.footer-actions').evaluate(el => getComputedStyle(el).justifyContent);
  await page.locator('.js-cancel').click();
  await page.waitForURL(/cluster-list\.html/);
  const cancelBack = page.url().includes('cluster-list.html');

  // ---- 8. 回到移除页:返回箭头 / 面包屑 / 提交 toast ----
  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.waitForTimeout(1200);
  await page.locator('.js-page-back').click();
  await page.waitForURL(/cluster-list\.html/);
  const backIconBack = page.url().includes('cluster-list.html');

  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.waitForTimeout(1200);
  await page.locator('.breadcrumb .crumb-link').first().click();
  await page.waitForURL(/cluster-list\.html/);
  const crumbBack = page.url().includes('cluster-list.html');

  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.waitForTimeout(1200);
  await page.locator('.js-submit').click();
  await page.waitForTimeout(300);
  const toastShown = await page.locator('.message-toast.show').isVisible();
  const toastText = (await page.locator('#msg-text').textContent()).trim();

  // ---- 9. 全页截图(回到初始态) ----
  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'remove-cluster.png', fullPage: true });

  console.log(JSON.stringify({
    enteredViaMenu, menuItemVisible,
    title, backIconVisible, crumbs, crumbCurrent,
    alertLines, alertBg, alertBorder,
    cards, cardTitles, descItems, descCols,
    hostRows, hostThH, hostRowH, ipTags, zebraBg,
    prevDisabled, nextDisabled, pageActive, pageSizeDropup, pageSizeOpen, dropUp, pageSizeAfter,
    obBlocks, obHeadBg, obItemsFirstRow, obProxyItems,
    switchOnBefore, switchBgOn, switchOnAfter, switchAriaAfter,
    cancelChar2, submitChar2, footerRight,
    cancelBack, backIconBack, crumbBack,
    toastShown, toastText
  }, null, 2));
  await browser.close();
})();

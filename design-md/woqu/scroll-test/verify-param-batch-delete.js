/* 验证脚本:参数模板批量删除(filter-bar「删除」Btn 与勾选关联 + 07 §4.6 二次确认 Modal)
   交互形态:勾选 → filter-bar 删除按钮 disabled→enabled → 点击 → 确认弹窗(420 宽,文案计数)
   → 确定真删 + toast;关閉四路径(✕/取消/遮罩/Esc);删光后空态 */
const { chromium } = require('playwright');

const URL = 'file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/param-template/param-template.html';
let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('  PASS  ' + name); }
  else { fail++; console.log('  FAIL  ' + name + (extra !== undefined ? '  → ' + extra : '')); }
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));

  await page.goto(URL);
  await page.waitForTimeout(1500);
  await page.waitForTimeout(600);

  const pane = page.locator('.tab-pane[data-tab="params"]');
  const delBtn = pane.locator('.filter-bar .js-param-delete');
  const modal = page.locator('#batch-delete-modal');
  const mask = page.locator('#batch-delete-modal-mask');
  const tbody = pane.locator('.js-param-tbody');
  const checkAll = pane.locator('.js-param-check-all');
  const rowCount = () => tbody.locator('tr').count();
  const delEnabled = () => delBtn.evaluate(el => !el.disabled);

  // ---- 初始:未勾选,删除按钮禁用 ----
  check('初始:行数 4', (await rowCount()) === 4, await rowCount());
  check('初始:删除按钮 disabled', !(await delEnabled()));
  check('初始:确认弹窗存在(#batch-delete-modal)', (await modal.count()) === 1);

  // ---- 勾选联动:勾 1 行 → 删除按钮启用 ----
  await tbody.locator('.row-check').nth(0).click();
  await page.waitForTimeout(300);
  check('勾 1 行:删除按钮启用', await delEnabled());
  const headerIndet = await checkAll.evaluate(el => el.indeterminate);
  check('勾 1 行:全选框半选态(indeterminate)', headerIndet);

  // 取消勾选 → 重新禁用
  await tbody.locator('.row-check').nth(0).click();
  await page.waitForTimeout(300);
  check('取消勾选:删除按钮禁用', !(await delEnabled()));

  // ---- 打开确认弹窗(勾 2 行 → 删除)----
  await tbody.locator('.row-check').nth(0).click();
  await tbody.locator('.row-check').nth(1).click();
  await page.waitForTimeout(200);
  await delBtn.click();
  await page.waitForTimeout(500); // transition .2s,HANDOFF 陷阱:等动画完
  const opened = await modal.evaluate(el => el.classList.contains('show'));
  const maskShow = await mask.evaluate(el => el.classList.contains('show'));
  const w = await modal.evaluate(el => Math.round(el.getBoundingClientRect().width));
  const title = (await modal.locator('.drawer-title').textContent()).trim();
  const confirmText = (await modal.locator('.modal-confirm-text').textContent()).replace(/\s+/g, '');
  const confirmBtnClass = await modal.locator('.js-batch-del-confirm').evaluate(el => el.className);
  check('弹窗:modal/mask show', opened && maskShow);
  check('弹窗:宽 420(.modal--sm)', w === 420, w);
  check('弹窗:标题「删除模板」', title === '删除模板', title);
  check('弹窗:文案含计数 2', confirmText.includes('已选的2个参数模板'), confirmText);
  check('弹窗:主按钮 Danger 红(btn-danger)', confirmBtnClass.includes('btn-danger'), confirmBtnClass);

  // 截图:确认弹窗形态
  await page.screenshot({ path: 'batch-delete-confirm.png' });

  // ---- 关闭路径 1:取消(数据不变、按钮仍启用)----
  await modal.locator('.js-batch-del-cancel').click();
  await page.waitForTimeout(400);
  check('取消:modal 关闭', await modal.evaluate(el => !el.classList.contains('show')));
  check('取消:行数不变 4', (await rowCount()) === 4, await rowCount());
  check('取消:删除按钮仍启用(选择未清空)', await delEnabled());

  // ---- 关闭路径 2:遮罩 ----
  await delBtn.click();
  await page.waitForTimeout(400);
  await mask.click({ position: { x: 10, y: 10 } });
  await page.waitForTimeout(400);
  check('遮罩点击:modal 关闭', await modal.evaluate(el => !el.classList.contains('show')));

  // ---- 关闭路径 3:Esc ----
  await delBtn.click();
  await page.waitForTimeout(400);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('Esc:modal 关闭', await modal.evaluate(el => !el.classList.contains('show')));

  // ---- 关闭路径 4:✕ ----
  await delBtn.click();
  await page.waitForTimeout(400);
  await modal.locator('.modal-close').click();
  await page.waitForTimeout(400);
  check('✕:modal 关闭', await modal.evaluate(el => !el.classList.contains('show')));

  // ---- 确定删除:4 → 2 行,toast ----
  await delBtn.click();
  await page.waitForTimeout(400);
  await modal.locator('.js-batch-del-confirm').click();
  await page.waitForTimeout(600);
  check('确定:modal 关闭', await modal.evaluate(el => !el.classList.contains('show')));
  check('确定:行数 4 → 2', (await rowCount()) === 2, await rowCount());
  check('确定:total 同步 2', (await pane.locator('.js-param-total').textContent()).trim() === '2');
  const toastText = (await page.locator('#message-toast').textContent()).trim();
  check('确定:toast「删除成功」', toastText.includes('删除成功'), toastText);
  check('确定:选择清空 → 删除按钮禁用', !(await delEnabled()));

  // ---- 删光:全选 2 行 → 删除 → 空态 ----
  await checkAll.click();
  await page.waitForTimeout(200);
  await delBtn.click();
  await page.waitForTimeout(400);
  await modal.locator('.js-batch-del-confirm').click();
  await page.waitForTimeout(600);
  check('删光:数据行 0(row-check 数)', (await tbody.locator('.row-check').count()) === 0);
  const emptyShown = await pane.locator('.empty-state').count();
  check('删光:空态显示(empty-state)', emptyShown >= 1, emptyShown);
  const emptyTitle = (await pane.locator('.empty-state .empty-title').textContent().catch(() => '')).trim();
  check('删光:空态标题「暂无匹配的模板」', emptyTitle === '暂无匹配的模板', emptyTitle);

  // 截图:删光后空态
  await page.screenshot({ path: 'batch-delete-empty.png' });

  await browser.close();
  console.log('\n结果: PASS ' + pass + ' / FAIL ' + fail);
  process.exit(fail ? 1 : 0);
})();

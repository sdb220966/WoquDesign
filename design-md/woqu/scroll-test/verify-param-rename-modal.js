/* 验证脚本:修改模板名称 Modal(Figma 450-28495)
   截图 + 断言:开合三路径(✕/遮罩/Esc)/ 480 宽居中 top100 / 预填当前名 + maxlength 40 + 右下计数 /
   空值校验 warning / 确定写回列表 + toast / z-index 层级 */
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
  const modal = page.locator('#rename-modal');
  const mask = page.locator('#rename-modal-mask');
  const input = modal.locator('.js-rename-name');
  const count = modal.locator('.js-rename-count');

  // ---- 初始关闭态:不可交互、缩小下移的隐藏形态 ----
  const closedOpacity = await modal.evaluate(el => getComputedStyle(el).opacity);
  const closedPe = await modal.evaluate(el => getComputedStyle(el).pointerEvents);
  const closedTransform = await modal.evaluate(el => getComputedStyle(el).transform);
  const maskPe = await mask.evaluate(el => getComputedStyle(el).pointerEvents);
  check('初始:modal opacity 0', closedOpacity === '0', closedOpacity);
  check('初始:modal pointer-events none', closedPe === 'none', closedPe);
  check('初始:transform 含 scale 缩小(0.96)', closedTransform !== 'none' && !closedTransform.includes('matrix(1, 0, 0, 1'), closedTransform);
  check('初始:mask pointer-events none', maskPe === 'none', maskPe);

  // ---- 打开:点击第一行名称单元格 ✎ 图标 ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(500); // transition .2s,HANDOFF 陷阱:等动画完
  const opened = await modal.evaluate(el => el.classList.contains('show'));
  const maskShow = await mask.evaluate(el => el.classList.contains('show'));
  const w = await modal.evaluate(el => Math.round(el.getBoundingClientRect().width));
  const top = await modal.evaluate(el => Math.round(el.getBoundingClientRect().top));
  const centerX = await modal.evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.round(r.left + r.width / 2);
  });
  const zModal = await modal.evaluate(el => getComputedStyle(el).zIndex);
  const zMask = await mask.evaluate(el => getComputedStyle(el).zIndex);
  const title = (await modal.locator('.drawer-title').textContent()).trim();
  const labelText = (await modal.locator('.drawer-label').textContent()).trim();
  const placeholder = await input.getAttribute('placeholder');
  const maxlength = await input.getAttribute('maxlength');
  const prefilled = await input.inputValue();
  const inputFocused = await input.evaluate(el => document.activeElement === el);
  check('打开:modal/mask show', opened && maskShow);
  check('打开:宽 480', w === 480, w);
  check('打开:top 100px(07 §4.4 定距)', top === 100, top);
  check('打开:水平居中(中心=视口/2)', centerX === 840, centerX);
  check('打开:z-index 1001 > mask 1000', zModal === '1001' && zMask === '1000', zModal + '/' + zMask);
  check('标题=修改模板名称', title === '修改模板名称', title);
  check('label=模板名称', labelText === '模板名称', labelText);
  check('placeholder=请输入模板名称', placeholder === '请输入模板名称', placeholder);
  check('maxlength=40', maxlength === '40', maxlength);
  check('预填当前模板名', prefilled === 'HTAP默认参数模板', prefilled);
  check('计数=实际长度', (await count.textContent()).trim() === String(prefilled.length), await count.textContent());
  check('打开后 input 已聚焦', inputFocused);

  // ---- 计数联动:清空 → 0;输入 abc → 3;超长截断 40 ----
  await input.fill('');
  check('清空后计数 0', (await count.textContent()).trim() === '0', await count.textContent());
  await input.fill('abc');
  check('输入 abc 后计数 3', (await count.textContent()).trim() === '3', await count.textContent());
  await input.fill('x'.repeat(50));
  const truncatedLen = (await input.inputValue()).length;
  check('maxlength 40 截断(输入 50 → 值 40)', truncatedLen === 40, truncatedLen);
  check('截断后计数 40', (await count.textContent()).trim() === '40', await count.textContent());

  // ---- 空值校验:清空点确定 → warning toast + modal 仍开 ----
  await input.fill('');
  await modal.locator('.js-rename-confirm').click();
  await page.waitForTimeout(300);
  const toastText = (await page.locator('#msg-text').textContent()).trim();
  const stillOpen = await modal.evaluate(el => el.classList.contains('show'));
  check('空值校验:warning toast「请输入模板名称」', toastText.includes('请输入模板名称'), toastText);
  check('空值校验:modal 未关闭', stillOpen);

  // ---- 取消关闭 ----
  await modal.locator('.js-rename-cancel').click();
  await page.waitForTimeout(400);
  check('取消:modal 关闭', !(await modal.evaluate(el => el.classList.contains('show'))));

  // ---- 遮罩关闭 ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(400);
  await mask.click({ position: { x: 10, y: 10 } });
  await page.waitForTimeout(400);
  check('遮罩:点击关闭', !(await modal.evaluate(el => el.classList.contains('show'))));

  // ---- Esc 关闭 ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(400);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('Esc:关闭', !(await modal.evaluate(el => el.classList.contains('show'))));

  // ---- ✕ 关闭 ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(400);
  await modal.locator('.modal-close').click();
  await page.waitForTimeout(400);
  check('✕:关闭', !(await modal.evaluate(el => el.classList.contains('show'))));

  // ---- 确定改名:写回列表 + toast + 行内立即更新 ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(400);
  await input.fill('HTAP 默认模板(改名)');
  await modal.locator('.js-rename-confirm').click();
  await page.waitForTimeout(500);
  const renamed = (await pane.locator('.cell-cluster .name').first().textContent()).trim();
  const toastAfter = (await page.locator('#msg-text').textContent()).trim();
  const closedAfter = !(await modal.evaluate(el => el.classList.contains('show')));
  const totalUnchanged = (await pane.locator('.js-param-total').textContent()).trim();
  check('确定:modal 关闭', closedAfter);
  check('确定:列表行名称已更新', renamed === 'HTAP 默认模板(改名)', renamed);
  check('确定:toast「修改成功」', toastAfter.includes('修改成功'), toastAfter);
  check('确定:总条数不变(改名非新增)', totalUnchanged === '4', totalUnchanged);

  // ---- 截图(打开态,含遮罩+列表背景) ----
  await pane.locator('.cell-cluster-edit').first().click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: __dirname + '/param-rename-modal.png' });

  await browser.close();
  console.log('\n==== RESULT: ' + pass + ' pass / ' + fail + ' fail ====');
  process.exit(fail ? 1 : 0);
})();

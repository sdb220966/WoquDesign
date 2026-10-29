/* 临时验证脚本:新建模板抽屉(Figma 226-18821)
   截图 + 断言:开合动画 / 宽度 / 表单字段 / 参数表行列与内嵌控件 / 添加·删除行 /
   重置 / Esc 关闭 / 空名称校验 / 确定写入列表 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE:', m.text()); });

  await page.goto('file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/cluster-list.html');
  await page.waitForTimeout(1500);
  await page.click('.tab-item[data-tab="params"]');
  await page.waitForTimeout(600);

  const pane = page.locator('.tab-pane[data-tab="params"]');
  const totalBefore = (await pane.locator('.js-param-total').textContent()).trim();

  // 关闭态:右滑入 → 初始完全在右侧屏外(translateX(100%)),不遮挡页面
  const drawer0 = page.locator('#param-create-drawer');
  const closedTransform = await drawer0.evaluate(el => getComputedStyle(el).transform);
  const closedVisibility = await drawer0.evaluate(el => getComputedStyle(el).visibility);
  const closedLeft = await drawer0.evaluate(el => Math.round(el.getBoundingClientRect().left));

  // 打开抽屉(transition .3s,断言前等 500ms — HANDOFF 陷阱 8)
  await pane.locator('.js-param-create').click();
  await page.waitForTimeout(500);
  const drawer = page.locator('#param-create-drawer');

  const drawerOpen = await drawer.evaluate(el => el.classList.contains('open'));
  const drawerWidth = await drawer.evaluate(el => el.getBoundingClientRect().width);
  const drawerRight = await drawer.evaluate(el => el.getBoundingClientRect().right);
  const drawerTransform = await drawer.evaluate(el => getComputedStyle(el).transform);
  const drawerTransition = await drawer.evaluate(el => getComputedStyle(el).transitionDuration);
  const maskVisible = await page.locator('#param-create-mask').evaluate(el => getComputedStyle(el).opacity === '1');
  const maskBg = await page.locator('#param-create-mask').evaluate(el => getComputedStyle(el).backgroundColor);
  const title = (await drawer.locator('.drawer-title').textContent()).trim();
  // 参考页采纳项:标题 600 / 关闭 16px in 24×24 热区(标题 x=56)/ 添加行圆角 6(12 号 §3.2/§3.5)
  const titleWeight = await drawer.locator('.drawer-title').evaluate(el => getComputedStyle(el).fontWeight);
  const titleOffsetX = await drawer.evaluate(el => Math.round(el.querySelector('.drawer-title').getBoundingClientRect().x - el.getBoundingClientRect().x));
  const closeBox = await drawer.locator('.drawer-close').evaluate(el => {
    const r = el.getBoundingClientRect();
    const svg = el.querySelector('svg');
    return { box: Math.round(r.width) + 'x' + Math.round(r.height), svg: svg ? Math.round(svg.getBoundingClientRect().width) : null };
  });
  const addRadius = await drawer.locator('.js-drawer-add-param').evaluate(el => getComputedStyle(el).borderRadius);
  // 打开时锁 html 滚动(双滚动条修复):背景横溢(params 表 min-width)不再连锁出纵条
  const htmlScrollLocked = await page.evaluate(() => document.documentElement.style.overflow === 'hidden');
  const htmlBarsGone = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    return { overflow: cs.overflow, vGone: !(document.documentElement.scrollHeight > document.documentElement.clientHeight + 1), hGone: !(document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) };
  });
  // 独立滚动面板(12 号 §4.1,与参考页一致):fixed 面板、内容溢出在 body 内滚、页面不动
  const panelState = await drawer.evaluate(el => ({
    position: getComputedStyle(el).position,
    heightEqualsViewport: Math.round(el.getBoundingClientRect().height) === innerHeight,
    bodyOverflowY: getComputedStyle(el.querySelector('.drawer-body')).overflowY,
    bodyScrollbarW: getComputedStyle(el.querySelector('.drawer-body'), '::-webkit-scrollbar').width,
    tableScrollbarH: getComputedStyle(el.querySelector('.drawer-table-scroll'), '::-webkit-scrollbar').height
  }));
  // 矮视口 + 多行内容 → body 内滚:滚轮滚 body,页面文档不动
  await drawer.locator('.js-drawer-add-param').click();
  await drawer.locator('.js-drawer-add-param').click();
  await page.setViewportSize({ width: 800, height: 461 });
  await page.waitForTimeout(300);
  await page.mouse.move(400, 230);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(300);
  const panelScroll = await page.evaluate(() => {
    const body = document.querySelector('.drawer-body');
    return {
      bodyHasInnerScroll: body.scrollHeight > body.clientHeight + 1,
      bodyScrolledTop: Math.round(body.scrollTop),
      windowScrollY: Math.round(window.scrollY),
      drawerTop: Math.round(document.getElementById('param-create-drawer').getBoundingClientRect().top)
    };
  });
  await page.setViewportSize({ width: 1680, height: 1077 });
  await page.waitForTimeout(300);

  // 表单字段
  const namePlaceholder = await drawer.locator('.js-drawer-name').getAttribute('placeholder');
  const versionText = (await drawer.locator('.js-drawer-version .select-text').textContent()).trim();
  const clusterText = (await drawer.locator('.js-drawer-cluster .select-text').textContent()).trim();
  const descPlaceholder = await drawer.locator('.js-drawer-desc').getAttribute('placeholder');
  const labelCount = await drawer.locator('.drawer-label').count();

  // 参数表:8 列 / 3 行 / 内嵌控件宽(第一列 @1280 抽屉 ≈ 240×0.9355 表格实际宽度比例)/ 行高 38
  const thCount = await drawer.locator('.drawer-param-table th').count();
  const thTexts = await drawer.locator('.drawer-param-table th').allTextContents();
  const rowCount = await drawer.locator('.js-drawer-param-tbody tr').count();
  const firstSelectW = await drawer.locator('.js-drawer-param-tbody tr:first-child td:first-child .custom-select').evaluate(el => Math.round(el.getBoundingClientRect().width));
  // 行高 38 纯内容 + 1px 分割线在外 → tr rect = 39(行距 39,对齐设计稿)
  const rowH = await drawer.locator('.js-drawer-param-tbody tr:first-child').evaluate(el => el.getBoundingClientRect().height);
  const rowPitch = await drawer.locator('.js-drawer-param-tbody tr').evaluateAll(els => {
    if (els.length < 2) return null;
    const tops = els.slice(0, 2).map(r => r.getBoundingClientRect().top);
    return Math.round(tops[1] - tops[0]);
  });
  const theadH = await drawer.locator('.drawer-param-table thead tr').evaluate(el => el.getBoundingClientRect().height);
  const addBtnText = (await drawer.locator('.js-drawer-add-param').textContent()).trim();
  // 窗口化标准(参考页):全弹性收缩,表格 960 以下才出横滚
  const tableColW = await drawer.locator('.drawer-param-table th:first-child').evaluate(el => Math.round(el.getBoundingClientRect().width));
  // 表格内下拉:选项框移挂抽屉层(absolute)→ 不撑出表格滚动容器滚动条、不被裁剪、随 body 滚动对齐(12 号 §3.4)
  await drawer.locator('.js-drawer-param-tbody tr:first-child td:nth-child(7) .select-trigger').click();
  await page.waitForTimeout(200);
  const dropdownFixed = await drawer.locator('.js-drawer-param-tbody tr:first-child td:nth-child(7)').evaluate(el => {
    const cs = el.querySelector('.custom-select');
    const dd = cs._dd;
    const trig = cs.querySelector('.select-trigger').getBoundingClientRect();
    const ddR = dd.getBoundingClientRect();
    const scroller = document.querySelector('.drawer-table-scroll');
    return {
      attachedToBody: dd.parentElement.classList.contains('drawer-body'),
      hasFloatingClass: dd.classList.contains('select-dropdown-floating'),
      opaqueBg: getComputedStyle(dd).backgroundColor === 'rgb(255, 255, 255)',
      ddVisible: dd.offsetHeight > 0,
      leftAligned: Math.abs(ddR.left - trig.left) < 2,
      belowTrigger: ddR.top >= trig.bottom - 1 && ddR.top - trig.bottom < 8,
      widthMatch: Math.abs(ddR.width - trig.width) < 2,
      scrollerVOverflow: scroller.scrollHeight > scroller.clientHeight + 1
    };
  });
  // resize 跟随:打开状态下缩放视口 → 选项框位置/宽度与 trigger 同步(12 号 §3.4 Scroll 子规则)
  await page.setViewportSize({ width: 900, height: 461 });
  await page.waitForTimeout(250);
  const dropdownResized = await drawer.locator('.js-drawer-param-tbody tr:first-child td:nth-child(7)').evaluate(el => {
    const cs = el.querySelector('.custom-select');
    const dd = cs._dd;
    const t = cs.querySelector('.select-trigger').getBoundingClientRect();
    const d = dd.getBoundingClientRect();
    return {
      leftAligned: Math.abs(d.left - t.left) < 2,
      widthMatch: Math.abs(d.width - t.width) < 2,
      belowTrigger: d.top >= t.bottom - 1 && d.top - t.bottom < 8
    };
  });
  await page.setViewportSize({ width: 1680, height: 1077 });
  await page.waitForTimeout(250);
  await drawer.locator('.js-drawer-param-tbody tr:first-child td:nth-child(7) .select-trigger').click(); // 收起下拉
  await page.waitForTimeout(150);
  // 矮视口 + 最后一行:仍放正下方(不上翻),高度自适应内部滚动(12 号 §3.4)
  await page.setViewportSize({ width: 1298, height: 311 });
  await page.waitForTimeout(250);
  await drawer.locator('.js-drawer-param-tbody tr:last-child td:nth-child(3) .select-trigger').click();
  await page.waitForTimeout(200);
  const dropdownLastRowShort = await drawer.locator('.js-drawer-param-tbody tr:last-child td:nth-child(3)').evaluate(el => {
    const cs = el.querySelector('.custom-select');
    const dd = cs._dd;
    const t = cs.querySelector('.select-trigger').getBoundingClientRect();
    const d = dd.getBoundingClientRect();
    return {
      dy: +(d.top - t.bottom).toFixed(1),
      dx: +(d.left - t.left).toFixed(1),
      widthMatch: Math.abs(d.width - t.width) < 2,
      attachedToBody: dd.parentElement.classList.contains('drawer-body'),
      maxHeightApplied: !!dd.style.maxHeight
    };
  });
  await drawer.locator('.js-drawer-param-tbody tr:last-child td:nth-child(3) .select-trigger').click(); // 收起下拉
  await page.waitForTimeout(150);
  await page.setViewportSize({ width: 1680, height: 1077 });
  await page.waitForTimeout(250);

  // 名称图标交互:关抽屉后点 params 列表 meta 行复制图标 → clipboard + toast
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await pane.locator('tbody tr:first-child .cell-cluster-copy').click();
  await page.waitForTimeout(300);
  const copyIdToast = (await page.locator('#message-toast').textContent()).trim();
  // Primary 禁用三色(03 §2.2):重开抽屉,临时 disable 确定按钮,等过渡(.15s)完成后量三通道
  await pane.locator('.js-param-create').click();
  await page.waitForTimeout(400);
  const btnPrimaryDisabled = await page.evaluate(() => new Promise(res => {
    const btn = document.getElementById('param-create-drawer').querySelector('.js-drawer-confirm');
    btn.setAttribute('disabled', '');
    setTimeout(() => {
      const cs = getComputedStyle(btn);
      const o = { bg: cs.backgroundColor, border: cs.borderTopColor, color: cs.color };
      btn.removeAttribute('disabled');
      res(o);
    }, 400);
  }));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);

  // 窗口化:重开抽屉 → 缩视口,断言弹性收缩与滚动临界(参考页标准)
  await pane.locator('.js-param-create').click();
  await page.waitForTimeout(500);

  // 添加 → 4 行;删除 → 3 行
  await drawer.locator('.js-drawer-add-param').click();
  const rowsAfterAdd = await drawer.locator('.js-drawer-param-tbody tr').count();
  await drawer.locator('.js-drawer-param-tbody tr:last-child .js-drawer-param-delete').click();
  const rowsAfterDel = await drawer.locator('.js-drawer-param-tbody tr').count();

  // 下拉交互:版本选 4.3.0(选项框已移挂抽屉层,经 cs._dd 定位)→ 触发文字/值同步
  await drawer.locator('.js-drawer-version .select-trigger').click();
  await page.waitForTimeout(200);
  await drawer.locator('.js-drawer-version').evaluate(cs => {
    const dd = cs._dd || cs.querySelector('.select-dropdown');
    dd.querySelector('.select-option[data-value="4.3.0"]').click();
  });
  const versionAfterPick = (await drawer.locator('.js-drawer-version .select-text').textContent()).trim();

  await page.waitForTimeout(300);
  await page.screenshot({ path: 'param-drawer-open.png' });

  // Esc:先关下拉(无)→ 关抽屉;重开 → 重置(3 行 / 版本占位恢复)
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const closedByEsc = !(await drawer.evaluate(el => el.classList.contains('open')));
  const htmlScrollRestored = await page.evaluate(() => document.documentElement.style.overflow === '');
  await pane.locator('.js-param-create').click();
  await page.waitForTimeout(400);
  const rowsAfterReopen = await drawer.locator('.js-drawer-param-tbody tr').count();
  const versionAfterReopen = (await drawer.locator('.js-drawer-version .select-text').textContent()).trim();

  // 空名称确定 → warning toast,抽屉不关
  await drawer.locator('.js-drawer-confirm').click();
  await page.waitForTimeout(300);
  const toastOnEmpty = (await page.locator('#message-toast').textContent()).trim();
  const stillOpenOnEmpty = await drawer.evaluate(el => el.classList.contains('open'));

  // 填名称 + 确定 → 抽屉关,列表 +1,toast success
  await drawer.locator('.js-drawer-name').fill('测试模板A');
  await drawer.locator('.js-drawer-confirm').click();
  await page.waitForTimeout(500);
  const closedOnConfirm = !(await drawer.evaluate(el => el.classList.contains('open')));
  const totalAfter = (await pane.locator('.js-param-total').textContent()).trim();
  const newRowName = (await pane.locator('tbody tr:last-child .cell-cluster-name-row .name').textContent()).trim();
  const toastOnConfirm = (await page.locator('#message-toast').textContent()).trim();

  // 窗口化:重开抽屉 → 缩视口,断言弹性收缩与滚动临界(参考页标准)
  await pane.locator('.js-param-create').click();
  await page.waitForTimeout(500);
  const win = {};
  for (const w of [1680, 1280, 1024]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(400);
    win['w' + w] = await drawer.evaluate(el => {
      const body = el.querySelector('.drawer-body');
      const table = el.querySelector('.drawer-param-table');
      const th1 = table.querySelector('th');
      return {
        drawerW: Math.round(el.getBoundingClientRect().width),
        bodyScrollX: body.scrollWidth > body.clientWidth + 1,
        tableW: Math.round(table.getBoundingClientRect().width),
        firstColW: Math.round(th1.getBoundingClientRect().width)
      };
    });
  }
  // 960 以下:表格保 min-width 960,横向滚动条在表格自身滚动容器上(不在 body)
  await page.setViewportSize({ width: 900, height: 800 });
  await page.waitForTimeout(400);
  win.w900 = await drawer.evaluate(el => {
    const body = el.querySelector('.drawer-body');
    const scroller = el.querySelector('.drawer-table-scroll');
    const table = el.querySelector('.drawer-param-table');
    // 滚动条规格断言(12 号 §3.7:10px / thumb N3)
    const bar = getComputedStyle(scroller, '::-webkit-scrollbar');
    const thumb = getComputedStyle(scroller, '::-webkit-scrollbar-thumb');
    return {
      tableW: Math.round(table.getBoundingClientRect().width),
      bodyScrollX: body.scrollWidth > body.clientWidth + 1,
      scrollerScrollX: scroller.scrollWidth > scroller.clientWidth + 1,
      scrollerOverflowX: getComputedStyle(scroller).overflowX,
      scrollbarH: bar.height,
      thumbRadius: thumb.borderRadius,
      thumbBg: thumb.backgroundColor
    };
  });
  await page.setViewportSize({ width: 1680, height: 1077 });

  console.log(JSON.stringify({
    closedTransform, closedVisibility, closedLeft,
    totalBefore, drawerOpen, drawerWidth, drawerRight, drawerTransform, drawerTransition, maskVisible, maskBg, title,
    titleWeight, titleOffsetX, closeBox, addRadius, dropdownFixed, dropdownResized, dropdownLastRowShort,
    copyIdToast, btnPrimaryDisabled,
    htmlScrollLocked, htmlBarsGone, htmlScrollRestored,
    panelState, panelScroll,
    namePlaceholder, versionText, clusterText, descPlaceholder, labelCount,
    thCount, thTexts: thTexts.map(t => t.trim()), rowCount, firstSelectW, rowH, rowPitch, theadH, addBtnText, tableColW,
    rowsAfterAdd, rowsAfterDel, versionAfterPick,
    closedByEsc, rowsAfterReopen, versionAfterReopen,
    toastOnEmpty, stillOpenOnEmpty,
    closedOnConfirm, totalAfter, newRowName, toastOnConfirm,
    win
  }, null, 2));
  await browser.close();
})();

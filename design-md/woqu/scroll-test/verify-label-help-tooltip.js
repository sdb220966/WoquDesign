/* 验证 label-help Tooltip(06 §7.3 尺寸/定位 + 09 §2.3 Fast 动画 + §6.4 延迟)
   覆盖:新建模板抽屉(模板名称/应用至集群)、修改密码 Modal(新密码)、翻转/隐藏路径 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const url = 'file:///' + path.resolve(__dirname, '../prototypes/odm/ob-cluster/param-template/param-template.html').replace(/\\/g, '/');   // part1 抽屉 tooltip 属 params 域(2026-11-04 tab 拆分)
  await page.goto(url);
  await page.waitForTimeout(1500); // IconPark bundle 加载

  const cs = sel => page.$eval(sel, el => {
    const s = getComputedStyle(el);
    return {
      padding: s.padding, fontSize: s.fontSize, lineHeight: s.lineHeight,
      borderRadius: s.borderRadius, maxWidth: s.maxWidth, zIndex: s.zIndex,
      tprop: s.transitionProperty, tdur: s.transitionDuration, teas: s.transitionTimingFunction,
      background: s.backgroundColor, color: s.color
    };
  });

  let fail = 0;
  const expect = (name, got, want) => {
    const ok = got === want;
    if (!ok) fail++;
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + ': ' + got + (ok ? '' : '  (want ' + want + ')'));
  };

  // ---- 1) 打开新建模板抽屉,hover「模板名称」帮助图标(本页即 params 域,无需切 tab) ----
  await page.click('.js-param-create');
  await page.waitForTimeout(500);
  const icon1 = '#param-create-drawer .drawer-label .label-help';
  const tip = '#label-help-tip';

  // 延迟验证:hover 后立即(<100ms)不可见
  await page.hover(icon1);
  await page.waitForTimeout(40);
  const earlyOpacity = await page.$eval(tip, el => getComputedStyle(el).opacity);
  expect('显示延迟 100ms 内 opacity 仍为 0', earlyOpacity, '0');

  // 显示后:尺寸/间距/层级按标准
  await page.waitForTimeout(450);
  const style = await cs(tip);
  expect('padding', style.padding, '6px 12px');
  expect('font-size', style.fontSize, '14px');
  expect('line-height', style.lineHeight, '22px');
  expect('border-radius', style.borderRadius, '6px');
  expect('max-width', style.maxWidth, '250px');
  expect('z-index', style.zIndex, '1200');
  expect('transition-property', style.tprop, 'opacity');
  expect('transition-duration(Fast)', style.tdur, '0.15s');
  expect('transition-timing(ease)', style.teas, 'ease');
  expect('background', style.background, 'rgb(255, 255, 255)');
  expect('color', style.color, 'rgb(19, 29, 48)');

  // 定位:气泡底缘距图标顶缘 8px、水平方向箭头对准图标中心
  const pos = await page.evaluate(([iconSel, tipSel]) => {
    const r = document.querySelector(iconSel).getBoundingClientRect();
    const t = document.querySelector(tipSel).getBoundingClientRect();
    return { gap: Math.round(r.top - t.bottom), iconCx: r.left + r.width / 2, tip: t };
  }, [icon1, tip]);
  expect('间距(气泡底缘距图标顶缘)', pos.gap, 8);
  expect('水平居中(箭头随图标)', Math.round(pos.tip.x + pos.tip.width / 2) === Math.round(pos.iconCx), true);

  // 箭头可见
  const arrow = await page.$eval(tip, el => getComputedStyle(el, '::after').content);
  expect('箭头已渲染', arrow, '""');

  await page.screenshot({ path: path.join(__dirname, 'tooltip-drawer.png') });

  // 文案正确
  const text1 = await page.$eval(tip, el => el.textContent);
  expect('文案(data-tip)', text1, '模板名称将展示在模板列表中,便于识别与选择');

  // ---- 2) mouseleave 立即隐藏 ----
  await page.mouse.move(400, 300);
  await page.waitForTimeout(30);
  const hideOpacity = await page.$eval(tip, el => getComputedStyle(el).opacity);
  console.log('INFO  移开后 opacity(淡出中,应为 <1):' + hideOpacity);
  await page.waitForTimeout(250);
  const goneOpacity = await page.$eval(tip, el => getComputedStyle(el).opacity);
  expect('移开后最终隐藏', goneOpacity, '0');

  // ---- 3) Modal:新密码帮助图标(pwd-modal 属 list 域,跳转集群列表页) ----
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await page.goto(url.replace('param-template/param-template.html', 'cluster-list/cluster-list.html'));
  await page.waitForTimeout(1500);
  await page.click('.data-table tbody tr .btn-text[data-row-action="pwd"]');
  await page.waitForTimeout(400);
  const icon2 = '#pwd-modal .label-help';
  await page.hover(icon2);
  await page.waitForTimeout(450);
  const modalTipVisible = await page.$eval(tip, el => getComputedStyle(el).opacity);
  expect('Modal 内 tooltip 显示', modalTipVisible, '1');
  // z 1200 高于 Modal 1001(09 §3.2):tooltip pointer-events:none 会穿透命中测试,
  // 故直接比较两层 z-index 数值
  const zPair = await page.evaluate(([tipSel]) => ({
    tipZ: parseInt(getComputedStyle(document.querySelector(tipSel)).zIndex, 10),
    modalZ: parseInt(getComputedStyle(document.getElementById('pwd-modal')).zIndex, 10)
  }), [tip]);
  expect('z 1200 高于 Modal(1001)', zPair.tipZ > zPair.modalZ, true);
  await page.screenshot({ path: path.join(__dirname, 'tooltip-modal.png') });

  // ---- 4) 原生 title 已移除 ----
  const titleCount = await page.$$eval('.label-help[title]', els => els.length);
  expect('原生 title 已全部替换', titleCount, 0);

  console.log(fail ? '\n' + fail + ' FAIL' : '\nALL PASS');
  await browser.close();
  process.exit(fail ? 1 : 0);
})();

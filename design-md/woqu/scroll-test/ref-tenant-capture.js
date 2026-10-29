/* 抓取参考页交互:新建租户参数模板抽屉
   1) 动画帧序列(方向/时长) 2) 抽屉打开态 3) 窗口化滚动条标准
   凭据走环境变量 REF_PASS,不落盘。 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1680, height: 1077 } });
  const page = await ctx.newPage();

  // ---- 登录 ----
  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }
  console.log('LOGIN_OK');

  // ---- 目标页 ----
  await page.goto('http://10.10.210.169:18080/tenant?tab=parameterTemplate', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(4500);
  await page.screenshot({ path: 'ref-1-initial.png' });

  // 找「新建」按钮
  const btns = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('button, [role="button"], a').forEach(el => {
      const t = (el.textContent || '').trim();
      if (t && t.length <= 12 && /新建|创建/.test(t)) {
        const r = el.getBoundingClientRect();
        if (r.width > 0) out.push({ text: t, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) });
      }
    });
    return out;
  });
  console.log('CREATE_BUTTONS:', JSON.stringify(btns));
  if (!btns.length) { console.log('NO_CREATE_BUTTON'); await page.screenshot({ path: 'ref-debug-notab.png' }); await browser.close(); return; }

  // ---- 动画帧序列:点击后每 ~80ms 一帧 ----
  const clickX = btns[0].x + btns[0].w / 2, clickY = btns[0].y + btns[0].h / 2;
  const frames = [];
  await page.mouse.click(clickX, clickY);
  for (let i = 0; i < 12; i++) {
    await page.screenshot({ path: `ref-anim-${String(i).padStart(2, '0')}.png` });
    const drawerState = await page.evaluate(() => {
      const d = document.querySelector('.ant-drawer, [class*="drawer"]:not([class*="mask"]), [class*="Drawer"]');
      if (!d) return null;
      const r = d.getBoundingClientRect();
      const cs = getComputedStyle(d);
      return { cls: d.className.toString().slice(0, 120), x: Math.round(r.x), w: Math.round(r.width), transform: cs.transform, transition: cs.transition };
    });
    frames.push({ i, drawerState });
  }
  console.log('FRAMES:', JSON.stringify(frames.filter(f => f.drawerState), null, 1));

  await page.waitForTimeout(800);
  await page.screenshot({ path: 'ref-2-drawer.png' });

  // 抽屉打开态结构
  const openInfo = await page.evaluate(() => {
    const d = document.querySelector('.ant-drawer-content-wrapper, [class*="drawer"]');
    if (!d) return null;
    const r = d.getBoundingClientRect();
    const cs = getComputedStyle(d);
    const drawer = d.closest('.ant-drawer') || d;
    const dcs = getComputedStyle(drawer);
    const mask = drawer.querySelector('.ant-drawer-mask, [class*="mask"]');
    return {
      wrapper: { cls: d.className.toString().slice(0, 100), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), transition: cs.transition },
      drawerCls: drawer.className.toString().slice(0, 120),
      drawerPlacement: dcs.pointerEvents,
      maskBg: mask ? getComputedStyle(mask).backgroundColor : 'none',
      maskCls: mask ? mask.className.toString().slice(0, 80) : ''
    };
  });
  console.log('OPEN_INFO:', JSON.stringify(openInfo, null, 1));

  // ---- 窗口化:滚动条标准观察 ----
  const sizes = [[1280, 800], [1024, 768], [900, 700]];
  for (const [w, h] of sizes) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `ref-3-${w}.png` });
    const info = await page.evaluate(() => {
      // 抽屉容器链
      const wrapper = document.querySelector('.ant-drawer-content-wrapper');
      const body = document.querySelector('.ant-drawer-body');
      const wrap = document.querySelector('.ant-drawer-body .ant-table-content, .ant-drawer-body [class*="table"] div[class*="scroll"], .ant-drawer-body table')?.parentElement;
      const pick = el => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), overflowX: cs.overflowX, overflowY: cs.overflowY, scrollableX: el.scrollWidth > el.clientWidth + 1, scrollableY: el.scrollHeight > el.clientHeight + 1, clientW: el.clientWidth, scrollW: el.scrollWidth };
      };
      const inputs = Array.from(document.querySelectorAll('.ant-drawer-body input, .ant-drawer-body [class*="select"]')).slice(0, 4).map(i => ({ w: Math.round(i.getBoundingClientRect().width) }));
      return {
        wrapper: pick(wrapper),
        body: pick(body),
        tableArea: pick(wrap),
        inputWidths: inputs,
        vw: innerWidth
      };
    });
    console.log(`SIZE_${w}x${h}:`, JSON.stringify(info, null, 1));
  }

  await browser.close();
})();

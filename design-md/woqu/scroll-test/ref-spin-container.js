/* 临时脚本:实测 OCP 参考页 .ant-spin-container 的间距与尺寸
   http://10.10.210.169:18080/cluster/1000003/tenant/1000006/transaction */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 900 } });

  // ---- 登录(同 ref-tenant-capture.js 流程) ----
  await page.goto('http://10.10.210.169:18080/login', { timeout: 60000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) {
    console.log('LOGIN_FAILED');
    await page.screenshot({ path: 'ref-transaction-login.png' });
    await browser.close();
    return;
  }

  // ---- 目标页 ----
  await page.goto('http://10.10.210.169:18080/cluster/1000003/tenant/1000006/transaction', { timeout: 60000, waitUntil: 'domcontentloaded' }).catch(() => {});
  try {
    await page.waitForSelector('.ant-spin-container', { timeout: 30000 });
  } catch (e) {
    console.log(JSON.stringify({ error: 'no .ant-spin-container found', title: await page.title(), url: page.url() }));
    await page.screenshot({ path: 'ref-transaction-page.png' });
    await browser.close();
    return;
  }
  await page.waitForTimeout(3000); // 等数据渲染完

  const data = await page.evaluate(() => {
    const px = v => parseFloat(v);
    const pick = el => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        cls: el.className && el.className.baseVal !== undefined ? el.className.baseVal : String(el.className),
        tag: el.tagName.toLowerCase(),
        rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
        padding: cs.padding, margin: cs.margin,
        width: cs.width, minWidth: cs.minWidth, maxWidth: cs.maxWidth,
        overflow: cs.overflow + ' / ' + cs.overflowX + ' / ' + cs.overflowY,
        display: cs.display, position: cs.position,
        fontSize: cs.fontSize, lineHeight: cs.lineHeight, color: cs.color, background: cs.backgroundColor
      };
    };

    const out = { containers: [] };
    document.querySelectorAll('.ant-spin-container').forEach((el, i) => {
      const item = { index: i, self: pick(el) };
      // 向上三层 + 向下首层关键子元素
      item.parent = pick(el.parentElement);
      item.grandparent = pick(el.parentElement && el.parentElement.parentElement);
      item.greatGrandparent = pick(el.parentElement && el.parentElement.parentElement && el.parentElement.parentElement.parentElement);
      // 首个/末个元素子节点(看内容起点间距)
      const kids = Array.from(el.children).filter(k => k.getBoundingClientRect().height > 0);
      item.firstChild = kids[0] ? { cls: String(kids[0].className).slice(0, 80), rect: (() => { const r = kids[0].getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(), padding: getComputedStyle(kids[0]).padding, margin: getComputedStyle(kids[0]).margin } : null;
      // 相对父容器的内缩(spacing 语义)
      const pr = el.parentElement.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      item.insetFromParent = { left: Math.round(r.x - pr.x), top: Math.round(r.y - pr.y), right: Math.round(pr.right - r.right), bottom: Math.round(pr.bottom - r.bottom) };
      out.containers.push(item);
    });

    // 页面整体布局上下文:body / 布局根
    out.body = pick(document.body);
    const layoutRoot = document.querySelector('.ant-layout, .ant-layout-content, [class*="layout"]');
    out.layoutRoot = layoutRoot ? pick(layoutRoot) : null;
    out.docHeight = document.documentElement.scrollHeight;
    return out;
  });

  console.log(JSON.stringify(data, null, 2));
  await page.screenshot({ path: 'ref-transaction-page.png', fullPage: true });
  await browser.close();
})();

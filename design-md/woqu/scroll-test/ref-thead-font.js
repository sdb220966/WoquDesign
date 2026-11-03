const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }
  await page.goto('http://10.10.210.169:18080/cluster?tab=list', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(6000);
  const d = await page.evaluate(() => {
    const pick = el => {
      const cs = getComputedStyle(el);
      return {
        fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight, color: cs.color, letterSpacing: cs.letterSpacing,
        fontStyle: cs.fontStyle
      };
    };
    const thead = document.querySelector('.ant-table-thead');
    const th = document.querySelector('.ant-table-thead th');
    const title = document.querySelector('.ant-page-header-heading-title');
    const bodyCell = document.querySelector('.ant-table-tbody td.ant-table-cell');
    return {
      thead: thead ? pick(thead) : null,
      th: th ? pick(th) : null,
      firstThText: th ? th.textContent.trim().slice(0, 12) : null,
      bodyCellFont: bodyCell ? pick(bodyCell) : null,
      pageTitle: title ? pick(title) : null,
      htmlFont: pick(document.documentElement).fontFamily,
      bodyFont: pick(document.body).fontFamily
    };
  });
  console.log(JSON.stringify(d, null, 1));
  await browser.close();
})();

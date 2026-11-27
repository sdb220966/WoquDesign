/* 会话复用 + 失效自愈验证:用已存 storageState 免登录打开目标页。
   若被踢回登录页 → 用环境变量自动重登并刷新 session 文件(自愈路径同测)。 */
const { chromium } = require('playwright');
const fs = require('fs');

const SESSION = 'prod-session.json';

async function openWithSession(targetUrl) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1680, height: 1077 },
    storageState: fs.existsSync(SESSION) ? SESSION : undefined
  });
  const page = await ctx.newPage();
  await page.goto(targetUrl, { timeout: 15000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);

  if (page.url().includes('/login')) {
    console.log('SESSION_EXPIRED -> 自动重登(自愈)');
    await page.fill('#username', 'admin');
    await page.fill('#password', process.env.PROD_PASS || '');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    if (page.url().includes('login')) { console.log('RELOGIN_FAILED'); await browser.close(); return null; }
    await ctx.storageState({ path: SESSION });
    console.log('RELOGIN_OK -> session 文件已刷新');
    await page.goto(targetUrl, { timeout: 15000, waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(2500);
  } else {
    console.log('SESSION_REUSED 免登录成功');
  }
  return { browser, ctx, page };
}

(async () => {
  const r = await openWithSession('http://10.10.210.67:21080/#/hub/ob-overview');
  if (!r) return;
  console.log('FINAL_URL:', r.page.url());
  await r.page.screenshot({ path: 'prod-session-check.png' });
  await r.browser.close();
})();

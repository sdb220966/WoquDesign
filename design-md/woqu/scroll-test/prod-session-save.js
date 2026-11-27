/* 会话持久化探测:登录一次 → 保存 storageState → 输出 cookie TTL 与 token 存放位置
   凭据走环境变量 PROD_PASS,session 文件含 token,须 gitignore */
const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1680, height: 1077 } });
  const page = await ctx.newPage();

  await page.goto('http://10.10.210.67:21080/#/login', { timeout: 15000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  await page.fill('#username', 'admin');
  await page.fill('#password', process.env.PROD_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }

  await ctx.storageState({ path: 'prod-session.json' });
  console.log('SESSION_SAVED prod-session.json', fs.existsSync('prod-session.json') ? `(${fs.statSync('prod-session.json').size}B)` : '');

  const cookies = await ctx.cookies();
  cookies.forEach(c => console.log('COOKIE:', c.name, '| expires:', c.expires === -1 ? 'session(浏览器关闭即失效)' : new Date(c.expires * 1000).toISOString(), '| httpOnly:', c.httpOnly));

  const storage = await page.evaluate(() => ({
    localKeys: Object.keys(localStorage),
    sessionKeys: Object.keys(sessionStorage),
    tokenSample: (localStorage.getItem('token') || localStorage.getItem('access_token') || '').slice(0, 24)
  }));
  console.log('STORAGE:', JSON.stringify(storage));
  await browser.close();
})();

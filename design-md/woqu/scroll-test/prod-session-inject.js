/* 方案验证:sessionStorage 注入(绕过守卫)+ AuthCookie 活动续期探测
   1) 登录 → 存 storageState + sessionStorage 快照
   2) 新 context 注入二者 → 看能否免登录
   3) 活动 10 分钟级间隔两次读 AuthCookie expiry,看是否滑动续期 */
const { chromium } = require('playwright');
const fs = require('fs');

const SESSION = 'prod-session.json';
const SSJSON = 'prod-sessionstorage.json';

(async () => {
  // ---- 1) 登录并存双快照 ----
  const b1 = await chromium.launch();
  const c1 = await b1.newContext({ viewport: { width: 1680, height: 1077 } });
  const p1 = await c1.newPage();
  await p1.goto('http://10.10.210.67:21080/#/login', { timeout: 15000, waitUntil: 'domcontentloaded' });
  await p1.waitForTimeout(1500);
  await p1.fill('#username', 'admin');
  await p1.fill('#password', process.env.PROD_PASS || '');
  await p1.click('button[type="submit"]');
  await p1.waitForTimeout(3000);
  if (p1.url().includes('login')) { console.log('LOGIN_FAILED'); await b1.close(); return; }
  await c1.storageState({ path: SESSION });
  const ss = await p1.evaluate(() => JSON.stringify(sessionStorage));
  fs.writeFileSync(SSJSON, ss);
  console.log('SAVED: storageState + sessionStorage', ss.length, 'B');

  const cookieOf = async ctx => {
    const c = (await ctx.cookies()).find(x => x.name === 'AuthCookie');
    return c ? `AuthCookie expires ${new Date(c.expires * 1000).toISOString()}` : 'no AuthCookie';
  };
  console.log('T0:', await cookieOf(c1));

  // ---- 2) 新 context:storageState + sessionStorage 注入 ----
  const b2 = await chromium.launch();
  const c2 = await b2.newContext({
    viewport: { width: 1680, height: 1077 },
    storageState: fs.existsSync(SESSION) ? SESSION : undefined
  });
  const inject = fs.readFileSync(SSJSON, 'utf8');
  await c2.addInitScript(data => { try { const o = JSON.parse(data); for (const k in o) sessionStorage.setItem(k, o[k]); } catch (e) {} }, inject);
  const p2 = await c2.newPage();
  await p2.goto('http://10.10.210.67:21080/#/hub/ob-overview', { timeout: 15000, waitUntil: 'domcontentloaded' });
  await p2.waitForTimeout(2500);
  console.log('INJECT_TEST_URL:', p2.url(), p2.url().includes('login') ? '-> 注入无效,仍被踢' : '-> 注入成功,免登录 ✓');

  // ---- 3) 活动 30s 后看 cookie 是否滑动续期 ----
  await p2.waitForTimeout(30000);
  await p2.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
  await p2.waitForTimeout(2000);
  console.log('T+35s:', await cookieOf(c2));

  await b2.close();
  await b1.close();
})();

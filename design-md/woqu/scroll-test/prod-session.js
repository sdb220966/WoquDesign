/* 产品采集共享入口:免登录会话(双快照复用)+ 失效自愈重登
   用法:
     const { openWithSession } = require('./prod-session');
     const s = await openWithSession('http://10.10.210.67:21080/#/hub/...');
     // s.page 采集;结束 await s.browser.close();
   机制(2026-11-26 实测):
     - 路由守卫读 sessionStorage.__ACCESS_TOKEN__,storageState 不含 sessionStorage
       → 双快照:prod-session.json(cookie+localStorage)+ prod-sessionstorage.json
     - AuthCookie 30min 滑动续期,持续活动不过期
     - 被踢回 login → PROD_PASS 环境变量重登 → 刷新双快照
   两个快照文件含凭据/token,已 gitignore,勿入库勿外传。 */
const { chromium } = require('playwright');
const fs = require('fs');

const SESSION = __dirname + '/prod-session.json';
const SSJSON = __dirname + '/prod-sessionstorage.json';
const LOGIN_URL = 'http://10.10.210.67:21080/#/login';

async function openWithSession(targetUrl, { viewport = { width: 1680, height: 1077 } } = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport,
    storageState: fs.existsSync(SESSION) ? SESSION : undefined
  });
  if (fs.existsSync(SSJSON)) {
    const inject = fs.readFileSync(SSJSON, 'utf8');
    await ctx.addInitScript(data => {
      try { const o = JSON.parse(data); for (const k in o) sessionStorage.setItem(k, o[k]); } catch (e) {}
    }, inject);
  }
  const page = await ctx.newPage();
  await page.goto(targetUrl, { timeout: 15000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);

  if (page.url().includes('/login')) {
    console.log('[prod-session] 被踢回登录页 -> 自愈重登');
    await page.fill('#username', process.env.PROD_USER || 'admin');
    await page.fill('#password', process.env.PROD_PASS || '');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    if (page.url().includes('login')) { await browser.close(); throw new Error('RELOGIN_FAILED: 检查 PROD_PASS'); }
    await ctx.storageState({ path: SESSION });
    await page.evaluate(() => JSON.stringify(sessionStorage))
      .then(ss => fs.writeFileSync(SSJSON, ss));
    console.log('[prod-session] 重登成功,双快照已刷新');
    await page.goto(targetUrl, { timeout: 15000, waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(2500);
    if (page.url().includes('/login')) { await browser.close(); throw new Error('RELOGIN_OK_BUT_STILL_REDIRECTED'); }
  }
  return { browser, ctx, page };
}

// 采集脚本尾部统一调用:被踢回登录则返回 true(该页数据作废,由循环层重试)
async function ensureStillAuthed(page) {
  return !(await page.evaluate(() => location.hash)).includes('/login');
}

module.exports = { openWithSession, ensureStillAuthed, LOGIN_URL };

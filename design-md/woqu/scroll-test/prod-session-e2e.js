/* 共享模块端到端验证:双快照复用 → 顺序访问 3 页(无重登) */
const { openWithSession, ensureStillAuthed } = require('./prod-session');

(async () => {
  const pages = [
    'http://10.10.210.67:21080/#/hub/ob-overview',
    'http://10.10.210.67:21080/#/hub/cluster-db/instance/list',
    'http://10.10.210.67:21080/#/hub/cluster-db/parameter-template/list/oceanbase-cluster'
  ];
  const s = await openWithSession(pages[0]);
  console.log('P1:', s.page.url(), await ensureStillAuthed(s.page) ? 'AUTHED' : 'KICKED');
  for (const u of pages.slice(1)) {
    await s.page.goto(u, { waitUntil: 'domcontentloaded' }).catch(() => {});
    await s.page.waitForTimeout(2500);
    console.log('->', s.page.url(), await ensureStillAuthed(s.page) ? 'AUTHED' : 'KICKED');
  }
  await s.browser.close();
})();

const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));
  await page.goto('file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/cluster-list.html');
  await page.waitForTimeout(1500);
  await page.click('.tab-item[data-tab="list"]');
  await page.waitForTimeout(400);
  const pre = await page.evaluate(() => typeof pwdModalApi + ' / ' + JSON.stringify(pwdModalApi));
  console.log('PRE pwdModalApi:', pre);
  await page.locator('.tab-pane[data-tab="list"] tbody tr:first-child .btn-text[data-row-action="pwd"]').click();
  await page.waitForTimeout(400);
  const post = await page.evaluate(() => {
    const m = document.getElementById('pwd-modal');
    return { cls: m.className, show: m.classList.contains('show'), opacity: getComputedStyle(m).opacity, api: typeof pwdModalApi };
  });
  console.log('POST:', JSON.stringify(post, null, 1));
  await browser.close();
})();

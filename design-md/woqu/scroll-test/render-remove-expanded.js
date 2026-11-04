/* 临时脚本:展开内部滚动容器,截全页渲染图(供与设计稿 414-16114 对比) */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });
  await page.goto('file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.addStyleTag({ content: '.app{height:auto!important;grid-template-rows:48px auto!important}.app-sidebar{overflow:visible!important}.app-content{overflow:visible!important}' });
  await page.waitForTimeout(1500);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: 'remove-cluster-expanded.png', fullPage: true });
  console.log(JSON.stringify({ height: h }));
  await browser.close();
})();

/* 临时脚本:实测 cluster-list 树形主表 + remove-cluster 主机列表的实际行高 */
const { chromium } = require('playwright');

const BASE = 'file:///C:/Users/woqutech/Desktop/Stitch/awesome-design-md-add-issue-template/design-md/woqu';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });

  // ---- cluster-list 树形主表 ----
  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/cluster-list.html');
  await page.waitForTimeout(1500);
  const tree = await page.evaluate(() => {
    const pane = document.querySelector('.tab-pane[data-tab="list"]');
    const th = pane.querySelector('.data-table thead th');
    const parentRow = pane.querySelector('.data-table > tbody > tr');
    const nameTd = parentRow.querySelector('td:nth-child(3)');
    const cs = getComputedStyle(nameTd);
    return {
      theadH: Math.round(th.getBoundingClientRect().height),
      thBox: getComputedStyle(th).boxSizing,
      parentRowH: Math.round(parentRow.getBoundingClientRect().height),
      nameTdPad: cs.padding,
      nameTdBox: cs.boxSizing,
      nameRowH: Math.round(parentRow.querySelector('.cell-cluster-name-row').getBoundingClientRect().height),
      metaRowH: Math.round(parentRow.querySelector('.cell-cluster-meta-row') ? parentRow.querySelector('.cell-cluster-meta-row').getBoundingClientRect().height : -1)
    };
  });

  // ---- remove-cluster 主机列表 ----
  await page.goto(BASE + '/prototypes/odm/ob-cluster/cluster-list/remove-cluster.html');
  await page.waitForTimeout(1200);
  const host = await page.evaluate(() => {
    const th = document.querySelector('.host-table thead th');
    const td = document.querySelector('.host-table tbody td'); // 第一行第一格(无 tag)
    const tagTd = document.querySelector('.host-table tbody tr:first-child td:nth-child(3)'); // tag 格
    const tag = document.querySelector('.ip-tag');
    return {
      theadH: Math.round(th.getBoundingClientRect().height),
      thBox: getComputedStyle(th).boxSizing,
      plainTdH: Math.round(td.getBoundingClientRect().height),
      tagTdH: Math.round(tagTd.getBoundingClientRect().height),
      tagH: Math.round(tag.getBoundingClientRect().height),
      tdPad: getComputedStyle(td).padding,
      tdLineHeight: getComputedStyle(td).lineHeight
    };
  });

  console.log(JSON.stringify({ tree, host }, null, 2));
  await browser.close();
})();

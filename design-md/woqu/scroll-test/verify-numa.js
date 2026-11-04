/* NUMA 绑定配置步骤(04)实现验证 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file:///' + path.resolve('..').split(path.sep).join('/') + '/prototypes/odm/ob-cluster/cluster-list/create-cluster.html');
  await page.waitForTimeout(900);

  const ok = (name, cond) => console.log((cond ? 'PASS ' : 'FAIL ') + name);
  // 前进 3 次到第 4 步
  for (let i = 0; i < 3; i++) await page.locator('.js-step-next').click();
  await page.waitForTimeout(300);
  ok('当前在第 4 步', await page.locator('.step-pane.active').getAttribute('data-step') === '3');
  ok('上一步按钮文案=上一步且无 char-2', (await page.locator('.js-step-prev').textContent()).trim() === '上一步'
     && !(await page.locator('.js-step-prev').evaluate(el => el.classList.contains('char-2'))));

  // 卡片头
  const pane = page.locator('.step-pane[data-step="3"]');
  ok('卡片标题=NUMA绑定设置', (await pane.locator('.cf-title').textContent()).trim() === 'NUMA绑定设置');
  ok('（可选）标注存在', await pane.locator('.cf-optional').count() === 1);
  ok('启用文案=启用NUMA绑定：(全角冒号,纠正MUNA笔误)', (await pane.locator('.numa-enable .onm-enable-label').textContent()) === '启用NUMA绑定：');

  // 开关
  const sw = pane.locator('.cf-switch').first();
  ok('开关初始开', await sw.evaluate(el => el.classList.contains('on')));
  await sw.click();
  ok('开关可切换', await sw.evaluate(el => !el.classList.contains('on')));
  await sw.click();

  // 两个主机组
  ok('2 个主机组', await pane.locator('.numa-host-group').count() === 2);
  ok('组标题 主机：com41 / com42', (await pane.locator('.numa-host-name').nth(0).textContent()) === '主机：com41'
     && (await pane.locator('.numa-host-name').nth(1).textContent()) === '主机：com42');
  ok('拓扑链接 ×2 主色', await pane.locator('.numa-topo-link').count() === 2
     && await pane.locator('.numa-topo-link').first().evaluate(el => getComputedStyle(el).color === 'rgb(0, 90, 255)'));

  // 表格结构
  ok('2 个表格', await pane.locator('.numa-table').count() === 2);
  ok('表头三列', await pane.locator('.numa-table thead th').count() === 6);
  ok('帮助图标(cf-tip) ×2', await pane.locator('.numa-table thead .cf-tip').count() === 2);
  ok('无原生 select', await page.locator('.step-pane[data-step="3"] select.cf-select').count() === 0);
  ok('custom-select ×2 已转换', await pane.locator('.cf-custom-select').count() === 2);
  ok('NUMA 节点默认值 0', (await pane.locator('.cf-custom-select').first().locator('.select-text').textContent()) === '0');

  // 下拉开合
  await pane.locator('.cf-custom-select .select-trigger').first().click();
  ok('下拉可展开', await pane.locator('.cf-custom-select.open').count() === 1);
  await pane.locator('.cf-custom-select').first().locator('.select-option').nth(1).click();
  ok('选中后收起', await pane.locator('.cf-custom-select.open').count() === 0);

  // 尺寸量测(第一行)
  const m = await pane.locator('.numa-table tbody tr').first().evaluate(tr => {
    const tds = tr.querySelectorAll('td');
    const table = tr.closest('.numa-table');
    const sel = tr.querySelector('.cf-custom-select .select-trigger');
    return {
      rowH: tr.getBoundingClientRect().height,
      tableW: table.getBoundingClientRect().width,
      c1x: tds[0].getBoundingClientRect().left,
      c2x: tds[1].getBoundingClientRect().left,
      c3x: tds[2].getBoundingClientRect().left,
      selW: sel ? sel.getBoundingClientRect().width : -1,
      selH: sel ? sel.getBoundingClientRect().height : -1,
      pathOverflow: getComputedStyle(tds[1]).textOverflow
    };
  });
  ok(`行高≈38 (实测 ${m.rowH})`, Math.abs(m.rowH - 38) <= 1.5);
  ok(`表格宽≈840 (实测 ${m.tableW})`, Math.abs(m.tableW - 840) <= 1);
  ok(`列起点 ≈16/276/636 (实测 ${Math.round(m.c1x - (m.c3x - m.c3x))}/${Math.round(m.c2x - m.c1x + 16) + 0}/${Math.round(m.c3x - m.c1x)})`,
     Math.abs((m.c2x - m.c1x) - 260) <= 2 && Math.abs((m.c3x - m.c1x) - 620) <= 2);
  ok(`下拉 184x32 (实测 ${m.selW}x${m.selH})`, Math.abs(m.selW - 184) <= 1 && Math.abs(m.selH - 32) <= 1);
  ok('启动路径列省略号截断', m.pathOverflow === 'ellipsis');

  await page.screenshot({ path: 'numa-step-result.png', fullPage: false });
  console.log('截图: scroll-test/numa-step-result.png');
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'JS errors: none');
  await browser.close();
})();

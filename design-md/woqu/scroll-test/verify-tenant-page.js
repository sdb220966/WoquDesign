/* 10 List Page 验证:ob-tenant.html(OB 租户列表页,树形集群父行 + 租户子表)
   覆盖:壳层标题/侧栏高亮 / tab×2 与 filter-bar-title 同步 / 列清单与排序 /
   数据 12+19 / 行高 46 / 集群下拉(即选即过滤) / 状态筛选(确定即提交) / 波纹 /
   子表(租户 6 列,钉视口) / 更多菜单(修改密码 Modal) / 页面级操作 / 无原生 select
   注:filter-bar = 集群下拉 + Unit 规格管理(2026-11 调整);无独立查询按钮。 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const base = 'file:///' + path.resolve('..').split(path.sep).join('/') + '/';
  await page.goto(base + 'prototypes/odm/ob-tenant/ob-tenant.html');
  await page.waitForTimeout(1000);

  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass, detail });
  const pane = page.locator('.tab-pane[data-tab="list"]');

  // 1. 页面标题 + 侧栏高亮(page-title = 选中菜单名,02 §2.4)
  const title = await page.locator('#page-title').textContent();
  check('标题=OB 租户', title.trim() === 'OB 租户', title.trim());
  const menuActive = await page.locator('.app-sidebar .menu-item.active').textContent();
  check('侧栏高亮=OB 租户', menuActive.includes('OB 租户'), menuActive.trim());

  // 2. tab×2 + filter-bar-title 同步(10 §3.2 / 05 §9.2)
  const tabs = await page.locator('.tab-item').allTextContents();
  check('tab=租户列表|租户参数模板', tabs.length === 2 && tabs[0].trim() === '租户列表' && tabs[1].trim() === '租户参数模板', tabs.join(' | '));
  const fbt = await pane.locator('.filter-bar-title').textContent();
  check('filter-bar-title=租户列表', fbt.trim() === '租户列表', fbt.trim());

  // 3. 列头清单(展开列不计数):OB集群/架构/数据库版本/所属一体机/操作(状态列已移除)
  const heads = await pane.locator('.data-table thead th').allTextContents();
  const want = ['', 'OB集群', '架构', '数据库版本', '所属一体机', '操作'];
  check('列头=预期 6 列', heads.length === 6 && heads.every((h, i) => h.trim() === want[i]), JSON.stringify(heads));
  const statusTh = await pane.locator('thead th[data-col="status"], thead .th-filter').count();
  check('无状态列/列头筛选', statusTh === 0, String(statusTh));

  // 4. 默认无排序 + 首行样例(ob-prod-hz-01 / 三副本 / 4.3.3 LTS / Woqu-*)
  const sortCount = await pane.locator('.th-sort').count();
  const sortActive = await pane.locator('.th-sort.active').count();
  check('th-sort=3 且默认无排序', sortCount === 3 && sortActive === 0, `sort=${sortCount} active=${sortActive}`);
  const firstTds = await pane.locator('tbody tr.tree-parent').first().locator('td').allTextContents();
  check('首行=ob-prod-hz-01/三副本/4.3.3 LTS/Woqu-*',
    firstTds[1].trim() === 'ob-prod-hz-01' && firstTds[2].trim() === '三副本' &&
    firstTds[3].trim() === '4.3.3 LTS' && firstTds[4].trim().startsWith('Woqu-'),
    JSON.stringify(firstTds.map(t => t.trim())));

  // 5. 行高/表头 46px 纯内容 + 1px 分割线(06 §4.4 content-box → offsetHeight 47)
  const thH = await pane.locator('thead th').first().evaluate(el => el.offsetHeight);
  const trH = await pane.locator('tbody tr.tree-parent').first().evaluate(el => el.offsetHeight);
  check('表头/行高 46 纯内容(+1 线=47)', thH === 47 && trH === 47, `th=${thH} tr=${trH}`);

  // 6. 展开 → 租户子表(默认顺序首行=三副本集群 → 3 条租户;6 数据列+操作列「启动」)
  await pane.locator('tbody tr.tree-parent').first().locator('.tree-caret').click();
  await page.waitForTimeout(400);
  const subThs = await pane.locator('.tree-subtable thead th').allTextContents();
  const subWant = ['租户名称', '租户ID', '租户角色', '状态', '租户模式', '创建时间', '操作'];
  check('子表列头=6 数据列+操作', subThs.length === 7 && subThs.every((h, i) => h.trim() === subWant[i]), JSON.stringify(subThs));
  const subRows = await pane.locator('.tree-subtable tbody tr').count();
  check('三副本父行→3 条租户', subRows === 3, String(subRows));
  const firstTenant = await pane.locator('.tree-subtable tbody tr').first().locator('td').allTextContents();
  check('租户首行=主租户/状态点/模式',
    /^(mysql|oracle)_tenant_\d+$/.test(firstTenant[0].trim()) && firstTenant[2].trim() === '主租户'
    && ['运行中', '创建中', '异常'].includes(firstTenant[3].trim()) && ['MySQL', 'Oracle'].includes(firstTenant[4].trim()),
    JSON.stringify(firstTenant.map(t => t.trim())));
  // 子表行操作「启动」:每行 1 个,点击 toast 带租户名
  const startBtns = await pane.locator('.tree-subtable [data-sub-action="start"]').count();
  check('子表每行启动按钮', startBtns === 3, String(startBtns));
  const lastThPos = await pane.locator('.tree-subtable thead th').last().evaluate(el => getComputedStyle(el).position);
  check('子表操作列 sticky right', lastThPos === 'sticky', lastThPos);
  await pane.locator('.tree-subtable [data-sub-action="start"]').first().click();
  await page.waitForTimeout(300);
  const startToast = await page.locator('#msg-text').textContent();
  check('启动租户 toast', startToast.includes('已发起启动'), startToast.trim());
  // 子表钉视口(sticky pin,06 §4.9)
  const pinPos = await pane.locator('.tree-subtable-pin').first().evaluate(el => getComputedStyle(el).position);
  check('子表钉视口 sticky', pinPos === 'sticky', pinPos);
  // 收起
  await pane.locator('tbody tr.tree-parent').first().locator('.tree-caret').click();
  await page.waitForTimeout(200);

  // 7. 数据量:31 条(12 精选 + 19 生成)、4 页(10/页;cur=1 时页码 1/2/4+省略号)
  const total = await pane.locator('.js-page-total').textContent();
  const pageNums = await pane.locator('.js-page-numbers .page-btn').count();
  const lastBtn = await pane.locator('.js-page-numbers .page-btn').last().textContent();
  const parentRows = await pane.locator('tbody tr.tree-parent').count();
  check('总数=31', total.trim() === '31', total.trim());
  check('每页 10 行父行', parentRows === 10, String(parentRows));
  check('页码含末页 4', pageNums >= 3 && lastBtn.trim() === '4', `n=${pageNums} last=${lastBtn.trim()}`);

  // 8. 排序:架构 asc → 首行三副本;desc → 首行单机(点击切换)
  await pane.locator('.th-sort[data-sort="arch"]').click();
  await page.waitForTimeout(200);
  const archAsc = await pane.locator('tbody tr.tree-parent').first().locator('td[data-col="arch"]').textContent();
  await pane.locator('.th-sort[data-sort="arch"]').click();
  await page.waitForTimeout(200);
  const archDesc = await pane.locator('tbody tr.tree-parent').first().locator('td[data-col="arch"]').textContent();
  check('架构排序 asc→desc 生效', archAsc.trim() === '三副本' && archDesc.trim() === '单机',
    `asc=${archAsc.trim()} desc=${archDesc.trim()}`);

  // 10. 集群下拉(单选即选即过滤):test_create → 0 条空态;所有集群 → 31 条
  await pane.locator('.js-cluster-select .select-trigger').click();
  await page.waitForTimeout(200);
  const clusterOpen = await pane.locator('.js-cluster-select').evaluate(el => el.classList.contains('open'));
  const clusterOpts = await pane.locator('.js-cluster-select .select-option').allTextContents();
  check('集群下拉打开+选项', clusterOpen && clusterOpts.map(s => s.trim()).join('|') === '所有集群|test_create', clusterOpts.join('|'));
  await pane.locator('.js-cluster-select .select-option[data-value="test_create"]').click();
  await page.waitForTimeout(300);
  const totalTest = await pane.locator('.js-page-total').textContent();
  const emptyShown = await pane.locator('tbody .empty-state').count();
  check('选 test_create → 0 条空态', totalTest.trim() === '0' && emptyShown === 1, `total=${totalTest} empty=${emptyShown}`);
  await pane.locator('.js-cluster-select .select-trigger').click();
  await page.waitForTimeout(200);
  await pane.locator('.js-cluster-select .select-option[data-value=""]').click();
  await page.waitForTimeout(300);
  const totalAll = await pane.locator('.js-page-total').textContent();
  check('选 所有集群 → 恢复 31 条', totalAll.trim() === '31', totalAll.trim());

  // 9. 更多菜单:3 项 + 修改密码 Modal(行操作=同步租户|更多)
  await pane.locator('[data-row-action="more"]').first().click();
  await page.waitForTimeout(200);
  const menuItems = await page.locator('.tab-pane[data-tab="list"] .more-menu .more-menu-item').allTextContents();
  check('更多菜单=添加租户/从备份恢复租户/修改密码',
    menuItems.map(s => s.trim()).join('|') === '添加租户|从备份恢复租户|修改密码', menuItems.join('|'));
  await page.locator('.tab-pane[data-tab="list"] .more-menu .more-menu-item[data-action="pwd"]').click();
  await page.waitForTimeout(300);
  const modalShow = await page.locator('#pwd-modal').evaluate(el => el.classList.contains('show'));
  check('修改密码 Modal 打开', modalShow, String(modalShow));
  await page.locator('#pwd-modal .js-pwd-cancel').click();
  await page.waitForTimeout(200);

  // 12. 行操作:同步租户 toast
  await pane.locator('[data-row-action="sync"]').first().click();
  await page.waitForTimeout(300);
  const toastShow = await page.locator('#message-toast').evaluate(el => el.classList.contains('show'));
  const toastText = await page.locator('#msg-text').textContent();
  check('同步租户 toast', toastShow && toastText.includes('租户同步'), toastText.trim());

  // 13. 页面级操作:集群下拉 + Unit 规格管理(无创建集群/无列管理)
  const clusterSelect = await pane.locator('.js-cluster-select').count();
  const unitSpec = await pane.locator('.js-unit-spec').count();
  const create = await pane.locator('.js-create').count();
  const colManageBtn = await pane.locator('.js-col-manage').count();
  const searchInput = await pane.locator('.js-search').count();
  check('filter-bar=集群下拉+Unit规格管理(无搜索/创建集群/列管理)',
    clusterSelect === 1 && unitSpec === 1 && create === 0 && colManageBtn === 0 && searchInput === 0,
    `select=${clusterSelect} unitSpec=${unitSpec} create=${create} colmanage=${colManageBtn} search=${searchInput}`);
  await pane.locator('.js-unit-spec').click();
  await page.waitForTimeout(200);
  const unitToast = await page.locator('#msg-text').textContent();
  check('Unit 规格管理 toast', await page.locator('#message-toast').evaluate(el => el.classList.contains('show')) && unitToast.includes('Unit 规格管理'), unitToast.trim());

  // 14. 无原生 select(05 §5.1)
  const nativeSelects = await page.locator('select').count();
  check('无原生 select', nativeSelects === 0, String(nativeSelects));

  // 15. tab 切换:租户参数模板(filter-bar-title 同步 + 模板表 4 行)
  await page.locator('.tab-item[data-tab="params"]').click();
  await page.waitForTimeout(400);
  const paramsPane = page.locator('.tab-pane[data-tab="params"]');
  const pfbt = await paramsPane.locator('.filter-bar-title').textContent();
  const paramRows = await paramsPane.locator('tbody tr').count();
  check('params: title 同步 + 4 行模板', pfbt.trim() === '租户参数模板' && paramRows === 4, `${pfbt.trim()} rows=${paramRows}`);

  // 16. 横向溢出阴影:1600 视口内容区 < 1500 → 溢出,右阴影显示/左阴影隐藏
  await page.locator('.tab-item[data-tab="list"]').click();
  await page.waitForTimeout(400);
  const rightShadow = await pane.locator('.table-wrap-outer').evaluate(el => el.classList.contains('has-right-shadow'));
  const leftShadow = await pane.locator('.table-wrap-outer').evaluate(el => el.classList.contains('has-left-shadow'));
  check('溢出时右阴影显示/左阴影隐藏', rightShadow && !leftShadow, `right=${rightShadow} left=${leftShadow}`);

  // 17. JS 错误
  check('无 JS 错误', errors.length === 0, errors.join(' ; ').slice(0, 300));

  // 输出
  let fails = 0;
  for (const r of results) {
    if (!r.pass) fails++;
    console.log((r.pass ? 'PASS' : 'FAIL') + '  ' + r.name + (r.detail ? '  [' + r.detail + ']' : ''));
  }
  console.log('\n' + (results.length - fails) + '/' + results.length + ' passed');
  await page.screenshot({ path: 'tenant-check.png', fullPage: false });
  await browser.close();
  process.exit(fails > 0 ? 1 : 0);
})();

/* 14 Form Page 验证:create-alert-rule.html(单页创建形态 Checklist)
   覆盖:壳层 footer-bar / 无原生 select / 必填红星 / 高级设置折叠 /
   失焦+提交双重校验与首错聚焦 / 折叠区联动 / dirty Popconfirm / 提交 loading+成功跳转 */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const base = 'file:///' + path.resolve('..').split(path.sep).join('/') + '/';
  await page.goto(base + 'prototypes/odm/ob-cluster/cluster-list/create-alert-rule.html');
  await page.waitForTimeout(900);

  const results = [];
  const check = (name, pass, detail) => results.push({ name, pass, detail });

  // 1. 标题固定 + 侧栏高亮(14 §3.1 / 02 §2.4)
  const title = await page.locator('#page-title').textContent();
  check('标题=创建告警规则', title.trim() === '创建告警规则', title.trim());
  const menuActive = await page.locator('.menu-item.has-sub.expanded.has-active').textContent();
  const subActive = await page.locator('.menu-sub .menu-item.sub-item.active').textContent();
  check('侧栏告警中心>告警配置高亮', menuActive.includes('告警中心') && subActive.includes('告警配置'),
    menuActive.trim() + ' / ' + subActive.trim());

  // 2. 无原生 select(05 §5.1 全局规则)
  const nativeSelects = await page.locator('select.cf-select').count();
  const customSelects = await page.locator('.cf-custom-select').count();
  check('无原生select+custom-select已生成', nativeSelects === 0 && customSelects === 3,
    `native=${nativeSelects} custom=${customSelects}`);

  // 3. footer-bar 吸底标准(03 §2.9:fixed/left 216/高64/上角8px)
  const footer = await page.locator('.footer-actions').evaluate(el => {
    const c = getComputedStyle(el);
    return { pos: c.position, left: el.style.left, h: c.height, radius: c.borderTopLeftRadius, z: c.zIndex };
  });
  check('footer-bar fixed left216 高64 上角8px',
    footer.pos === 'fixed' && footer.left === '216px' && footer.h === '64px' && footer.radius === '8px',
    JSON.stringify(footer));

  // 4. 必填红星(14 §3.2)
  const reqCount = await page.locator('.cf-required').count();
  const reqColor = await page.locator('.cf-required').first().evaluate(el => getComputedStyle(el).color);
  check('必填红星6个+error色', reqCount === 6 && reqColor === 'rgb(245, 63, 63)',
    `count=${reqCount} color=${reqColor}`);

  // 5. cf-grid 子项 min-width:0(防撑列全局规则)
  const minw = await page.locator('.cf-grid > .cf-field').first().evaluate(el => getComputedStyle(el).minWidth);
  check('cf-field min-width:0', minw === '0px', minw);

  // 6. 高级设置默认折叠(14 §3.2)+ 展开联动
  const collapsed0 = await page.locator('#card-advanced').evaluate(el => el.classList.contains('collapsed'));
  const bodyH0 = await page.locator('#advanced-body').evaluate(el => el.getBoundingClientRect().height);
  check('高级设置默认收起(height=0)', collapsed0 && bodyH0 < 1, `collapsed=${collapsed0} h=${bodyH0}`);
  await page.locator('.js-advanced-toggle').click();
  await page.waitForTimeout(300);
  const expandedAria = await page.locator('.js-advanced-toggle').getAttribute('aria-expanded');
  const bodyH1 = await page.locator('#advanced-body').evaluate(el => el.getBoundingClientRect().height);
  check('点击展开成功', expandedAria === 'true' && bodyH1 > 100, `aria=${expandedAria} h=${bodyH1}`);

  // 7. 失焦即校验:清空名称 → error 态(hint 隐藏、error 显示、边框 error 色)
  const nameInput = page.locator('.js-rule-name');
  await nameInput.fill('');
  await nameInput.blur();
  // 300ms > border-color 过渡 150ms,避免采样到插值中间色(如 rgb(245,64,64))
  await page.waitForTimeout(300);
  const errState = await page.locator('#field-name').evaluate(el => ({
    field: el.classList.contains('has-error'),
    input: el.querySelector('.cf-input').classList.contains('has-error'),
    hintShown: getComputedStyle(el.querySelector('.ob-hint')).display !== 'none',
    errShown: getComputedStyle(el.querySelector('.cf-error')).display !== 'none',
    borderColor: getComputedStyle(el.querySelector('.cf-input')).borderTopColor
  }));
  check('失焦校验error态(hint换error/边框error色)',
    errState.field && errState.input && !errState.hintShown && errState.errShown && errState.borderColor === 'rgb(245, 63, 63)',
    JSON.stringify(errState));

  // 8. 静默期填非法值(展开后可选字段校验)
  await page.locator('.js-silence').fill('abc');

  // 9. 提交整表校验:聚焦第一个错误字段(名称)
  await page.locator('.js-submit').click();
  await page.waitForTimeout(600);
  const focusId = await page.evaluate(() => document.activeElement.closest('.cf-field')?.id || '');
  const silenceErr = await page.locator('#field-silence').evaluate(el => el.classList.contains('has-error'));
  check('提交校验+聚焦首错+折叠区字段标错',
    focusId === 'field-name' && silenceErr, `focus=${focusId} silenceErr=${silenceErr}`);

  // 10. dirty Popconfirm(07 §4.6):点取消弹确认,点确认按钮关闭不跳转
  await page.locator('.js-cancel').click();
  await page.waitForTimeout(200);
  const popVisible = await page.locator('.popconfirm').count();
  const popTitle = popVisible ? await page.locator('.popconfirm-title').textContent() : '';
  await page.locator('.popconfirm .js-pop-cancel').click();
  await page.waitForTimeout(150);
  const popClosed = (await page.locator('.popconfirm').count()) === 0;
  const stillHere = page.url().includes('create-alert-rule.html');
  check('dirty弹Popconfirm+取消关闭不跳转', popVisible === 1 && popTitle.includes('离开') && popClosed && stillHere,
    `pop=${popVisible} title=${popTitle} closed=${popClosed}`);

  // 11. 修正表单后提交:loading 禁用 → 成功 toast → 返回列表
  await nameInput.fill('cpu-usage-alert');
  await page.locator('.js-silence').fill('20');
  await page.locator('.js-submit').click();
  await page.waitForTimeout(300);
  const loading = await page.locator('.js-submit').evaluate(el => ({
    loading: el.classList.contains('loading'), disabled: el.disabled
  }));
  await page.waitForURL(u => String(u).includes('cluster-list.html'), { timeout: 5000 });
  check('提交loading禁用+成功跳转列表', loading.loading && loading.disabled,
    JSON.stringify(loading) + ' -> ' + page.url());

  const pass = results.every(r => r.pass);
  results.forEach(r => console.log((r.pass ? 'PASS' : 'FAIL') + ': ' + r.name + (r.pass ? '' : '  [' + r.detail + ']')));
  console.log(pass ? 'PASS: 14 Form Page 全部通过' : 'FAIL: 存在未通过项');
  console.log(errors.length ? 'JS errors: ' + errors.join('; ') : 'JS errors: none');
  await browser.close();
  process.exit(pass && !errors.length ? 0 : 1);
})();

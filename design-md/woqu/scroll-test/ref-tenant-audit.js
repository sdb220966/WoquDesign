/* 全量审计:OCP 新建租户参数模板抽屉 —— 每个元素的几何 + computed style
   凭据走环境变量 REF_PASS,不落盘。 */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1680, height: 1077 } });

  await page.goto('http://10.10.210.169:18080/login', { timeout: 20000, waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.fill('#username', process.env.REF_USER || 'admin');
  await page.fill('#password', process.env.REF_PASS || '');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  if (page.url().includes('login')) { console.log('LOGIN_FAILED'); await browser.close(); return; }

  await page.goto('http://10.10.210.169:18080/tenant?tab=parameterTemplate', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(4500);
  await page.getByText('新建参数模板', { exact: true }).first().click();
  await page.waitForTimeout(900);

  const audit = await page.evaluate(() => {
    const R = 0.5;
    const pick = (sel, root) => {
      const el = (root || document).querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        rect: { x: +r.x.toFixed(R), y: +r.y.toFixed(R), w: +r.width.toFixed(R), h: +r.height.toFixed(R) },
        font: `${cs.fontSize}/${cs.lineHeight} ${cs.fontWeight} ${cs.color}`,
        bg: cs.backgroundColor,
        border: cs.borderTopWidth !== '0px' ? `${cs.borderTopWidth} ${cs.borderTopColor}` : (cs.borderBottomWidth !== '0px' ? `btm ${cs.borderBottomWidth} ${cs.borderBottomColor}` : 'none'),
        radius: cs.borderRadius,
        padding: cs.padding,
        margin: cs.margin,
        shadow: cs.boxShadow === 'none' ? undefined : cs.boxShadow.slice(0, 80)
      };
    };
    const rectOnly = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: +r.x.toFixed(R), y: +r.y.toFixed(R), w: +r.width.toFixed(R), h: +r.height.toFixed(R) };
    };
    const csOf = (el, props) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const out = {};
      props.forEach(p => out[p] = cs[p]);
      return out;
    };

    const drawer = document.querySelector('.ant-drawer');
    const wrapper = document.querySelector('.ant-drawer-content-wrapper');
    const header = document.querySelector('.ant-drawer-header');
    const body = document.querySelector('.ant-drawer-body');

    // 表单字段(label + control)
    const formItems = Array.from(document.querySelectorAll('.ant-drawer-body > * .ant-form-item, .ant-drawer-body .ant-row > .ant-form-item')).slice(0, 8);
    const fields = formItems.map(fi => {
      const label = fi.querySelector('.ant-form-item-label label');
      const ctrl = fi.querySelector('.ant-form-item-control');
      const input = fi.querySelector('input.ant-input, textarea.ant-input, .ant-select-selector');
      const col = fi.closest('[class*="ant-col"]');
      return {
        label: label ? label.textContent.trim() : '',
        colClass: col ? col.className.match(/ant-col-\d+/)?.[0] : null,
        itemRect: rectOnly(fi),
        labelFont: label ? csOf(label, ['fontSize', 'lineHeight', 'fontWeight', 'color']) : null,
        labelMargin: label ? csOf(label, ['marginBottom']) : null,
        inputRect: rectOnly(input),
        inputStyle: input ? csOf(input, ['height', 'padding', 'borderRadius', 'fontSize', 'color', 'borderColor']) : null,
        placeholder: input ? (input.getAttribute('placeholder') || '') : ''
      };
    });

    // 表格:表头/行/内嵌控件
    const table = document.querySelector('.ant-drawer-body table');
    const ths = table ? Array.from(table.querySelectorAll('thead th')).map(th => {
      const cs = getComputedStyle(th);
      const r = th.getBoundingClientRect();
      return { text: th.textContent.trim(), w: +r.width.toFixed(R), h: +r.height.toFixed(R), font: `${cs.fontSize}/${cs.lineHeight} ${cs.fontWeight}`, color: cs.color, bg: cs.backgroundColor, padding: cs.padding, borderB: cs.borderBottomWidth + ' ' + cs.borderBottomColor };
    }) : [];
    const tr1 = table ? table.querySelector('tbody tr') : null;
    const tds1 = tr1 ? Array.from(tr1.querySelectorAll('td')).map(td => {
      const cs = getComputedStyle(td);
      const ctrl = td.querySelector('.ant-select-selector, input.ant-input');
      const btn = td.querySelector('button, a');
      return {
        w: +td.getBoundingClientRect().width.toFixed(R),
        h: +td.getBoundingClientRect().height.toFixed(R),
        padding: cs.padding,
        borderB: cs.borderBottomWidth + ' ' + cs.borderBottomColor,
        bg: cs.backgroundColor,
        ctrlRect: rectOnly(ctrl),
        ctrlStyle: ctrl ? csOf(ctrl, ['height', 'borderRadius', 'fontSize', 'borderColor']) : null,
        action: btn ? { text: btn.textContent.trim(), rect: rectOnly(btn), font: csOf(btn, ['fontSize', 'fontWeight', 'color']) } : null
      };
    }) : [];

    // 虚线添加行(表格后第一个虚线按钮)
    const addRow = Array.from(document.querySelectorAll('.ant-drawer-body button')).find(b => (b.className || '').toString().includes('dashed') || getComputedStyle(b).borderTopStyle === 'dashed');

    // 底部按钮
    const btns = Array.from(document.querySelectorAll('.ant-drawer-body button')).filter(b => /^(新 ?建|保 ?存|确 ?定|取 ?消)$/.test(b.textContent.trim())).map(b => {
      const cs = getComputedStyle(b);
      const r = b.getBoundingClientRect();
      return { text: b.textContent.trim(), rect: { x: +r.x.toFixed(R), y: +r.y.toFixed(R), w: +r.width.toFixed(R), h: +r.height.toFixed(R) }, font: `${cs.fontSize}/${cs.lineHeight} ${cs.fontWeight} ${cs.color}`, bg: cs.backgroundColor, border: cs.borderTopWidth + ' ' + cs.borderTopColor, radius: cs.borderRadius, padding: cs.padding };
    });

    const closeIcon = document.querySelector('.ant-drawer-close');
    const title = document.querySelector('.ant-drawer-title');
    const mask = document.querySelector('.ant-drawer-mask');

    return {
      fontFamily: getComputedStyle(document.body).fontFamily,
      panel: { ...pick('.ant-drawer-content-wrapper'), overflow: csOf(wrapper, ['overflow']) },
      header: { ...pick('.ant-drawer-header'), borderBottom: csOf(header, ['borderBottomWidth', 'borderBottomColor', 'padding']) },
      closeIcon: closeIcon ? { rect: rectOnly(closeIcon), style: csOf(closeIcon, ['fontSize', 'color', 'margin']), svg: rectOnly(closeIcon.querySelector('svg') || closeIcon) } : null,
      title: title ? { text: title.textContent.trim(), rect: rectOnly(title), style: csOf(title, ['fontSize', 'lineHeight', 'fontWeight', 'color']) } : null,
      body: { padding: csOf(body, ['padding']), overflow: csOf(body, ['overflowX', 'overflowY']) },
      mask: mask ? csOf(mask, ['backgroundColor']) : null,
      form: { firstRowY: formItems.length ? +formItems[0].getBoundingClientRect().y.toFixed(R) : null, fields },
      table: { rect: rectOnly(table), ths, row1: tds1 },
      addRow: addRow ? { rect: rectOnly(addRow), style: csOf(addRow, ['height', 'width', 'borderTopWidth', 'borderTopColor', 'borderTopStyle', 'borderRadius', 'color', 'fontSize', 'bg:backgroundColor']), text: addRow.textContent.trim() } : null,
      buttons: btns,
      bodyScroll: { clientW: body.clientWidth, scrollW: body.scrollWidth, clientH: body.clientHeight, scrollH: body.scrollHeight }
    };
  });

  console.log(JSON.stringify(audit, null, 1));
  await page.screenshot({ path: 'ref-audit-drawer.png' });
  await browser.close();
})();

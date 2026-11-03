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
  await page.goto('http://10.10.210.169:18080/cluster?tab=list', { timeout: 20000, waitUntil: 'domcontentloaded' }).catch(() => {});
  await page.waitForTimeout(6000);
  const probe = await page.evaluate(() => {
    const t = [...document.querySelectorAll('*')].find(e => (e.textContent || '').trim() === '接管中' && !e.children.length);
    const dot = t && t.previousElementSibling;
    if (!dot) return null;
    const cs = getComputedStyle(dot);
    const af = getComputedStyle(dot, '::after');
    const bf = getComputedStyle(dot, '::before');
    const anims = dot.getAnimations({ subtree: true }).map(a => ({
      pseudo: a.effect.pseudoElement || 'element',
      name: a.animationName || a.transitionProperty,
      dur: a.effect.getTiming().duration, iter: a.effect.getTiming().iterations, easing: a.effect.getTiming().easing
    }));
    return {
      dot: { w: cs.width, h: cs.height, bg: cs.backgroundColor, pos: cs.position },
      after: { content: af.content, w: af.width, h: af.height, bg: af.backgroundColor, pos: af.position, top: af.top, left: af.left, border: af.borderTopWidth + ' ' + af.borderTopColor, animName: af.animationName, animDur: af.animationDuration, animIter: af.animationIterationCount, animTiming: af.animationTimingFunction, opacity: af.opacity },
      before: { content: bf.content, animName: bf.animationName },
      anims
    };
  });
  console.log('PROCESSING_DOT:', JSON.stringify(probe, null, 1));
  // keyframes 定义内容
  const kf = await page.evaluate(() => {
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.type === CSSRule.KEYFRAMES_RULE && /StatusProcessing/.test(rule.name)) {
            return { name: rule.name, css: rule.cssText.slice(0, 500) };
          }
        }
      } catch (e) {}
    }
    return null;
  });
  console.log('KEYFRAMES:', JSON.stringify(kf, null, 1));
  await browser.close();
})();

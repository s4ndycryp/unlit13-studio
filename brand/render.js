const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
 for (const [f, w, h] of [['icon2.svg',1024,1024],['wordmark2.svg',2048,768]]) {
   await p.setViewportSize({ width: w, height: h });
   await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(300);
   await p.screenshot({ path: f.replace('.svg','.png'), omitBackground: false }); }
 await b.close(); })();

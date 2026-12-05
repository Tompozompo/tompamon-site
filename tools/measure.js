const puppeteer = require('puppeteer');
const path = require('path');
const siteDir = path.join(__dirname, '..');
const base = process.argv[2] || 'resume';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 711, height: 1200 });
  await page.goto(`file://${path.join(siteDir, base + '.html')}`, { waitUntil: 'networkidle0' });
  await page.emulateMediaType('print');
  const px = await page.evaluate(() => document.body.scrollHeight);
  await browser.close();
  const PX = 96, PRINT_IN = 9.9;
  const contentIn = px / PX;
  console.log('print content height:', contentIn.toFixed(2) + 'in of', PRINT_IN + 'in printable');
  console.log('free space:', (PRINT_IN - contentIn).toFixed(2) + 'in');
  console.log('overflow?', contentIn > PRINT_IN ? 'YES - SPILLS TO PAGE 2' : 'no, fits');
})();

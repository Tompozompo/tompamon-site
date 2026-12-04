#!/usr/bin/env node
const puppeteer = require('puppeteer');
const path = require('path');

const siteDir = path.join(__dirname, '..');
const base = process.argv[2] || 'resume';

(async () => {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${path.join(siteDir, base + '.html')}`, { waitUntil: 'networkidle0' });
    await page.emulateMediaType('print');
    await page.pdf({
      path: path.join(siteDir, base + '.pdf'),
      printBackground: true,
      format: 'letter',
      margin: { top: '0.55in', bottom: '0.55in', left: '0.55in', right: '0.55in' },
    });
    console.log(base + '.pdf regenerated');
  } finally {
    await browser.close();
  }
})();

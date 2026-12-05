#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const SECTIONS = ['header', 'yelp', 'meritas', 'coops', 'projects', 'skills', 'education'];
const OUT = path.join(ROOT, 'resume.html');
const STAMP = path.join(CONTENT, '.built-stamp');

const PRE_TPL = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Thomas Amon - Resume</title>\n";
const templatesPath = path.join(__dirname, 'template.json');
const tpl = JSON.parse(fs.readFileSync(templatesPath, 'utf8'));

function readSection(name) {
  const f = path.join(CONTENT, `${name}.txt`);
  if (!fs.existsSync(f)) throw new Error(`missing content/${name}.txt`);
  return fs.readFileSync(f, 'utf8');
}

const CHECK = process.argv.includes('--check');

const html = [
  PRE_TPL,
  tpl.post_style,
  readSection('header'),
  '\n\n<h2>Work Experience</h2>\n',
  ...['yelp', 'meritas', 'coops', 'projects', 'skills'].map(r => readSection(r).replace(/\s*$/, '') + '\n\n'),
  readSection('education').replace(/\s*$/, '') + '\n',
  tpl.tail,
].join('');

if (CHECK) {
  const current = fs.readFileSync(OUT, 'utf8');
  if (current !== html) {
    console.error('STALE: resume.html differs from content/ rebuild. Run: node tools/build.js');
    process.exit(1);
  }
  console.log('ok: resume.html matches content/');
  process.exit(0);
}

fs.writeFileSync(OUT, html);
fs.writeFileSync(STAMP, new Date().toISOString() + '\n');
console.log(`built ${path.relative(ROOT, OUT)} (${html.length} bytes)`);

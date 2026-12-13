import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the app loads nothing from the network', () => {
  for (const file of ['www/index.html', 'www/fonts/fonts.css']) {
    const urls = read(file).match(/https?:\/\/[^"')\s]+/g) ?? [];
    // the SVG namespace is an identifier, not a request
    assert.deepEqual(urls.filter(u => !u.startsWith('http://www.w3.org/')), [], file);
  }
});

test('every weight the page uses is bundled', () => {
  const css = read('www/fonts/fonts.css');
  for (const [family, weight] of [['Klee One', 400], ['Klee One', 600], ['Shippori Mincho B1', 600], ['Shippori Mincho B1', 800]]) {
    const face = new RegExp(`font-family: '${family}';[^}]*font-weight: ${weight};`);
    assert.match(css, face);
  }
  for (const [, file] of css.matchAll(/url\('\.\/([^']+)'\)/g)) assert.ok(existsSync(new URL(`../www/fonts/${file}`, import.meta.url)), file);
  assert.match(read('www/index.html'), /href="fonts\/fonts\.css"/);
});

test('the privacy screen can be opened and closed', () => {
  const html = read('www/index.html');
  for (const id of ['privacy', 'privacyOpen', 'privacyClose']) assert.match(html, new RegExp(`id="${id}"`), id);
});

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const buildDir = path.resolve(__dirname, '../build');
const html = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(buildDir, 'manifest.json'), 'utf8'));
const locale = process.env.EXPECTED_LOCALE || 'en';
const name = locale === 'pl' ? 'Kulki' : 'Boules';

test('build metadata and install manifest use the requested locale', () => {
  assert.ok(html.includes(`<html lang="${locale}">`));
  assert.ok(html.includes(`<title>${name}</title>`));
  assert.doesNotMatch(html, /%[A-Z_]+%/);
  assert.equal(manifest.name, name);
  assert.equal(manifest.lang, locale);
  assert.equal(manifest.start_url, '.');
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(buildDir, icon.src)), `Missing icon: ${icon.src}`);
  }
});

test('production scripts and styles use existing relative assets for web and Electron', () => {
  const assets = [...html.matchAll(/(?:src|href)="([^\"]+\.(?:js|css))"/g)];
  assert.ok(assets.some(([, asset]) => asset.endsWith('.js')));
  assert.ok(assets.some(([, asset]) => asset.endsWith('.css')));
  for (const [, asset] of assets) {
    assert.ok(asset.startsWith('./'), `Asset must be relative: ${asset}`);
    assert.ok(fs.existsSync(path.join(buildDir, asset)), `Missing asset: ${asset}`);
  }
  assert.ok(html.includes('id="root"'));
  assert.ok(html.includes('id="modal-root"'));
});

test('offline worker precaches the application shell, bundles, and install metadata', () => {
  const worker = fs.readFileSync(path.join(buildDir, 'service-worker.js'), 'utf8');
  for (const asset of ['index.html', 'manifest.json', 'app-icon-192.png', 'app-icon-512.png']) {
    assert.ok(worker.includes(asset), `Missing precache entry: ${asset}`);
  }
  for (const asset of fs.readdirSync(path.join(buildDir, 'assets'))) {
    assert.ok(worker.includes(`assets/${asset}`), `Missing precache entry: ${asset}`);
  }
});

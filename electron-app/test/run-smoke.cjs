const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const userData = fs.mkdtempSync(path.resolve(__dirname, '../.smoke-'));
let status = 1;

try {
  const result = spawnSync(require('electron'), [path.join(__dirname, 'smoke.cjs'), userData], {
    stdio: 'inherit',
    timeout: 40000,
  });
  if (result.error) console.error(result.error);
  status = result.status ?? 1;
} finally {
  fs.rmSync(userData, { recursive: true, force: true });
}

process.exitCode = status;

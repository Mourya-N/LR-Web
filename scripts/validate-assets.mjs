import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'public/images/product/manifest.json');

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error('Missing manifest:', MANIFEST_PATH);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
let failures = 0;

// 1. Validate brand assets
for (const brand of manifest.brandAssets ?? []) {
  const fullPath = path.join(ROOT, brand.path);
  if (!fs.existsSync(fullPath)) {
    console.error(`[FAIL] Missing brand asset: ${brand.path}`);
    failures++;
  } else {
    const stat = fs.statSync(fullPath);
    if (stat.size === 0) {
      console.error(`[FAIL] Empty brand asset: ${brand.path}`);
      failures++;
    } else {
      console.log(`[OK] Brand asset ${brand.id} -> ${brand.path} (${stat.size} bytes)`);
    }
  }
}

// 2. Validate product screenshot manifest entries
let capturedCount = 0;
let pendingCount = 0;

for (const shot of manifest.screenshots ?? []) {
  if (!shot.id || !shot.alt || !shot.targetPath || !shot.status) {
    console.error(`[FAIL] Invalid manifest entry: ${JSON.stringify(shot)}`);
    failures++;
    continue;
  }

  const fullPath = path.join(ROOT, shot.targetPath);
  if (shot.status === 'captured') {
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).size === 0) {
      console.error(`[FAIL] Captured screenshot missing or empty: ${shot.targetPath}`);
      failures++;
    } else {
      capturedCount++;
      console.log(`[OK] Captured screenshot ${shot.id} -> ${shot.targetPath}`);
    }
  } else {
    pendingCount++;
    console.log(`[PENDING] ${shot.id} (${shot.targetPath}) — awaiting real Electron app capture`);
  }
}

console.log(
  `\nAsset validation summary: ${capturedCount} captured, ${pendingCount} pending-capture, ${failures} failures.`
);

if (failures > 0) {
  process.exit(1);
}

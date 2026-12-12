/**
 * Repeatable Playwright Electron Screenshot Capture Workflow for LAVRAY Browser.
 *
 * Usage (once the LAVRAY Electron application is available locally):
 *   LAVRAY_APP_PATH=/path/to/LAVRAY/app node scripts/capture-screenshots.mjs
 *
 * Requirements:
 *   - Built or runnable LAVRAY Electron app at LAVRAY_APP_PATH
 *   - playwright-core installed
 */
import fs from 'node:fs';
import path from 'node:path';

const appPath = process.env.LAVRAY_APP_PATH;

if (!appPath || !fs.existsSync(appPath)) {
  console.error(
    'BLOCKED: LAVRAY_APP_PATH is not set or does not exist.\n' +
      'Provide the path to the LAVRAY Electron application directory or binary:\n' +
      '  LAVRAY_APP_PATH=/path/to/LAVRAY node scripts/capture-screenshots.mjs'
  );
  process.exit(1);
}

console.log(`Ready to launch LAVRAY Electron app from: ${appPath}`);
console.log('Target manifest: public/images/product/manifest.json');
console.log(
  'Implement Electron _electron.launch({ args: [appPath] }) state navigation once app test hooks are exposed.'
);

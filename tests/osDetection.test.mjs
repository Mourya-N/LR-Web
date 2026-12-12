import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { detectOperatingSystem } = require('/tmp/lr-test/osDetection.js');

test('detects macOS with ARM64 from userAgentData', () => {
  const res = detectOperatingSystem({
    userAgentDataPlatform: 'macOS',
    userAgentDataArchitecture: 'arm',
  });
  assert.equal(res.os, 'macos');
  assert.equal(res.architecture, 'arm64');
  assert.equal(res.confidence, 'high');
  assert.equal(res.isMobile, false);
});

test('detects macOS with x64 when Intel architecture is reported', () => {
  const res = detectOperatingSystem({
    userAgentDataPlatform: 'macOS',
    userAgentDataArchitecture: 'x86_64',
  });
  assert.equal(res.os, 'macos');
  assert.equal(res.architecture, 'x64');
});

test('detects macOS with unknown architecture on Safari-like MacIntel fallback', () => {
  const res = detectOperatingSystem({
    platform: 'MacIntel',
    maxTouchPoints: 0,
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
  });
  assert.equal(res.os, 'macos');
  assert.equal(res.architecture, 'unknown');
  assert.equal(res.confidence, 'medium');
});

test('detects Windows x64', () => {
  const res = detectOperatingSystem({
    userAgentDataPlatform: 'Windows',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
  });
  assert.equal(res.os, 'windows');
  assert.equal(res.architecture, 'x64');
  assert.equal(res.isMobile, false);
});

test('detects Linux without confusing with Android', () => {
  const res = detectOperatingSystem({
    platform: 'Linux x86_64',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
  });
  assert.equal(res.os, 'linux');
  assert.equal(res.architecture, 'x64');
  assert.equal(res.isMobile, false);
});

test('detects iOS on iPhone and iPadOS MacIntel with touch points', () => {
  const iphone = detectOperatingSystem({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',
  });
  assert.equal(iphone.os, 'ios');
  assert.equal(iphone.isMobile, true);

  const ipad = detectOperatingSystem({
    platform: 'MacIntel',
    maxTouchPoints: 5,
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
  });
  assert.equal(ipad.os, 'ios');
  assert.equal(ipad.isMobile, true);
});

test('detects Android even when Linux appears in userAgent', () => {
  const res = detectOperatingSystem({
    platform: 'Linux armv8l',
    userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36',
  });
  assert.equal(res.os, 'android');
  assert.equal(res.architecture, 'arm64');
  assert.equal(res.isMobile, true);
});

test('returns unknown safely when platform APIs are missing or empty', () => {
  const res = detectOperatingSystem({});
  assert.equal(res.os, 'unknown');
  assert.equal(res.architecture, 'unknown');
  assert.equal(res.confidence, 'low');
  assert.equal(res.isMobile, false);
});

test('resolves conflicting userAgentData vs userAgent in favor of userAgentData (except Android-on-Linux)', () => {
  const res = detectOperatingSystem({
    userAgentDataPlatform: 'Windows',
    platform: 'Linux x86_64',
    userAgent: 'Custom-UA',
  });
  assert.equal(res.os, 'windows');
  assert.equal(res.confidence, 'high');
});

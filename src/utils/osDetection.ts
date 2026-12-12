export type DetectedOS = 'macos' | 'windows' | 'linux' | 'ios' | 'android' | 'unknown';
export type DetectedArch = 'arm64' | 'x64' | 'unknown';

export interface OSDetectionResult {
  os: DetectedOS;
  architecture: DetectedArch;
  confidence: 'high' | 'medium' | 'low';
  isMobile: boolean;
  label: string;
}

export interface PlatformEnvironment {
  userAgent?: string;
  platform?: string;
  maxTouchPoints?: number;
  userAgentDataPlatform?: string;
  userAgentDataArchitecture?: string;
  userAgentDataMobile?: boolean;
}

const OS_LABELS: Record<DetectedOS, string> = {
  macos: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
  ios: 'iOS',
  android: 'Android',
  unknown: 'Unknown',
};

function normalizeArch(raw?: string): DetectedArch {
  if (!raw) return 'unknown';
  const val = raw.toLowerCase();
  if (val.includes('arm') || val.includes('aarch64') || val.includes('apple silicon')) {
    return 'arm64';
  }
  if (
    val.includes('x86_64') ||
    val.includes('x64') ||
    val.includes('win64') ||
    val.includes('wow64') ||
    val === 'x86'
  ) {
    return 'x64';
  }
  return 'unknown';
}

export function detectOperatingSystem(env?: PlatformEnvironment): OSDetectionResult {
  const source: PlatformEnvironment =
    env ??
    (typeof navigator !== 'undefined'
      ? {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          maxTouchPoints: navigator.maxTouchPoints,
          userAgentDataPlatform: (
            navigator as Navigator & {
              userAgentData?: { platform?: string; mobile?: boolean };
            }
          ).userAgentData?.platform,
          userAgentDataMobile: (
            navigator as Navigator & {
              userAgentData?: { platform?: string; mobile?: boolean };
            }
          ).userAgentData?.mobile,
        }
      : {});

  const uaDataPlat = (source.userAgentDataPlatform ?? '').toLowerCase();
  const plat = (source.platform ?? '').toLowerCase();
  const ua = (source.userAgent ?? '').toLowerCase();
  const touchPoints = source.maxTouchPoints ?? 0;

  let os: DetectedOS = 'unknown';
  let confidence: 'high' | 'medium' | 'low' = 'low';

  if (uaDataPlat) {
    if (uaDataPlat.includes('macos') || uaDataPlat.includes('mac os')) {
      os = touchPoints > 1 && source.userAgentDataMobile ? 'ios' : 'macos';
      confidence = 'high';
    } else if (uaDataPlat.includes('windows')) {
      os = 'windows';
      confidence = 'high';
    } else if (uaDataPlat.includes('android')) {
      os = 'android';
      confidence = 'high';
    } else if (
      uaDataPlat.includes('ios') ||
      uaDataPlat.includes('iphone') ||
      uaDataPlat.includes('ipad')
    ) {
      os = 'ios';
      confidence = 'high';
    } else if (
      uaDataPlat.includes('linux') ||
      uaDataPlat.includes('chrome os') ||
      uaDataPlat.includes('cros')
    ) {
      os = ua.includes('android') ? 'android' : 'linux';
      confidence = 'high';
    }
  }

  if (os === 'unknown') {
    if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
      os = 'ios';
      confidence = 'medium';
    } else if (ua.includes('android')) {
      os = 'android';
      confidence = 'medium';
    } else if (plat.includes('mac') || ua.includes('macintosh') || ua.includes('mac os x')) {
      os = touchPoints > 1 ? 'ios' : 'macos';
      confidence = 'medium';
    } else if (plat.includes('win') || ua.includes('windows nt')) {
      os = 'windows';
      confidence = 'medium';
    } else if (plat.includes('linux') || ua.includes('linux') || ua.includes('x11')) {
      os = 'linux';
      confidence = 'medium';
    }
  }

  let architecture = normalizeArch(source.userAgentDataArchitecture);
  if (architecture === 'unknown') {
    architecture = normalizeArch(ua) !== 'unknown' ? normalizeArch(ua) : normalizeArch(plat);
  }

  return {
    os,
    architecture,
    confidence,
    isMobile: os === 'ios' || os === 'android',
    label: OS_LABELS[os],
  };
}

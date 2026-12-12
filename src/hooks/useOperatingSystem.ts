import { useEffect, useState } from 'react';
import { detectOperatingSystem, type OSDetectionResult } from '../utils/osDetection';

export function useOperatingSystem(): OSDetectionResult {
  const [result, setResult] = useState<OSDetectionResult>(() => detectOperatingSystem());

  useEffect(() => {
    let active = true;
    const nav = navigator as Navigator & {
      userAgentData?: {
        platform?: string;
        mobile?: boolean;
        getHighEntropyValues?: (hints: string[]) => Promise<{
          architecture?: string;
          platform?: string;
        }>;
      };
    };

    if (nav.userAgentData?.getHighEntropyValues) {
      nav.userAgentData
        .getHighEntropyValues(['architecture', 'platform'])
        .then((hints) => {
          if (!active) return;
          setResult(
            detectOperatingSystem({
              userAgent: navigator.userAgent,
              platform: navigator.platform,
              maxTouchPoints: navigator.maxTouchPoints,
              userAgentDataPlatform: hints.platform ?? nav.userAgentData?.platform,
              userAgentDataArchitecture: hints.architecture,
              userAgentDataMobile: nav.userAgentData?.mobile,
            })
          );
        })
        .catch(() => {
          // Keep initial synchronous detection on permission/API failure
        });
    }

    return () => {
      active = false;
    };
  }, []);

  return result;
}

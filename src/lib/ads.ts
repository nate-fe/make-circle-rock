// Google AdSense 보상형 광고 (H5 Games Ads, Ad Placement API).
// 라이브러리 스크립트는 src/app/layout.tsx에서 AD.client가 있을 때만 넣는다.
// adBreak/adConfig는 여기서 만든다 (라이브러리가 아직 안 받아졌어도 큐에 쌓였다가 처리된다).
// https://developers.google.com/ad-placement

import { AD } from "./config";

type PlacementInfo = { breakType: string; breakName: string; breakFormat: string; breakStatus: string };

type AdBreakParams = {
  type: "reward";
  name: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  beforeReward: (showAdFn: () => void) => void;
  adDismissed: () => void;
  adViewed: () => void;
  adBreakDone?: (info: PlacementInfo) => void;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    adBreak?: (o: AdBreakParams) => void;
    adConfig?: (o: Record<string, unknown>) => void;
  }
}

/** 진짜 광고를 쓰는지 (게시자 ID가 있으면). 없으면 가짜 광고 화면. */
export const realAds = Boolean(AD.client);

export type RewardHandlers = {
  /** 보여줄 광고가 준비됐을 때만 불린다. show()를 부르면 광고가 전체 화면으로 뜬다. */
  onReady: (show: () => void) => void;
  /** 끝까지 봄 → 보상 */
  onViewed: () => void;
  /** 중간에 닫음 → 보상 없음 */
  onDismissed: () => void;
  /** 광고 화면이 닫힘 (본 경우, 닫은 경우 모두) */
  onClosed: () => void;
};

/** adBreak/adConfig를 adsbygoogle 큐로 연결한다 (한 번만) */
function setup() {
  if (window.adBreak) return;
  const q = (window.adsbygoogle = window.adsbygoogle || []);
  window.adBreak = window.adConfig = (o: object) => {
    q.push(o);
  };
  window.adConfig({ preloadAdBreaks: "on", sound: "on" });
}
if (realAds && typeof window !== "undefined") setup();

/** 보상형 광고를 하나 요청한다. 광고가 없으면 아무 것도 불리지 않는다. */
export function requestReward(h: RewardHandlers) {
  if (!realAds) return;
  setup();
  window.adBreak!({
    type: "reward",
    name: "cheat",
    beforeReward: (showAdFn) => h.onReady(showAdFn),
    adViewed: h.onViewed,
    adDismissed: h.onDismissed,
    afterAd: h.onClosed,
  });
}

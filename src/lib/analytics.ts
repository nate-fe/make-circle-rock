// Google Analytics 4 이벤트 전송.
// gtag 스크립트는 src/app/layout.tsx에서 GA.enabled일 때만 넣는다. 없으면(개발 서버 등) 아무것도 안 한다.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AdEvent =
  | "ad_cheat_offer" // 치트키 제안 카드가 뜸
  | "ad_cheat_click" // "광고 보기"를 누름
  | "ad_cheat_close" // 제안 카드를 닫음
  | "ad_reward_granted" // 광고를 끝까지 봐서 보상을 받음
  | "ad_reward_dismissed"; // 광고를 중간에 닫음

export function track(name: AdEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

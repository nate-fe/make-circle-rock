// 수치 표 (기획서 6.3, 6.8, 6.9)

export const RUB_PER_LEVEL = 300;
export const RUB_DISTANCE = 32; // px 이동마다 1회
export const MAX_RUB_PER_MOVE = 4;
/** 아무리 빨리 문질러도 1초에 이만큼만 센다 (Lv.9 = 2,700번 → 최소 3분 45초) */
export const MAX_RUB_PER_SEC = 12;

/** 광고 치트키: 보상형 광고를 끝까지 보면 10초간 문지름 2배 */
export const CHEAT = {
  fakeAdSeconds: 15, // AD.client가 비어 있을 때 나오는 가짜 광고 화면 길이 (진짜 광고 길이는 구글이 정한다)
  boostMs: 10_000,
  multiplier: 2,
  offersPerDay: 5, // 제안 카드가 하루에 뜨는 최대 횟수
  minLevel: 1, // 이 레벨을 넘긴 뒤부터 제안
  checkEveryMs: 25_000, // 이 간격마다
  chance: 0.6, // 이 확률로 등장
  offerRubs: 100, // 안 누르면 나타난 뒤 이만큼 문지르는 동안 떠 있다가 사라짐
} as const;
/**
 * Google AdSense 보상형 광고 (H5 Games Ads).
 * - client: AdSense 게시자 ID ("ca-pub-"로 시작). 비어 있으면 광고 스크립트를 넣지 않고 가짜 광고 화면을 쓴다.
 * - test: 켜면 구글 테스트 광고만 나온다 (수익 없음). 개발 서버(npm run dev)에서는 항상 켜진다.
 */
export const AD = {
  client: "ca-pub-5571446465362803",
  test: process.env.NODE_ENV !== "production",
} as const;

/**
 * Google Analytics 4.
 * - id: 측정 ID ("G-"로 시작). 비어 있으면 GA 스크립트를 넣지 않는다.
 * - 개발 서버(npm run dev)에서는 집계가 섞이지 않도록 넣지 않는다.
 */
export const GA = {
  id: "G-LEE9TGDHLM",
  enabled: process.env.NODE_ENV === "production",
} as const;

export const MAX_LEVEL_CAP = 16;
export const NAME_MAX = 6;
export const DEFAULT_NAME = "돌쇠";
export const STORAGE_KEY = "toegeun-dol-v3";
/** 만든 사람. 메인 화면 아래, 사진 맨 아래 줄에 들어간다 */
export const CREDIT = "@_zeened";
export const CREDIT_URL = "https://www.instagram.com/_zeened/";
/**
 * 개인정보처리방침의 개인정보 보호책임자. 비어 있으면 페이지에 "작성 예정"으로 나온다.
 */
export const PRIVACY_OFFICER = { name: "윤지은", email: "yoonzeen@nate.com" };
/** 링크 미리보기(OG)와 대표 주소에 쓰는 사이트 주소 */
export const SITE_URL = "https://makecirclerock.com";

export const REWARD = {
  start: 20,
  levelUp: 1,
  done: 5,
  stamp: 20,
  promote: 30,
} as const;

export const RANKS = [
  { name: "인턴", need: 0 },
  { name: "사원", need: 5 },
  { name: "대리", need: 20 },
  { name: "과장", need: 50 },
  { name: "차장", need: 100 },
  { name: "부장", need: 200 },
  { name: "임원", need: 365 },
] as const;

export function rankIndexFor(doneCount: number): number {
  let idx = 0;
  RANKS.forEach((r, i) => {
    if (doneCount >= r.need) idx = i;
  });
  return idx;
}

export const STAGES = [
  { at: 0, name: "네모돌", adj: "네모" },
  { at: 0.2, name: "모난돌", adj: "모난" },
  { at: 0.4, name: "각진돌", adj: "각진" },
  { at: 0.6, name: "조약돌", adj: "둥근" },
  { at: 0.8, name: "몽돌", adj: "동글" },
  { at: 1, name: "퇴근돌", adj: "퇴근" },
] as const;

/** kindName을 주면 "네모두부"…"퇴근두부"처럼 특별한 돌 이름으로 */
export function stageName(t: number, kindName?: string): string {
  let stage: (typeof STAGES)[number] = STAGES[0];
  for (const s of STAGES) if (t >= s.at - 1e-9) stage = s;
  return kindName ? stage.adj + kindName : stage.name;
}

export const COLORS = {
  paper: "#f2ede3",
  card: "#fffdf8",
  ink: "#2b2824",
  orange: "#e0643a",
  green: "#3a7d6b",
  gold: "#d6a224",
  rockLine: "#5f584f",
};

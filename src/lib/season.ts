import { addDays } from "./date";

/** 절기 소품. 절기를 늘릴 때는 여기에 한 줄, 그림은 components/SeasonProp.tsx에 추가한다. */
export type TermId = "sohan" | "daehan" | "ipchun" | "usu";
export type Term = {
  id: TermId;
  name: string;
  /** 태양 황경(도). 이 각도를 지나는 날이 절기 */
  lon: number;
  lines: string[];
};

export const TERMS: Term[] = [
  { id: "sohan", name: "소한", lon: 285, lines: ["오늘은 소한이에요. 군고구마 하나 까먹고 해요.", "군고구마 식기 전에 퇴근해요."] },
  { id: "daehan", name: "대한", lon: 300, lines: ["오늘은 대한이에요. 귀까지 꽁꽁 싸맸어요.", "퇴근길 추워요. 목도리 챙겨요!"] },
  { id: "ipchun", name: "입춘", lon: 315, lines: ["입춘대길! 칼퇴다경!", "오늘은 입춘이에요. 퇴근에도 봄이 오나 봄."] },
  { id: "usu", name: "우수", lon: 330, lines: ["오늘은 우수예요. 눈이 녹아 비가 된대요.", "우산 챙겼어요? 퇴근길에 필요할지도요."] },
];

const rad = Math.PI / 180;

/** 태양의 겉보기 황경(도). Meeus의 간이식이라 0.01도(시간으로 15분쯤) 안에서 맞는다. */
export function sunLongitude(ms: number): number {
  // 세계시에 약 70초를 더해 역학시로 바꾼다
  const t = (ms / 86_400_000 + 2440587.5 + 70 / 86_400 - 2451545) / 36525;
  const mean = 280.46646 + 36000.76983 * t + 0.0003032 * t * t;
  const m = (357.52911 + 35999.05029 * t - 0.0001537 * t * t) * rad;
  const center =
    (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(m) + (0.019993 - 0.000101 * t) * Math.sin(2 * m) + 0.000289 * Math.sin(3 * m);
  const node = (125.04 - 1934.136 * t) * rad;
  const lon = mean + center - 0.00569 - 0.00478 * Math.sin(node);
  return ((lon % 360) + 360) % 360;
}

/** 한국 시각으로 그날 0시 */
const kstMidnight = (key: string) => Date.parse(`${key}T00:00:00+09:00`);

const cache = new Map<string, Term | undefined>();

/** 그 날짜(한국 달력)가 절기면 그 절기. 날짜가 아닌 값이면 undefined. */
export function termOf(key: string): Term | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return undefined;
  if (cache.has(key)) return cache.get(key);
  const a = sunLongitude(kstMidnight(key));
  const b = sunLongitude(kstMidnight(addDays(key, 1)));
  const moved = (b - a + 360) % 360;
  const term = TERMS.find((x) => {
    const d = (x.lon - a + 360) % 360;
    return d > 0 && d <= moved;
  });
  cache.set(key, term);
  return term;
}

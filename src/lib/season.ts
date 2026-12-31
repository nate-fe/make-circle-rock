import { addDays } from "./date";

/** 절기 소품. 절기를 늘릴 때는 여기에 한 줄, 그림은 components/SeasonProp.tsx에 추가한다. */
export type TermId =
  | "sohan"
  | "daehan"
  | "ipchun"
  | "usu"
  | "gyeongchip"
  | "chunbun"
  | "cheongmyeong"
  | "gogu"
  | "ipha"
  | "soman"
  | "mangjong"
  | "haji"
  | "soseo"
  | "daeseo"
  | "ipchu"
  | "cheoseo"
  | "baengno"
  | "chubun"
  | "hallo"
  | "sanggang"
  | "ipdong"
  | "soseol"
  | "daeseol"
  | "dongji";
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
  { id: "gyeongchip", name: "경칩", lon: 345, lines: ["오늘은 경칩이에요. 개구리도 깼는데 저는 졸려요.", "개굴. 퇴근하개굴."] },
  { id: "chunbun", name: "춘분", lon: 0, lines: ["오늘은 춘분이에요. 낮과 밤이 반반이래요.", "나비가 창밖으로 나가재요."] },
  { id: "cheongmyeong", name: "청명", lon: 15, lines: ["오늘은 청명이에요. 진달래 화전 부쳐 왔어요.", "날이 맑아요. 점심 산책 어때요?"] },
  { id: "gogu", name: "곡우", lon: 30, lines: ["오늘은 곡우예요. 햇차 한 잔 하고 해요.", "차 한 잔 마실 시간은 있죠?"] },
  { id: "ipha", name: "입하", lon: 45, lines: ["오늘은 입하예요. 이제 여름이래요.", "밀짚모자 썼으니 휴가 간 기분이에요."] },
  { id: "soman", name: "소만", lon: 60, lines: ["오늘은 소만이에요. 보리가 익어 가요.", "보리처럼 우리도 여물고 있어요."] },
  { id: "mangjong", name: "망종", lon: 75, lines: ["오늘은 망종이에요. 모내기 철이라 다들 바쁘대요.", "오늘 심은 일, 가을에 거둬요."] },
  { id: "haji", name: "하지", lon: 90, lines: ["오늘은 하지예요. 낮이 제일 길대요. 퇴근해도 환해요!", "하지 감자 쪄 왔어요. 포슬포슬해요."] },
  { id: "soseo", name: "소서", lon: 105, lines: ["오늘은 소서예요. 수박 한 쪽 먹고 해요.", "수박씨는 멀리 뱉기!"] },
  { id: "daeseo", name: "대서", lon: 120, lines: ["오늘은 대서예요. 선풍기 앞은 제 자리예요.", "아아아아~ 선풍기에 대고 말하는 중."] },
  { id: "ipchu", name: "입추", lon: 135, lines: ["오늘은 입추예요. 고추잠자리가 놀러 왔어요.", "가을이래요. 아직 덥지만 믿어 봐요."] },
  { id: "cheoseo", name: "처서", lon: 150, lines: ["오늘은 처서예요. 모기 입도 비뚤어진대요.", "귀뚤귀뚤. 퇴근하라는 소리 같아요."] },
  { id: "baengno", name: "백로", lon: 165, lines: ["오늘은 백로예요. 이슬이 송골송골 맺혔어요.", "땀 아니에요. 이슬이에요."] },
  { id: "chubun", name: "추분", lon: 180, lines: ["오늘은 추분이에요. 이제 밤이 길어져요.", "벼는 익을수록 고개를 숙이고, 저는 졸려서 숙여요."] },
  { id: "hallo", name: "한로", lon: 195, lines: ["오늘은 한로예요. 국화 향기 나요?", "찬 이슬 내린대요. 겉옷 챙겨요."] },
  { id: "sanggang", name: "상강", lon: 210, lines: ["오늘은 상강이에요. 감이 잘 익었어요.", "단풍 보러 가고 싶다…"] },
  { id: "ipdong", name: "입동", lon: 225, lines: ["오늘은 입동이에요. 김장했어요?", "갓 담근 김치엔 수육이죠. 퇴근하고요."] },
  { id: "soseol", name: "소설", lon: 240, lines: ["오늘은 소설이에요. 첫눈 올까요?", "목도리 둘렀더니 따뜻해요."] },
  { id: "daeseol", name: "대설", lon: 255, lines: ["오늘은 대설이에요. 친구가 생겼어요!", "눈 오면 일찍 보내 주나요?"] },
  { id: "dongji", name: "동지", lon: 270, lines: ["오늘은 동지예요. 팥죽 먹었어요?", "밤이 제일 긴 날이래요. 일찍 퇴근해요."] },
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

/** 소품을 시작한 날. 그 전에 만든 돌은 진열장에서 모습이 바뀌지 않는다. */
const SEASONS_FROM = "2027-01-01";

/** 그날 돌에 붙일 절기. 절기가 아니거나, 날짜가 아닌 값이거나, 시작 전이면 undefined. */
export function termOf(key: string): Term | undefined {
  return key >= SEASONS_FROM ? termOnDate(key) : undefined;
}

/** 그 날짜(한국 달력)가 절기면 그 절기 */
export function termOnDate(key: string): Term | undefined {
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

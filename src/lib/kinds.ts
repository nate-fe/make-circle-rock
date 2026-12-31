import type { RockColor } from "./colors";

/** 퇴근포인트로 하루만 바꿔 받는 특별한 돌. 문지름 수와 보상은 보통 돌과 같다 (시간 배틀이 공평하게). */
export type RockKind = {
  id: string;
  name: string;
  /** "두부로", "운석으로" */
  to: string;
  price: number;
  desc: string;
  /** 색깔 대신 쓰는 팔레트 */
  palette: RockColor;
  /** 새긴 이름 색. 없으면 팔레트에서 만든다 */
  engrave?: string;
  /** 문지를 때 날리는 가루 [주로, 가끔] */
  dust: [string, string];
  hello: string;
  rub: string[];
  idle: string[];
};

export const ROCK_KINDS: RockKind[] = [
  {
    id: "tofu",
    name: "두부",
    to: "두부로",
    price: 20,
    desc: "모서리가 말랑해요. 살살 문질러 주세요.",
    palette: { id: "tofu", name: "두부", rough: ["#f3ead2", "#dccfae"], round: ["#fffaea", "#eadfc2"] },
    dust: ["#efe4c6", "#d9caa2"],
    hello: "오늘은 두부예요. 살살 부탁해요.",
    rub: ["으깨지면 안 돼요…", "말랑말랑. 퇴근 생각도 말랑말랑.", "콩가루 날려요~"],
    idle: ["점심은 순두부 어때요? 아, 저는 빼고요.", "저보다 멘탈이 단단하시네요."],
  },
  {
    id: "soap",
    name: "비누",
    to: "비누로",
    price: 25,
    desc: "문지르면 거품이 나요. 회사 일도 씻어내요.",
    palette: { id: "soap", name: "비누", rough: ["#a5cdbf", "#80ad9f"], round: ["#d3f0e4", "#9fd0bf"] },
    dust: ["#ffffff", "#dff4f7"],
    hello: "오늘은 비누예요. 회사 일은 씻어내요.",
    rub: ["거품 난다~", "미끄러워요. 꽉 잡아요!", "스트레스도 씻기는 중"],
    idle: ["좋은 향 나죠? 퇴근 향이에요.", "퇴근하면 손부터 씻기!"],
  },
  {
    id: "eraser",
    name: "지우개",
    to: "지우개로",
    price: 30,
    desc: "지우개 가루가 나와요. 오늘 실수도 쓱싹.",
    palette: { id: "eraser", name: "지우개", rough: ["#dba39f", "#bd8481"], round: ["#f9ccc6", "#e0a19c"] },
    engrave: "#2f4a60",
    dust: ["#8d7f80", "#d99c98"],
    hello: "오늘은 지우개예요. 지우고 싶은 일 있어요?",
    rub: ["지우개 가루 뭉치는 중…", "쓱싹쓱싹. 회의록도 지울까요?", "오늘 실수는 없던 일로."],
    idle: ["월요일은 제가 지워 볼게요.", "볼펜으로 쓴 건 못 지워요. 결재 사인 조심해요."],
  },
  {
    id: "meteor",
    name: "운석",
    to: "운석으로",
    price: 40,
    desc: "우주에서 막 출근했어요. 불티가 날려요.",
    palette: { id: "meteor", name: "운석", rough: ["#77697f", "#4f4459"], round: ["#a99aba", "#6d5d7e"] },
    dust: ["#6b5c78", "#f08a3c"],
    hello: "우주에서 출근했어요. 통근만 45억 년.",
    rub: ["우주 먼지 날려요!", "대기권보다 뜨겁네요.", "별똥별이니까 소원 빌어요. 퇴근이요?"],
    idle: ["우주엔 야근이 없어요. 밤이 안 끝나거든요.", "여기 중력은 월요일에 더 센가 봐요."],
  },
];

/** 특별한 돌을 여는 날. 이날 0시(기기 시각)부터 체크인에 나온다. */
export const KINDS_FROM = "2027-01-01";

export function kindsOpen(dateKey: string): boolean {
  return dateKey >= KINDS_FROM;
}

export function kindById(id: string | undefined): RockKind | undefined {
  return ROCK_KINDS.find((k) => k.id === id);
}

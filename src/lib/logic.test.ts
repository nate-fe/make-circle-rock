import type { SaveData } from "./types";
import { describe, expect, it } from "vitest";
import { maxLevel, roundness, levelOf } from "./checkin";
import { formatRecord, recordMs, recordPhrase } from "./record";
import { atTime } from "./date";
import { CHEAT, RUB_PER_LEVEL } from "./config";
import { newBucket, takeRubs } from "./input";
import { addDays, dateKey, isNewYear } from "./date";
import { rockColors, rockShape } from "./shape";
import { takeDayOff, setColor, applyCheat, canOfferCheat, markOffer, bestRecord, checkIn, defaultSave, rollover, rub, stamp, editTimes, buy, wearItem, type GameEvent } from "./state";
import { clockInfo, canStamp } from "./clock";
import { exchangeKind } from "./state";
import { ROCK_KINDS } from "./kinds";
import { TERMS, termOf, termOnDate } from "./season";
import { stageName } from "./config";

describe("maxLevel", () => {
  it("올림으로 계산한다", () => {
    expect(maxLevel("09:00", "18:00")).toBe(9);
    expect(maxLevel("09:00", "17:30")).toBe(9);
    expect(maxLevel("13:00", "18:00")).toBe(5);
    expect(maxLevel("09:00", "08:00")).toBe(0);
    expect(maxLevel("00:00", "23:59")).toBe(16);
  });
});

describe("초당 문지름 제한", () => {
  it("1초에 12번까지만 인정, 시간이 지나면 다시 찬다", () => {
    const b = newBucket(0);
    let got = 0;
    for (let i = 0; i < 20; i++) got += takeRubs(b, 4, i * 10); // 0.2초 동안 80번 시도
    expect(got).toBe(14); // 처음 모아둔 12 + 0.2초 동안 찬 2
    expect(takeRubs(b, 4, 200)).toBe(0);
    expect(takeRubs(b, 20, 1200)).toBe(12);
  });
});

describe("shape", () => {
  it("같은 날은 같은 돌, 다른 날은 다른 돌", () => {
    expect(rockShape("2026-11-06", 0).path).toBe(rockShape("2026-11-06", 0).path);
    expect(rockShape("2026-11-06", 0).path).not.toBe(rockShape("2026-11-07", 0).path);
  });
  it("t=1이면 시드와 상관없이 같은 원", () => {
    expect(rockShape("2026-11-06", 1).path).toBe(rockShape("2026-01-01", 1).path);
    expect(rockShape("2026-11-06", 1).tilt).toBe(0);
  });
  it("t=0이면 각진 직선", () => {
    expect(rockShape("2026-11-06", 0).path).not.toContain("C");
  });
});

describe("state", () => {
  const morning = new Date(2026, 10, 6, 8, 30);
  const evening = new Date(2026, 10, 6, 18, 5);

  it("로컬 날짜 키", () => {
    expect(dateKey(new Date(2026, 10, 6, 0, 30))).toBe("2026-11-06");
  });

  const L = RUB_PER_LEVEL;

  const at = (h: number, m = 0) => new Date(2026, 10, 6, h, m);

  it("시간 제한 없이 문지르기로 레벨업·완성·보상", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00");
    expect(s.today!.maxLv).toBe(9);
    const ev: GameEvent[] = [];
    s = rub(s, L, ev, at(8, 40));
    expect(levelOf(s.today!.rub, 9)).toBe(1);
    expect(s.coins).toBe(21);
    s = rub(s, 8 * L, ev, at(9, 5));
    expect(roundness(s.today!.rub, 9)).toBe(1);
    expect(s.today!.done).toBe(true);
    expect(s.coins).toBe(20 + 9 + 5);
    expect(ev.filter((e) => e.type === "done")).toHaveLength(1);
  });

  it("완성 기록 = 출근 시각부터 완성 순간까지", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00");
    const ev: GameEvent[] = [];
    s = rub(s, 4 * L, ev, at(10));
    s = rub(s, 5 * L, ev, at(12, 12));
    expect(recordMs(s.today!)).toBe((3 * 60 + 12) * 60_000);
    expect(recordPhrase(recordMs(s.today!)!)).toBe("출근 3시간 12분 만에");
    s = rub(s, 10, ev, at(15)); // 완성 뒤에 문질러도 기록은 그대로
    expect(recordMs(s.today!)).toBe((3 * 60 + 12) * 60_000);
  });

  it("출근 전에 완성하면 0", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "10:00");
    s = rub(s, L, [], at(8, 50));
    expect(recordMs(s.today!)).toBe(0);
    expect(recordPhrase(0)).toBe("출근 전에");
  });

  it("개인 최고 기록은 같은 레벨끼리 비교", () => {
    const rock = (date: string, maxLv: number, h: number, m: number) => ({
      date, no: 1, name: "a", inT: "09:00", outT: "18:00", maxLv, rub: 0, done: true, stamp: false, wear: [],
      doneAt: atTime(date, "09:00").getTime() + (h * 60 + m) * 60_000,
    });
    const rocks = [rock("2026-11-02", 9, 5, 0), rock("2026-11-03", 9, 3, 30), rock("2026-11-04", 5, 0, 20)];
    expect(bestRecord(rocks, 9)).toBe(210 * 60_000);
    expect(bestRecord(rocks, 9, "2026-11-03")).toBe(300 * 60_000);
    expect(bestRecord(rocks, 8)).toBeNull();
    expect(formatRecord(192 * 60_000)).toBe("3시간 12분");
    expect(formatRecord(42 * 60_000 + 5000)).toBe("42분");
    expect(formatRecord(20_000)).toBe("1분 미만");
  });

  it("시간을 줄이면 바로 완성, 늘리면 미완성 (보너스 재지급 없음)", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00");
    const ev: GameEvent[] = [];
    s = rub(s, 5 * L, ev, at(10));
    s = editTimes(s, morning, "13:00", "18:00", ev);
    expect(s.today!.done).toBe(true);
    const coins = s.coins;
    s = editTimes(s, morning, "09:00", "18:00", ev);
    expect(s.today!.done).toBe(false);
    s = rub(s, 4 * L, ev, at(11));
    expect(s.today!.done).toBe(true);
    expect(s.coins).toBe(coins + 4); // Lv.6~9 레벨 보상만, 완성 보너스 없음
  });

  it("줄였다가 늘리면 문지른 만큼의 모양으로 돌아간다 (완성 뒤 더 문지른 건 안 셈)", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00"); // Lv.9
    const ev: GameEvent[] = [];
    s = rub(s, 5 * L, ev, at(10));
    s = editTimes(s, at(10), "09:00", "14:00", ev); // Lv.5 → 바로 완성
    expect(s.today!.done).toBe(true);
    expect(s.today!.doneAt).toBeDefined();
    s = rub(s, 3 * L, ev, at(11)); // 완성 뒤에 더 문질러도
    expect(s.today!.rub).toBe(5 * L); // 세지 않는다
    s = editTimes(s, at(11), "09:00", "18:00", ev); // 다시 Lv.9
    expect(s.today!.done).toBe(false);
    expect(s.today!.doneAt).toBeUndefined(); // 완성 기록도 지움
    expect(roundness(s.today!.rub, s.today!.maxLv)).toBeCloseTo(5 / 9);
    expect(levelOf(s.today!.rub, s.today!.maxLv)).toBe(5);
  });

  it("도장은 퇴근 시간 이후 1회", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00");
    expect(canStamp(s.today, morning)).toBe(false);
    expect(clockInfo(s.today, morning).phase).toBe("before");
    const ev: GameEvent[] = [];
    s = stamp(s, evening, ev);
    expect(s.today!.stamp).toBe(true);
    expect(s.coins).toBe(40);
    s = stamp(s, evening, ev);
    expect(s.coins).toBe(40);
  });

  it("자정이 지나면 어제 돌이 진열장으로", () => {
    let s = checkIn(defaultSave(), morning, "09:00", "18:00");
    s = rub(s, 10, []);
    s = rollover(s, new Date(2026, 10, 7, 0, 0, 1));
    expect(s.today).toBeNull();
    expect(s.shelf).toHaveLength(1);
    expect(s.shelf[0].rub).toBe(10);
  });

  it("5개 완성하면 사원 승진", () => {
    let s = defaultSave();
    const ev: GameEvent[] = [];
    for (let d = 2; d <= 6; d++) {
      s = rollover(s, new Date(2026, 10, d, 9));
      s = checkIn(s, new Date(2026, 10, d, 9), "09:00", "10:00");
      s = rub(s, L, ev);
    }
    expect(s.rank).toBe(1);
    expect(ev.some((e) => e.type === "promote")).toBe(true);
    expect(s.streak).toBe(5);
  });

  it("같은 부위는 하나만", () => {
    let s = { ...defaultSave(), coins: 1000 };
    s = buy(s, "hardhat");
    s = buy(s, "crown");
    expect(s.wear).toEqual(["crown"]);
    s = wearItem(s, "hardhat");
    expect(s.wear).toEqual(["hardhat"]);
  });
});

describe("광고 치트키", () => {
  const base = { date: "2026-11-06", no: 1, name: "a", inT: "09:00", outT: "18:00", maxLv: 9, done: false, stamp: false, wear: [] };

  it("Lv.1 넘긴 뒤, 하루 정해진 횟수까지, 닫으면 그날은 끝", () => {
    expect(canOfferCheat({ ...base, rub: 10 })).toBe(false);
    expect(canOfferCheat({ ...base, rub: RUB_PER_LEVEL })).toBe(true);
    expect(canOfferCheat({ ...base, rub: RUB_PER_LEVEL, offers: CHEAT.offersPerDay })).toBe(false);
    expect(canOfferCheat({ ...base, rub: RUB_PER_LEVEL, offerOff: true })).toBe(false);
    let s: SaveData = { ...defaultSave(), today: { ...base, rub: RUB_PER_LEVEL } };
    for (let i = 0; i < CHEAT.offersPerDay - 1; i++) s = markOffer(s, false);
    expect(canOfferCheat(s.today)).toBe(true);
    s = markOffer(s, false);
    expect(canOfferCheat(s.today)).toBe(false);
  });

  it("치트 쓴 날은 개인 최고에서 빠진다", () => {
    const at = (h: number) => atTime("2026-11-06", "09:00").getTime() + h * 3_600_000;
    const rocks = [
      { ...base, date: "2026-11-05", rub: 0, done: true, doneAt: atTime("2026-11-05", "09:00").getTime() + 4 * 3_600_000 },
      { ...base, rub: 0, done: true, doneAt: at(1), cheats: 1 },
    ];
    expect(bestRecord(rocks, 9)).toBe(4 * 3_600_000);
    expect(applyCheat({ ...defaultSave(), today: { ...base, rub: 0 } }).today!.cheats).toBe(1);
  });
});

describe("돌 색깔", () => {
  it("고른 색은 오늘 돌과 내일 새 돌에 적용, 진열장엔 그날 색으로 남는다", () => {
    const day1 = new Date(2026, 10, 5, 9);
    let s = checkIn(defaultSave(), day1, "09:00", "18:00");
    expect(s.today!.color).toBeUndefined(); // 기본 회색
    s = setColor(s, "jade");
    expect(s.today!.color).toBe("jade");
    s = rollover(s, new Date(2026, 10, 6, 9));
    s = setColor(s, "rose");
    s = checkIn(s, new Date(2026, 10, 6, 9), "09:00", "18:00");
    expect(s.today!.color).toBe("rose");
    expect(s.shelf[0].color).toBe("jade");
  });

  it("색에 따라 돌 색이 달라지고, 모르는 색은 회색", () => {
    expect(rockColors(0, "jade").light).not.toBe(rockColors(0).light);
    expect(rockColors(1, "nope").light).toBe(rockColors(1, "gray").light);
  });

  it("직접 고른 색: 다 문지르면 그 색 그대로, 처음엔 더 칙칙하고 어둡게", () => {
    expect(rockColors(1, "#3366FF").light).toBe("#3366ff");
    const rough = rockColors(0, "#3366ff").light;
    expect(rough).not.toBe("#3366ff");
    const lum = (h: string) => [1, 3, 5].reduce((a, i) => a + parseInt(h.slice(i, i + 2), 16), 0);
    expect(lum(rough)).toBeLessThan(lum("#3366ff"));
    expect(rockColors(1, "#33f").light).toBe(rockColors(1, "gray").light); // 잘못된 값은 회색
  });
});

it("떡국은 매년 1월 1일에만", () => {
  expect(["2027-01-01", "2028-01-01"].every(isNewYear)).toBe(true);
  expect(["2026-12-31", "2027-01-02", "2027-11-01", "2027-01-11", "swatch"].some(isNewYear)).toBe(false);
});

describe("절기", () => {
  const year = (y: number) => {
    const hits: [string, string][] = [];
    for (let d = `${y}-01-01`; d <= `${y}-12-31`; d = addDays(d, 1)) {
      const t = termOnDate(d);
      if (t) hits.push([t.name, d.slice(5)]);
    }
    return hits;
  };

  it("소한·대한·입춘·우수가 공식 날짜와 같다", () => {
    const four = (y: number) => year(y).slice(0, 4).map((h) => h[1]);
    expect(four(2024)).toEqual(["01-06", "01-20", "02-04", "02-19"]);
    expect(four(2025)).toEqual(["01-05", "01-20", "02-03", "02-18"]);
    expect(four(2026)).toEqual(["01-05", "01-20", "02-04", "02-19"]);
    expect(four(2027)).toEqual(["01-05", "01-20", "02-04", "02-19"]);
  });
  it("2027년 날짜가 공개된 절기표와 같다", () => {
    const by = Object.fromEntries(year(2027));
    expect(by).toMatchObject({
      경칩: "03-06",
      춘분: "03-21",
      망종: "06-06",
      하지: "06-21",
      소서: "07-07",
      대서: "07-23",
      입추: "08-08",
      추분: "09-23",
      한로: "10-08",
      상강: "10-24",
      입동: "11-08",
      소설: "11-22",
      대설: "12-07",
      동지: "12-22",
    });
  });
  it("한 해에 24절기가 순서대로 하루씩", () => {
    for (let y = 2027; y <= 2036; y++) expect(year(y).map((h) => h[0])).toEqual(TERMS.map((t) => t.name));
  });
  it("소품을 시작하기 전 돌은 그대로", () => {
    expect(termOnDate("2026-12-22")?.id).toBe("dongji");
    expect(termOf("2026-12-22")).toBeUndefined();
    expect(termOf("2027-12-22")?.id).toBe("dongji");
    expect(termOf("swatch")).toBeUndefined();
  });
});

describe("도장 보상은 하루 한 번", () => {
  const at = (d: number, h: number) => new Date(2026, 10, d, h);

  it("도장 찍고 휴무로 바꿨다가 다시 출근해도 또 주지 않는다", () => {
    let s = stamp(checkIn(defaultSave(), at(6, 9), "09:00", "18:00"), at(6, 19), []);
    const coins = s.coins;
    expect(coins).toBe(40);
    for (let i = 0; i < 3; i++) {
      s = takeDayOff(s, at(6, 19));
      s = editTimes(s, at(6, 19), "09:00", "18:00", []);
      const ev: GameEvent[] = [];
      s = stamp(s, at(6, 19), ev);
      expect(s.today!.stamp).toBe(true); // 도장은 다시 찍힌다
      expect(ev).toEqual([{ type: "stamp", paid: false }]);
      expect(s.coins).toBe(coins);
    }
  });
  it("다음 날에는 다시 받는다", () => {
    let s = stamp(checkIn(defaultSave(), at(5, 9), "09:00", "18:00"), at(5, 19), []);
    s = checkIn(rollover(s, at(6, 9)), at(6, 9), "09:00", "18:00");
    const ev: GameEvent[] = [];
    s = stamp(s, at(6, 19), ev);
    expect(ev).toEqual([{ type: "stamp", paid: true }]);
    expect(s.coins).toBe(60);
  });
});

describe("특별한 돌", () => {
  const now = new Date(2027, 0, 6, 9);
  const start = (coins: number) => checkIn({ ...defaultSave(), coins }, now, "09:00", "18:00");

  it("포인트를 내고 바꾸고, 하루에 한 번만 바꾼다", () => {
    const s = exchangeKind(start(100), "meteor");
    expect(s.today!.kind).toBe("meteor");
    expect(s.coins).toBe(60);
    expect(exchangeKind(s, "tofu")).toBe(s);
    expect(exchangeKind(s, "meteor")).toBe(s);
  });
  it("포인트가 모자라거나, 없는 돌이거나, 출근 전·휴무면 그대로", () => {
    const poor = start(19);
    expect(exchangeKind(poor, "tofu")).toBe(poor);
    expect(exchangeKind(start(20), "tofu").coins).toBe(0);
    const s = start(100);
    expect(exchangeKind(s, "nope")).toBe(s);
    const none = { ...defaultSave(), coins: 100 };
    expect(exchangeKind(none, "tofu")).toBe(none);
    const off = takeDayOff(none, now);
    expect(exchangeKind(off, "tofu")).toBe(off);
  });
  it("문지름과 완성 조건은 그대로, 시간을 고쳐도 돌은 유지", () => {
    let s = rub(start(100), 500, [], now);
    s = exchangeKind(s, "soap");
    expect(s.today!.rub).toBe(500);
    s = editTimes(s, now, "09:00", "12:00", []);
    expect(s.today).toMatchObject({ kind: "soap", maxLv: 3, done: false });
    s = rub(s, 3 * RUB_PER_LEVEL - 500, [], now);
    expect(s.today!.done).toBe(true);
  });
  it("안 문지르고 쉬면 돌려받고, 문지른 뒤엔 안 돌려받는다", () => {
    const s = exchangeKind(start(100), "eraser");
    const off = takeDayOff(s, now);
    expect(off.coins).toBe(100);
    expect(off.today!.kind).toBeUndefined();
    expect(takeDayOff(off, now).coins).toBe(100);
    expect(takeDayOff(rub(s, 10, [], now), now).coins).toBe(70);
  });
  it("진열장에 남고 다음 날은 보통 돌", () => {
    const next = new Date(2027, 0, 7, 9);
    const s = checkIn(rollover(exchangeKind(start(100), "tofu"), next), next, "09:00", "18:00");
    expect(s.shelf[0].kind).toBe("tofu");
    expect(s.today!.kind).toBeUndefined();
  });
  it("2027년 1월 1일 0시부터 열린다", () => {
    const eve = new Date(2026, 11, 31, 23, 59, 59);
    const s = checkIn({ ...defaultSave(), coins: 100 }, eve, "09:00", "18:00");
    expect(exchangeKind(s, "tofu")).toBe(s);
    const open = new Date(2027, 0, 1, 0, 0, 0);
    const n = exchangeKind(checkIn(rollover(s, open), open, "09:00", "18:00"), "tofu");
    expect(n.today!.kind).toBe("tofu");
  });
  it("색과 단계 이름", () => {
    for (const k of ROCK_KINDS) expect(rockColors(1, "jade", k.id).light).toBe(k.palette.round[0]);
    expect(stageName(1, "두부")).toBe("퇴근두부");
    expect(stageName(1)).toBe("퇴근돌");
  });
});

describe("연속 출근", () => {
  const day = (d: number) => new Date(2026, 10, d, 9); // 2026-11-02는 월요일
  const work = (s: SaveData, d: number) => checkIn(rollover(s, day(d)), day(d), "09:00", "18:00");
  const off = (s: SaveData, d: number) => takeDayOff({ ...rollover(s, day(d)), today: null }, day(d));

  it("같은 날 휴무와 출근을 오가도 하루만 센다", () => {
    let s = work(work(defaultSave(), 2), 3);
    expect(s.streak).toBe(2);
    for (let i = 0; i < 3; i++) {
      s = off(s, 3);
      expect(s.streak).toBe(1); // 휴무로 바꾸면 오늘 몫은 빠진다
      s = editTimes(s, day(3), "09:00", "18:00", []);
      expect(s.streak).toBe(2);
    }
    expect(s.best).toBe(2);
  });

  it("휴무와 주말은 건너뛰고, 빠진 평일이 있으면 1부터", () => {
    let s = off(work(defaultSave(), 5), 6); // 목 출근, 금 휴무
    s = work(s, 9); // 월
    expect(s.streak).toBe(2);
    expect(work(s, 11).streak).toBe(1); // 화요일이 빠짐
  });

  it("이미 부풀려져 저장된 일수도 다음 출근 때 바로잡힌다", () => {
    const s = { ...work(work(defaultSave(), 2), 3), streak: 50 };
    expect(work(s, 4).streak).toBe(3);
  });
});

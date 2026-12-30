import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSaver } from "./saver";

describe("저장 모으기", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("쉬지 않고 바뀌어도 250ms마다 최신 값을 저장한다", () => {
    let value = 0;
    const saved: number[] = [];
    const saver = createSaver(() => saved.push(value), 250);
    for (let i = 0; i < 10; i++) {
      value++;
      saver.schedule();
      vi.advanceTimersByTime(100);
    }
    expect(saved).toEqual([3, 6, 9]);
    vi.advanceTimersByTime(250);
    expect(saved).toEqual([3, 6, 9, 10]);
  });

  it("flush는 밀린 변경을 바로 한 번만 저장한다", () => {
    const write = vi.fn();
    const saver = createSaver(write, 250);
    saver.schedule();
    saver.flush();
    expect(write).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1000);
    expect(write).toHaveBeenCalledTimes(1);
  });

  it("바뀐 게 없으면 flush해도 저장하지 않는다", () => {
    const write = vi.fn();
    createSaver(write, 250).flush();
    expect(write).not.toHaveBeenCalled();
  });
});

export type Saver = {
  /** 바뀐 내용이 있음을 알린다. 첫 변경 뒤 delayMs가 지나면 그 순간의 최신 값을 저장한다. */
  schedule: () => void;
  /** 아직 저장 안 한 변경이 있으면 지금 바로 저장한다. 없으면 아무것도 안 한다. */
  flush: () => void;
};

/**
 * 저장을 모아서 한다. 변경이 이어져도 예약을 미루지 않으므로 (디바운스가 아님)
 * 쉬지 않고 문지르는 동안에도 delayMs마다 저장된다.
 */
export function createSaver(write: () => void, delayMs: number): Saver {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const flush = () => {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    write();
  };
  return {
    schedule: () => {
      if (timer === undefined) timer = setTimeout(flush, delayMs);
    },
    flush,
  };
}

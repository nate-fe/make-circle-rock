"use client";

import RockSvg from "./RockSvg";
import { CoinIcon } from "./Icons";
import { ROCK_KINDS } from "@/lib/kinds";

type Props = {
  value?: string;
  coins: number;
  /** 보통 돌 칸에 보여줄 색 */
  color: string;
  onChange: (id: string | undefined) => void;
};

/** 오늘의 돌 고르기: 보통 돌(무료) + 포인트로 바꾸는 특별한 돌 */
export default function KindPicker({ value, coins, color, onChange }: Props) {
  return (
    <div className="kinds" role="radiogroup" aria-label="오늘의 돌">
      <button type="button" role="radio" aria-checked={!value} className={`kind ${value ? "" : "is-on"}`} onClick={() => onChange(undefined)}>
        <RockSvg seed="swatch" t={0.35} color={color} thumb className="kind__rock" />
        <span className="kind__name">보통 돌</span>
        <span className="kind__price">무료</span>
      </button>
      {ROCK_KINDS.map((k) => {
        const short = k.price - coins;
        return (
          <button
            key={k.id}
            type="button"
            role="radio"
            aria-checked={value === k.id}
            aria-label={`${k.name}, ${k.price}포인트${short > 0 ? `, ${short}포인트 모자라요` : ""}`}
            disabled={short > 0}
            className={`kind ${value === k.id ? "is-on" : ""}`}
            onClick={() => onChange(k.id)}
          >
            <RockSvg seed="swatch" t={0.35} kind={k.id} thumb className="kind__rock" />
            <span className="kind__name">{k.name}</span>
            <span className="kind__price">
              <CoinIcon size={12} /> {k.price}
            </span>
          </button>
        );
      })}
    </div>
  );
}

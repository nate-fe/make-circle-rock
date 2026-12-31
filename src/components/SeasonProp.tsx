import type { Geo } from "@/lib/items";
import type { TermId } from "@/lib/season";

const INK = "#3a342e";
const line = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** 소한: 군고구마 봉투. (0, 0)이 봉투 입구 가운데 */
function SweetPotato() {
  return (
    <g>
      <ellipse cx={6} cy={42} rx={54} ry={6} fill="#4a3f33" opacity={0.16} />
      {/* 봉투 위로 나온 고구마 */}
      <path d="M-36 12 C-44 -4 -34 -22 -22 -20 C-10 -18 -8 0 -12 14 Z" fill="#8c4560" {...line} />
      <path d="M-16 12 C-20 -10 -8 -28 4 -23 C15 -18 12 2 6 14 Z" fill="#a0526c" {...line} />
      <path d="M-29 -10 q4 -3 7 -1 M-7 -11 q5 -3 9 0" fill="none" stroke="#6d3148" strokeWidth={1.8} strokeLinecap="round" />
      {/* 종이봉투 */}
      <path d="M-44 4 L-37 9 L-30 3 L-22 9 L-14 3 L-6 9 L2 3 L10 8 L14 4 L11 41 H-40 Z" fill="#d9b88a" {...line} />
      <path d="M-34 16 L-32 36 M4 16 L3 36" fill="none" stroke="#b58f5c" strokeWidth={1.6} strokeLinecap="round" />
      {/* 반으로 가른 고구마 */}
      <g transform="translate(36 30) rotate(-14)">
        <path d="M-25 2 C-24 -13 12 -16 26 -3 C24 12 -20 16 -25 2 Z" fill="#8c4560" {...line} />
        <path d="M-20 0 C-18 -10 10 -12 21 -3 C16 5 -16 9 -20 0 Z" fill="#f6b83f" />
        <path d="M-12 -2 Q0 -7 12 -4" fill="none" stroke="#ffe08a" strokeWidth={2.4} strokeLinecap="round" />
      </g>
      {/* 김 */}
      <g fill="none" stroke="#a89c8a" strokeWidth={2.2} strokeLinecap="round" opacity={0.75}>
        <path d="M30 8 q-5 -6 0 -11 q5 -6 0 -12" />
        <path d="M43 6 q-5 -6 0 -11 q4 -5 0 -9" />
      </g>
    </g>
  );
}

/** 대한: 털모자. (0, 0)이 접단 아래 가운데, 폭 약 120 */
function WoolHat() {
  return (
    <g>
      <path d="M-50 -8 C-52 -46 -28 -62 0 -62 C28 -62 52 -46 50 -8 Z" fill="#c9503c" {...line} />
      <path d="M-49 -24 L-36 -32 L-24 -24 L-12 -32 L0 -24 L12 -32 L24 -24 L36 -32 L49 -24" fill="none" stroke="#fff3df" strokeWidth={4} strokeLinejoin="round" />
      <path d="M-34 -44 h.1 M-12 -46 h.1 M12 -46 h.1 M34 -44 h.1" stroke="#fff3df" strokeWidth={5} strokeLinecap="round" />
      <rect x={-59} y={-14} width={118} height={18} rx={9} fill="#fff3df" {...line} />
      <path d="M-40 -9 v8 M-24 -9 v8 M-8 -9 v8 M8 -9 v8 M24 -9 v8 M40 -9 v8" stroke="#d8c5a4" strokeWidth={2} strokeLinecap="round" />
      <circle cx={0} cy={-66} r={12} fill="#fff3df" {...line} />
      <path d="M-5 -70 q3 -3 6 -1 M1 -62 q4 0 5 -4" fill="none" stroke="#d8c5a4" strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** 귀마개 한 짝. (0, 0)이 가운데 */
function Earmuff() {
  return (
    <g>
      <ellipse rx={15} ry={20} fill="#c9503c" {...line} />
      <path d="M-6 -9 q4 -4 8 -1 M-8 3 q4 -4 8 0 M0 11 q4 -4 7 -1" fill="none" stroke="#f0a390" strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** 입춘: 세로 글씨 종이 한 장. (0, 0)이 가운데. mini면 글자를 붓 자국으로 */
function Scroll({ text, mini }: { text: string; mini?: boolean }) {
  return (
    <g>
      <rect x={-13} y={-45} width={26} height={90} fill="#fffaf0" {...line} strokeWidth={1.8} />
      {Array.from(text).map((c, i) =>
        mini ? (
          <rect key={i} x={-6} y={-37 + i * 21} width={12} height={12} rx={3} fill={INK} />
        ) : (
          <text key={i} x={0} y={-25 + i * 21} textAnchor="middle" fontSize={22} fill={INK} fontFamily="Gaegu, sans-serif" fontWeight={700} className="font-display">
            {c}
          </text>
        ),
      )}
    </g>
  );
}

/** 우수: 우산. (0, 0)이 우산 아랫단 가운데, 폭 약 200. 돌 뒤에 세워서 머리 위를 덮는다. */
function Umbrella({ pole }: { pole: number }) {
  return (
    <g>
      <path d={`M0 -48 V${pole}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M0 -48 V${pole}`} stroke="#b98d5b" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M0 -62 V-52" {...line} strokeWidth={4} />
      <path d="M-100 0 C-94 -38 -48 -56 0 -56 C48 -56 94 -38 100 0 Q83 -12 66 0 Q50 -12 33 0 Q17 -12 0 0 Q-17 -12 -33 0 Q-50 -12 -66 0 Q-83 -12 -100 0 Z" fill="#6f9fc0" {...line} strokeWidth={2.4} />
      <path d="M-33 0 C-32 -26 -16 -48 0 -56 C16 -48 32 -26 33 0 Q17 -12 0 0 Q-17 -12 -33 0 Z" fill="#94bdd6" {...line} strokeWidth={1.8} />
      <path d="M-66 0 C-62 -28 -32 -50 0 -56 C32 -50 62 -28 66 0" fill="none" {...line} strokeWidth={1.8} />
      <path d="M-82 -18 Q-68 -36 -46 -44" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Drops({ at }: { at: [number, number][] }) {
  return (
    <g fill="#9cc7de" stroke="#5d87a8" strokeWidth={1.4}>
      {at.map(([x, y]) => (
        <path key={`${x}`} d={`M${x} ${y} q-6 9 0 12 q6 -3 0 -12 Z`} />
      ))}
    </g>
  );
}

type Props = {
  term: TermId;
  geo: Geo;
  tilt: number;
  /** 돌 뒤에 그릴 것(back), 돌에 붙이는 것(on: 산 꾸밈보다 아래), 맨 앞에 놓는 것(front) */
  layer: "back" | "on" | "front";
  /** 이미 쓴 머리·얼굴 꾸밈이 있으면 그쪽이 먼저 */
  hatTaken: boolean;
  earsTaken: boolean;
  thumb: boolean;
};

/** 절기 당일 돌 곁에 놓이거나 돌에 입히는 소품 */
export default function SeasonProp({ term, geo, tilt, layer, hatTaken, earsTaken, thumb }: Props) {
  const { cx, cy, box } = geo;
  const turn = `rotate(${tilt} ${cx} ${cy})`;

  if (term === "usu" && layer === "back") {
    return (
      <g data-season={term} pointerEvents="none">
        <g transform={`translate(${cx + 6} ${cy - 104}) rotate(5)`}>
          <Umbrella pole={110} />
        </g>
        {!thumb && (
          <Drops
            at={[
              [cx - 122, cy - 78],
              [cx - 134, cy - 20],
              [cx - 118, cy + 34],
              [cx + 124, cy - 62],
              [cx + 136, cy - 4],
              [cx + 120, cy + 46],
            ]}
          />
        )}
      </g>
    );
  }
  if (term === "ipchun" && layer === "on") {
    return (
      <g data-season={term} pointerEvents="none" transform={turn}>
        <g transform={`translate(${cx + 77} ${cy - 2}) rotate(7)`}>
          <Scroll text="입춘대길" mini={thumb} />
        </g>
        <g transform={`translate(${cx - 77} ${cy - 2}) rotate(-7)`}>
          <Scroll text="건양다경" mini={thumb} />
        </g>
      </g>
    );
  }
  if (term === "daehan" && layer === "on" && !hatTaken) {
    return (
      <g data-season={term} pointerEvents="none" transform={turn}>
        {!earsTaken && (
          <>
            <g transform={`translate(${box.minX + 4} ${cy - 14})`}>
              <Earmuff />
            </g>
            <g transform={`translate(${box.maxX - 4} ${cy - 14})`}>
              <Earmuff />
            </g>
          </>
        )}
        <g transform={`translate(${cx} ${box.minY + 14})`}>
          <WoolHat />
        </g>
      </g>
    );
  }
  if (term === "daehan" && layer === "front" && hatTaken) {
    // 쓴 모자가 있으면 털모자는 옆에 내려놓는다
    return (
      <g data-season={term} pointerEvents="none" transform={`translate(${cx - 68} ${thumb ? cy + 104 : cy + 124}) scale(0.72)`}>
        <WoolHat />
      </g>
    );
  }
  if (term === "sohan" && layer === "front") {
    return (
      <g data-season={term} pointerEvents="none" transform={`translate(${cx + 4} ${thumb ? cy + 66 : cy + 98})`}>
        <SweetPotato />
      </g>
    );
  }
  return null;
}

/** 돌이 없는 휴무 화면에 혼자 놓이는 소품 */
export function SeasonAlone({ term }: { term: TermId }) {
  if (term === "sohan") return <SweetPotato />;
  if (term === "daehan")
    return (
      <g transform="translate(0 46)">
        <WoolHat />
      </g>
    );
  if (term === "ipchun")
    return (
      <g transform="translate(0 9) scale(0.8)">
        <g transform="translate(24 0) rotate(7)">
          <Scroll text="입춘대길" />
        </g>
        <g transform="translate(-24 0) rotate(-7)">
          <Scroll text="건양다경" />
        </g>
      </g>
    );
  return (
    <g transform="translate(0 14) scale(0.56)">
      <Umbrella pole={56} />
    </g>
  );
}

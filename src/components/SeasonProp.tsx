import type { ReactNode } from "react";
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

// ───────── 봄 ─────────

/** 경칩: 개구리 */
function Frog() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={38} ry={5} fill="#4a3f33" opacity={0.16} />
      <path d="M-20 30 C-42 20 -42 40 -34 40 H-14 Z M20 30 C42 20 42 40 34 40 H14 Z" fill="#6fa656" {...line} />
      <path d="M-30 14 C-32 -12 32 -12 30 14 C30 34 18 40 0 40 C-18 40 -30 34 -30 14 Z" fill="#86bd67" {...line} />
      <path d="M-15 26 C-12 18 12 18 15 26 C14 37 -14 37 -15 26 Z" fill="#eef3cf" />
      <circle cx={-15} cy={-8} r={10} fill="#86bd67" {...line} />
      <circle cx={15} cy={-8} r={10} fill="#86bd67" {...line} />
      <circle cx={-15} cy={-9} r={5} fill={INK} />
      <circle cx={15} cy={-9} r={5} fill={INK} />
      <circle cx={-13.4} cy={-11} r={1.6} fill="#fff" />
      <circle cx={16.6} cy={-11} r={1.6} fill="#fff" />
      <path d="M-10 9 Q0 17 10 9" fill="none" {...line} />
      <circle cx={-20} cy={8} r={4} fill="#e98b7a" opacity={0.6} />
      <circle cx={20} cy={8} r={4} fill="#e98b7a" opacity={0.6} />
      <path d="M-12 40 v-7 M12 40 v-7" {...line} />
    </g>
  );
}

/** 춘분: 나비. (0, 0)이 몸통 */
function Butterfly({ fill, dot }: { fill: string; dot: string }) {
  return (
    <g>
      <path d="M0 -2 C-8 -24 -30 -22 -25 -5 C-23 2 -10 3 0 1 C-14 3 -22 12 -14 18 C-7 22 -1 12 0 4 C1 12 7 22 14 18 C22 12 14 3 0 1 C10 3 23 2 25 -5 C30 -22 8 -24 0 -2 Z" fill={fill} {...line} />
      <circle cx={-16} cy={-9} r={3.6} fill={dot} />
      <circle cx={16} cy={-9} r={3.6} fill={dot} />
      <path d="M0 -6 V11" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M0 -6 Q-3 -16 -8 -18 M0 -6 Q3 -16 8 -18" fill="none" {...line} strokeWidth={1.6} />
    </g>
  );
}

/** 청명: 진달래 화전 */
function FlowerCakes() {
  const cakes = [
    [-25, 14],
    [25, 14],
    [0, 6],
  ];
  return (
    <g>
      <ellipse cx={0} cy={36} rx={50} ry={6} fill="#4a3f33" opacity={0.16} />
      <path d="M-56 18 C-46 38 46 38 56 18 Z" fill="#b9cfc0" {...line} />
      <ellipse cx={0} cy={18} rx={56} ry={15} fill="#d6e4d8" {...line} />
      {cakes.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={3} rx={22} ry={10} fill="#e0cfa4" {...line} strokeWidth={1.8} />
          <ellipse cx={0} cy={0} rx={22} ry={10} fill="#fffaf0" {...line} strokeWidth={1.8} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-6} rx={4.2} ry={5.6} transform={`scale(1 0.62) rotate(${a})`} fill="#e77fa8" stroke="#bd4f7d" strokeWidth={1} />
          ))}
          <circle r={1.8} fill="#ffe27a" />
        </g>
      ))}
    </g>
  );
}

/** 곡우: 녹차 */
function GreenTea() {
  return (
    <g>
      <ellipse cx={0} cy={38} rx={50} ry={6} fill="#4a3f33" opacity={0.16} />
      <ellipse cx={0} cy={33} rx={46} ry={7} fill="#c9a77c" {...line} />
      <path d="M-32 2 C-31 22 -20 33 0 33 C20 33 31 22 32 2 Z" fill="#e8efe4" {...line} />
      <path d="M-29 14 Q0 23 29 14" fill="none" stroke="#7fa386" strokeWidth={3} />
      <ellipse cx={0} cy={2} rx={32} ry={9} fill="#e8efe4" {...line} />
      <ellipse cx={0} cy={3} rx={26} ry={6} fill="#a9c566" />
      <path d="M-6 3 q6 -5 13 0 q-7 4 -13 0 Z" fill="#5f8f45" />
      <path d="M33 30 C34 16 48 14 54 18 C52 29 42 33 33 30 Z M34 30 C24 22 30 12 36 9 C41 16 41 25 34 30 Z" fill="#7fb35f" {...line} strokeWidth={1.8} />
      <g fill="none" stroke="#a89c8a" strokeWidth={2.2} strokeLinecap="round" opacity={0.75}>
        <path d="M-9 -12 q-5 -5 0 -9 q4 -4 0 -9" />
        <path d="M8 -12 q-5 -5 0 -9 q4 -4 0 -9" />
      </g>
    </g>
  );
}

// ───────── 여름 ─────────

/** 입하: 밀짚모자. (0, 0)이 챙 가운데 */
function StrawHat() {
  return (
    <g>
      <ellipse cx={0} cy={0} rx={78} ry={13} fill="#e7c678" {...line} />
      <path d="M-66 2 Q0 15 66 2 M-50 -5 Q0 3 50 -5" fill="none" stroke="#c39a45" strokeWidth={1.8} />
      <path d="M-42 -4 C-42 -44 -26 -50 0 -50 C26 -50 42 -44 42 -4 Q0 8 -42 -4 Z" fill="#efd48e" {...line} />
      <path d="M-37 -27 Q0 -19 37 -27 M-30 -40 Q0 -33 30 -40" fill="none" stroke="#c39a45" strokeWidth={1.8} />
      <path d="M-42 -4 C-42 -10 -41 -15 -41 -18 Q0 -7 41 -18 C41 -15 42 -10 42 -4 Q0 8 -42 -4 Z" fill="#c9503c" {...line} />
    </g>
  );
}

/** 소만: 보리 한 단 */
function Barley() {
  const ears = [
    [-22, -9],
    [-9, -3],
    [5, 3],
    [18, 9],
  ];
  return (
    <g>
      <ellipse cx={0} cy={38} rx={56} ry={5} fill="#4a3f33" opacity={0.16} />
      <g transform="translate(0 20)">
        {ears.map(([r, y]) => (
          <g key={r} transform={`translate(-14 ${y * 0.5}) rotate(${r})`}>
            <path d={`M-36 ${-y * 0.6} L20 0`} stroke="#8fae55" strokeWidth={4} strokeLinecap="round" />
            <path d="M24 -4 L72 -12 M28 -3 L76 -4 M28 3 L76 5 M24 4 L70 13" stroke="#b99a3f" strokeWidth={1.3} strokeLinecap="round" />
            {[20, 28, 36, 44].map((x) => (
              <g key={x} fill="#dcc262" stroke="#8a7230" strokeWidth={1.2}>
                <ellipse cx={x} cy={-3.6} rx={5.4} ry={3.4} transform={`rotate(-20 ${x} -3.6)`} />
                <ellipse cx={x} cy={3.6} rx={5.4} ry={3.4} transform={`rotate(20 ${x} 3.6)`} />
              </g>
            ))}
          </g>
        ))}
        <rect x={-22} y={-10} width={9} height={20} rx={3} fill="#c9503c" {...line} strokeWidth={1.8} />
      </g>
    </g>
  );
}

/** 망종: 모내기한 논 한 판 */
function Seedlings() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={56} ry={5} fill="#4a3f33" opacity={0.16} />
      <path d="M-54 18 L-48 38 H48 L54 18 Z" fill="#8a6a48" {...line} />
      <ellipse cx={0} cy={18} rx={54} ry={12} fill="#9cc7d2" {...line} />
      <path d="M-36 15 q6 -3 12 0 M20 24 q6 -3 12 0 M-10 25 q5 -3 10 0" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
      {[
        [-32, 20],
        [-11, 15],
        [11, 21],
        [33, 16],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0 C-2 -14 -8 -24 -13 -28 C-13 -16 -8 -6 0 0 C1 -16 0 -28 2 -38 C7 -26 6 -10 0 0 C6 -8 12 -18 14 -26 C5 -22 0 -12 0 0 Z" fill="#7fb84e" stroke="#4c7a2e" strokeWidth={1.4} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
}

/** 하지: 감자 바구니 */
function Potatoes() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={50} ry={5} fill="#4a3f33" opacity={0.16} />
      {[
        [-24, 6, 17, 13, -12],
        [24, 6, 17, 13, 14],
        [0, -3, 19, 15, 4],
        [-10, 12, 16, 11, 8],
        [13, 13, 15, 11, -8],
      ].map(([x, y, rx, ry, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx={rx} ry={ry} fill="#dcb878" {...line} />
          <path d="M-7 -4 h.1 M4 -6 h.1 M8 2 h.1" stroke="#9a7338" strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-46 14 H46 L37 38 H-37 Z" fill="#b98d5b" {...line} />
      <path d="M-41 26 H41 M-28 15 L-23 37 M-9 15 L-8 37 M9 15 L8 37 M28 15 L23 37" stroke="#8a6238" strokeWidth={2} />
      <rect x={-50} y={10} width={100} height={8} rx={4} fill="#cda471" {...line} />
    </g>
  );
}

/** 소서: 수박 */
function Watermelon() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={56} ry={5} fill="#4a3f33" opacity={0.16} />
      <circle cx={-24} cy={12} r={27} fill="#5f9f55" {...line} />
      <path d="M-24 -15 C-32 0 -32 24 -24 39 M-40 -9 C-50 4 -50 22 -40 33 M-8 -9 C0 4 0 22 -8 33" fill="none" stroke="#2f5f35" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-24 -15 q1 -8 8 -9" fill="none" {...line} strokeWidth={2.6} />
      <path d="M-2 14 A30 30 0 0 0 58 14 Z" transform="rotate(-8 28 14)" fill="#5f9f55" {...line} />
      <g transform="rotate(-8 28 14)">
        <path d="M3 14 A25 25 0 0 0 53 14 Z" fill="#f4f0d2" />
        <path d="M7 14 A21 21 0 0 0 49 14 Z" fill="#e8584f" />
        <path d="M17 20 v3 M28 19 v3 M39 20 v3 M22 28 v2.5 M34 28 v2.5" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
      </g>
    </g>
  );
}

/** 대서: 선풍기 */
function Fan() {
  return (
    <g>
      <ellipse cx={0} cy={41} rx={30} ry={4} fill="#4a3f33" opacity={0.16} />
      <path d="M0 14 V36" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M0 14 V36" stroke="#e8efe9" strokeWidth={5} strokeLinecap="round" />
      <path d="M-23 40 C-22 31 22 31 23 40 Z" fill="#7fb8b0" {...line} />
      <circle cx={0} cy={-5} r={28} fill="#f7fbf8" fillOpacity={0.9} {...line} strokeWidth={2.6} />
      {[0, 120, 240].map((a) => (
        <path key={a} d="M0 0 C-14 -6 -14 -22 -2 -22 C8 -22 7 -8 0 0 Z" transform={`translate(0 -5) rotate(${a})`} fill="#7fb8b0" stroke="#4d8a82" strokeWidth={1.4} />
      ))}
      <path d="M-28 -5 H28 M0 -33 V23 M-20 -25 L20 15 M20 -25 L-20 15" stroke={INK} strokeWidth={0.9} opacity={0.5} />
      <circle cx={0} cy={-5} r={6} fill="#e0643a" {...line} strokeWidth={1.8} />
    </g>
  );
}

// ───────── 가을 ─────────

/** 입추: 고추잠자리. (0, 0)이 몸통 가운데 */
function Dragonfly() {
  return (
    <g>
      <g fill="#e6f1f4" fillOpacity={0.9} {...line} strokeWidth={1.6}>
        <ellipse cx={-21} cy={-9} rx={20} ry={5.5} transform="rotate(14 -21 -9)" />
        <ellipse cx={21} cy={-9} rx={20} ry={5.5} transform="rotate(-14 21 -9)" />
        <ellipse cx={-18} cy={2} rx={17} ry={5} transform="rotate(-14 -18 2)" />
        <ellipse cx={18} cy={2} rx={17} ry={5} transform="rotate(14 18 2)" />
      </g>
      <path d="M0 -8 V32" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M0 -8 V32" stroke="#d8442f" strokeWidth={5} strokeLinecap="round" />
      <path d="M-2.5 8 h5 M-2.5 16 h5 M-2.5 24 h5" stroke="#8f2415" strokeWidth={1.5} />
      <circle cx={0} cy={-15} r={7} fill="#d8442f" {...line} strokeWidth={1.8} />
      <circle cx={-5} cy={-17} r={3.6} fill={INK} />
      <circle cx={5} cy={-17} r={3.6} fill={INK} />
    </g>
  );
}

/** 처서: 귀뚜라미 */
function Cricket() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={38} ry={4} fill="#4a3f33" opacity={0.16} />
      <path d="M-30 2 C-38 -16 -30 -28 -16 -30 M-24 0 C-24 -16 -14 -22 -2 -22" fill="none" {...line} strokeWidth={1.8} />
      <path d="M-14 28 L-20 40 M0 30 L-3 40" fill="none" {...line} strokeWidth={3} />
      <path d="M-18 12 C-10 0 22 2 36 20 C28 34 -8 36 -18 24 Z" fill="#8a5a36" {...line} />
      <path d="M-10 9 C6 4 22 10 34 20 C18 20 0 20 -10 9 Z" fill="#a9744a" {...line} strokeWidth={1.6} />
      <path d="M8 24 L25 -8 L37 40" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M8 24 L25 -8 L37 40" fill="none" stroke="#a9744a" strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={-25} cy={14} r={14} fill="#8a5a36" {...line} />
      <circle cx={-30} cy={11} r={3.6} fill={INK} />
      <circle cx={-31} cy={10} r={1.2} fill="#fff" />
      <path d="M-34 20 q4 4 9 1" fill="none" {...line} strokeWidth={1.8} />
      <path d="M44 -8 V-26 L54 -29 V-11" fill="none" {...line} />
      <ellipse cx={41} cy={-7} rx={4} ry={3} fill={INK} />
      <ellipse cx={51} cy={-10} rx={4} ry={3} fill={INK} />
    </g>
  );
}

/** 백로: 이슬 한 방울. (0, 0)이 가운데 */
function Dew({ r }: { r: number }) {
  return (
    <g>
      <ellipse cx={1} cy={r * 0.35} rx={r} ry={r * 0.9} fill="#2b2824" opacity={0.18} />
      <circle r={r} fill="#d9eef5" fillOpacity={0.8} stroke="#6d9db3" strokeWidth={1.6} />
      <path d={`M${-r * 0.45} ${r * 0.5} Q${r * 0.3} ${r * 0.8} ${r * 0.62} ${r * 0.1}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" opacity={0.8} />
      <circle cx={-r * 0.35} cy={-r * 0.38} r={r * 0.27} fill="#fff" />
    </g>
  );
}

function DewLeaf() {
  return (
    <g>
      <ellipse cx={0} cy={36} rx={48} ry={5} fill="#4a3f33" opacity={0.16} />
      <path d="M-52 26 C-34 -6 24 -8 54 14 C36 40 -20 44 -52 26 Z" fill="#86b06a" {...line} />
      <path d="M-52 26 C-20 16 20 12 54 14 M-24 19 L-14 6 M-22 20 L-8 34 M4 15 L14 3 M6 16 L20 29" fill="none" stroke="#5a8444" strokeWidth={1.8} strokeLinecap="round" />
      <g transform="translate(-14 18)">
        <Dew r={10} />
      </g>
      <g transform="translate(14 12)">
        <Dew r={7} />
      </g>
      <g transform="translate(30 22)">
        <Dew r={5} />
      </g>
    </g>
  );
}

/** 추분: 고개 숙인 벼 */
function Rice() {
  return (
    <g>
      <ellipse cx={0} cy={40} rx={34} ry={4} fill="#4a3f33" opacity={0.16} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          {[
            [8, -26, 34, -8],
            [3, -34, 22, -22],
            [14, -12, 42, 8],
          ].map(([cx, cy, ex, ey]) => (
            <g key={cx}>
              <path d={`M2 38 C4 10 ${cx - 2} ${cy} ${(cx + ex) / 2} ${cy} Q${ex} ${cy} ${ex} ${ey}`} fill="none" stroke="#a88a34" strokeWidth={2.4} strokeLinecap="round" />
              {[0, 1, 2, 3].map((k) => (
                <g key={k} fill="#ebc04f" stroke="#96701d" strokeWidth={1.2}>
                  <ellipse cx={ex - 4} cy={ey - 4 + k * 6} rx={2.8} ry={4.6} transform={`rotate(24 ${ex - 4} ${ey - 4 + k * 6})`} />
                  <ellipse cx={ex + 4} cy={ey - 4 + k * 6} rx={2.8} ry={4.6} transform={`rotate(-24 ${ex + 4} ${ey - 4 + k * 6})`} />
                </g>
              ))}
            </g>
          ))}
          <path d="M1 38 C4 20 10 14 20 12 C16 22 10 32 1 38 Z" fill="#b5b450" stroke="#7d7c2c" strokeWidth={1.4} />
        </g>
      ))}
      <path d="M-9 40 L-6 22 H6 L9 40 Z" fill="#cdb055" {...line} />
      <rect x={-9} y={25} width={18} height={6} rx={3} fill="#c9503c" {...line} strokeWidth={1.6} />
    </g>
  );
}

/** 한로: 국화 화분 */
function Mums() {
  return (
    <g>
      <ellipse cx={0} cy={41} rx={34} ry={4} fill="#4a3f33" opacity={0.16} />
      <path d="M0 24 L-22 2 M0 24 V-8 M0 24 L22 2" stroke="#5a8444" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M-6 18 C-24 24 -34 16 -36 10 C-24 8 -12 10 -6 18 Z M6 18 C24 24 34 16 36 10 C24 8 12 10 6 18 Z" fill="#7aa85e" {...line} strokeWidth={1.6} />
      <path d="M-22 20 H22 L17 40 H-17 Z" fill="#c4734a" {...line} />
      {[
        [-24, -2, "#f6e3a0", "#c9a13a"],
        [24, -2, "#f6e3a0", "#c9a13a"],
        [0, -14, "#f2c443", "#b98517"],
      ].map(([x, y, a, b]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill={a as string} stroke={b as string} strokeWidth={1.2}>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx={0} cy={-11} rx={3.4} ry={6.6} transform={`rotate(${i * 30})`} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cx={0} cy={-5.5} rx={2.8} ry={4.6} transform={`rotate(${i * 45 + 15})`} />
          ))}
          <circle r={3} />
        </g>
      ))}
    </g>
  );
}

const MAPLE = "M0 18 L-1.5 8 L-11 10 L-9 5 L-19 -2 L-14 -4 L-17 -12 L-9 -9 L-7 -4 L-6 -15 L-3 -13 L0 -22 L3 -13 L6 -15 L7 -4 L9 -9 L17 -12 L14 -4 L19 -2 L9 5 L11 10 L1.5 8 Z";

/** 상강: 단풍잎과 감 */
function MapleLeaf({ fill }: { fill: string }) {
  return (
    <g>
      <path d={MAPLE} fill={fill} {...line} strokeWidth={1.6} />
      <path d="M0 8 V-13 M0 5 L-12 -4 M0 5 L12 -4" stroke="#7c2a16" strokeWidth={1.2} opacity={0.6} />
    </g>
  );
}

function Persimmons() {
  return (
    <g>
      <ellipse cx={0} cy={39} rx={52} ry={5} fill="#4a3f33" opacity={0.16} />
      <g transform="translate(-42 22) rotate(-30)">
        <MapleLeaf fill="#d9502f" />
      </g>
      <g transform="translate(44 24) rotate(28)">
        <MapleLeaf fill="#e8963a" />
      </g>
      {[
        [-15, 20],
        [16, 21],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-19 0 C-19 -16 -8 -15 0 -13 C8 -15 19 -16 19 0 C19 13 9 18 0 18 C-9 18 -19 13 -19 0 Z" fill="#ef8a34" {...line} />
          <path d="M-12 2 q1 -7 6 -9" fill="none" stroke="#ffd0a0" strokeWidth={3} strokeLinecap="round" />
          <path d="M0 -12 L-11 -15 L-6 -8 L-7 -3 L0 -7 L7 -3 L6 -8 L11 -15 Z" fill="#7f9a4a" {...line} strokeWidth={1.6} />
          <path d="M0 -12 V-19" {...line} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
}

// ───────── 겨울 ─────────

/** 입동: 김장독과 김치 */
function Kimchi() {
  return (
    <g>
      <ellipse cx={0} cy={41} rx={56} ry={5} fill="#4a3f33" opacity={0.16} />
      <path d="M-44 -4 C-60 10 -54 34 -42 40 H-10 C2 34 8 10 -8 -4 Z" fill="#7a4a30" {...line} />
      <path d="M-47 12 Q-26 19 -5 12" fill="none" stroke="#5a3320" strokeWidth={2} />
      <path d="M-47 20 q0 8 4 13" fill="none" stroke="#b98363" strokeWidth={3} strokeLinecap="round" />
      <rect x={-48} y={-11} width={44} height={9} rx={4.5} fill="#8c583b" {...line} />
      <path d="M-42 -11 C-40 -20 -12 -20 -10 -11 Z" fill="#8c583b" {...line} />
      <circle cx={-26} cy={-20} r={4} fill="#8c583b" {...line} />
      <path d="M8 30 C14 41 48 41 54 30 Z" fill="#e8eef0" {...line} />
      <ellipse cx={31} cy={30} rx={25} ry={6} fill="#fbfaf5" {...line} />
      <path d="M13 28 C10 14 22 8 31 12 C40 6 54 14 49 28 C42 33 20 33 13 28 Z" fill="#d8492f" {...line} />
      <path d="M22 28 C19 20 22 15 26 13 M31 29 V13 M40 28 C43 20 40 15 37 12" fill="none" stroke="#fbe6c2" strokeWidth={3} strokeLinecap="round" />
      <path d="M17 20 h.1 M27 22 h.1 M36 20 h.1 M45 21 h.1" stroke="#8f2415" strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
}

/** 소설: 목도리. 돌에 두른다. half = 돌 반폭 */
function Scarf({ half }: { half: number }) {
  const w = half + 3;
  return (
    <g>
      <g transform={`translate(${half * 0.68} 12)`}>
        <path d="M-10 0 L-14 44 H8 L12 0 Z" fill="#3f7d8c" {...line} />
        <path d="M-12 24 H10 M-13 32 H9" stroke="#f3e6c8" strokeWidth={4} />
        <path d="M-12 44 v7 M-7 44 v8 M-2 44 v7 M3 44 v8 M7 44 v7" {...line} />
      </g>
      <path d={`M${-w} -8 Q0 14 ${w} -8 Q${w + 5} 2 ${w - 1} 9 Q0 31 ${-w + 1} 9 Q${-w - 5} 2 ${-w} -8 Z`} fill="#4c93a3" {...line} />
      <path d={`M${-w * 0.7} -2 l-2 17 M${-w * 0.4} 2 l-1 18 M0 4 v17 M${w * 0.36} 2 l1 18`} stroke="#f3e6c8" strokeWidth={4.5} strokeLinecap="butt" />
      <rect x={half * 0.68 - 14} y={-4} width={28} height={22} rx={8} fill="#4c93a3" {...line} />
    </g>
  );
}

function ScarfAlone() {
  return (
    <g>
      <ellipse cx={0} cy={36} rx={48} ry={5} fill="#4a3f33" opacity={0.16} />
      <Scarf half={44} />
    </g>
  );
}

/** 대설: 눈사람 */
function Snowman() {
  return (
    <g>
      <ellipse cx={0} cy={41} rx={34} ry={5} fill="#4a3f33" opacity={0.16} />
      <path d="M-20 14 L-38 2 M-33 5 l-1 -8 M20 14 L38 2 M33 5 l1 -8" fill="none" {...line} strokeWidth={2.8} />
      <circle cx={0} cy={21} r={21} fill="#fdfefe" {...line} />
      <circle cx={0} cy={-9} r={16} fill="#fdfefe" {...line} />
      <path d="M-14 1 Q0 10 14 1 L15 7 Q0 16 -15 7 Z" fill="#c9503c" {...line} strokeWidth={1.8} />
      <path d="M6 9 L12 22 L4 23 Z" fill="#c9503c" {...line} strokeWidth={1.8} />
      <circle cx={-6} cy={-12} r={2.2} fill={INK} />
      <circle cx={6} cy={-12} r={2.2} fill={INK} />
      <path d="M0 -9 L11 -6 L0 -4 Z" fill="#ef8a34" {...line} strokeWidth={1.3} />
      <circle cx={-3} cy={22} r={2} fill={INK} />
      <circle cx={-3} cy={31} r={2} fill={INK} />
      <path d="M-11 -20 L-9 -32 H9 L11 -20 Z" fill="#4d5a66" {...line} />
      <path d="M-17 -20 H17" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

/** 동지: 팥죽 */
function RedBeanPorridge() {
  return (
    <g>
      <ellipse cx={0} cy={41} rx={44} ry={6} fill="#4a3f33" opacity={0.16} />
      <path d="M-20 34 L-17 41 H17 L20 34 Z" fill="#8a6a48" {...line} />
      <path d="M-54 0 C-51 24 -32 37 0 37 C32 37 51 24 54 0 Z" fill="#b08d64" {...line} />
      <path d="M-49 13 Q0 34 49 13" fill="none" stroke="#8a6a48" strokeWidth={2.4} />
      <ellipse cx={0} cy={0} rx={54} ry={14} fill="#c9a77c" {...line} />
      <ellipse cx={0} cy={1} rx={47} ry={10.5} fill="#7c3038" />
      {[
        [-26, 0],
        [-9, 5],
        [9, -2],
        [26, 3],
        [-8, -5],
      ].map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={7} ry={5} fill="#fffdf6" stroke="#5a2027" strokeWidth={1.3} />
          <ellipse cx={x - 2} cy={y - 1.5} rx={2} ry={1.2} fill="#fff" />
        </g>
      ))}
      <g fill="none" stroke="#a89c8a" strokeWidth={2.2} strokeLinecap="round" opacity={0.75}>
        <path d="M-38 -14 q-4 -4 0 -8 q4 -4 0 -8" />
        <path d="M38 -14 q-4 -4 0 -8 q4 -4 0 -8" />
      </g>
    </g>
  );
}

// ───────── 자리 잡기 ─────────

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

/** 앞에 놓는 소품. 폭 약 110, 위아래 -36~42. side면 돌 오른쪽 앞에 친구처럼 앉는다. */
const FRONT: Partial<Record<TermId, { art: ReactNode; side?: boolean }>> = {
  sohan: { art: <SweetPotato /> },
  gyeongchip: { art: <Frog />, side: true },
  cheongmyeong: { art: <FlowerCakes /> },
  gogu: { art: <GreenTea /> },
  soman: { art: <Barley /> },
  mangjong: { art: <Seedlings /> },
  haji: { art: <Potatoes /> },
  soseo: { art: <Watermelon /> },
  daeseo: { art: <Fan />, side: true },
  cheoseo: { art: <Cricket />, side: true },
  chubun: { art: <Rice />, side: true },
  hallo: { art: <Mums />, side: true },
  sanggang: { art: <Persimmons /> },
  ipdong: { art: <Kimchi /> },
  daeseol: { art: <Snowman />, side: true },
  dongji: { art: <RedBeanPorridge /> },
};

/** 돌 앞 가운데에 놓여서 "돌을 문질러 보세요" 문구를 가리는 소품인지 */
export function coversHint(term: TermId | undefined): boolean {
  return !!term && !!FRONT[term];
}

/** 모자류: 이미 머리에 쓴 게 있으면 옆에 내려놓는다 */
const HATS: Partial<Record<TermId, ReactNode>> = { daehan: <WoolHat />, ipha: <StrawHat /> };

/** 절기 당일 돌 곁에 놓이거나 돌에 입히는 소품 */
export default function SeasonProp(props: Props) {
  const inner = place(props);
  return inner && <g data-season={props.term} pointerEvents="none">{inner}</g>;
}

function place({ term, geo, tilt, layer, hatTaken, earsTaken, thumb }: Props): ReactNode {
  const { cx, cy, box } = geo;
  const turn = `rotate(${tilt} ${cx} ${cy})`;

  if (layer === "front") {
    const front = FRONT[term];
    if (front) return <g transform={`translate(${cx + (front.side ? 63 : 4)} ${thumb ? cy + 66 : cy + 98})`}>{front.art}</g>;
    if (HATS[term] && hatTaken) return <g transform={`translate(${cx - 68} ${thumb ? cy + 104 : cy + 124}) scale(0.72)`}>{HATS[term]}</g>;
    return null;
  }

  if (layer === "back") {
    if (term !== "usu") return null;
    return (
      <>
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
      </>
    );
  }

  // 돌에 입히는 것
  if (HATS[term] && !hatTaken) {
    return (
      <g transform={turn}>
        {term === "daehan" && !earsTaken && (
          <>
            <g transform={`translate(${box.minX + 4} ${cy - 14})`}>
              <Earmuff />
            </g>
            <g transform={`translate(${box.maxX - 4} ${cy - 14})`}>
              <Earmuff />
            </g>
          </>
        )}
        <g transform={`translate(${cx} ${box.minY + (term === "ipha" ? 10 : 14)})`}>{HATS[term]}</g>
      </g>
    );
  }
  if (term === "ipchun") {
    return (
      <g transform={turn}>
        <g transform={`translate(${cx + 77} ${cy - 2}) rotate(7)`}>
          <Scroll text="입춘대길" mini={thumb} />
        </g>
        <g transform={`translate(${cx - 77} ${cy - 2}) rotate(-7)`}>
          <Scroll text="건양다경" mini={thumb} />
        </g>
      </g>
    );
  }
  if (term === "chunbun") {
    return (
      <>
        <g transform={`translate(${cx + 62} ${cy - 76}) rotate(16)`}>
          <Butterfly fill="#f4cf5b" dot="#e0643a" />
        </g>
        <g transform={`translate(${cx - 92} ${cy - 92}) rotate(-20) scale(0.78)`}>
          <Butterfly fill="#fdfaf2" dot="#8fb4cf" />
        </g>
      </>
    );
  }
  if (term === "ipchu") {
    return (
      <>
        <g transform={`translate(${cx + 60} ${cy - 84}) rotate(28)`}>
          <Dragonfly />
        </g>
        <g transform={`translate(${cx - 88} ${cy - 108}) rotate(-50) scale(0.72)`}>
          <Dragonfly />
        </g>
      </>
    );
  }
  if (term === "baengno") {
    return [
      [-66, -34, 10],
      [-46, -62, 7],
      [-74, 24, 6],
      [58, -52, 11],
      [74, -20, 6],
      [70, 34, 9],
      [6, -72, 6],
      [-62, 56, 8],
      [44, 76, 5],
    ].map(([x, y, r]) => (
      <g key={x} transform={`translate(${cx + x} ${cy + y})`}>
        <Dew r={thumb ? r * 1.4 : r} />
      </g>
    ));
  }
  if (term === "soseol") {
    return (
      <g transform={`${turn} translate(${cx} ${cy + 19})`}>
        <Scarf half={(box.maxX - box.minX) / 2 - 4} />
      </g>
    );
  }
  return null;
}

/** 돌이 없는 휴무 화면에 혼자 놓이는 소품 */
export function SeasonAlone({ term }: { term: TermId }) {
  const front = FRONT[term];
  if (front) return front.art;
  if (HATS[term]) return <g transform={`translate(0 ${term === "ipha" ? 34 : 46}) scale(${term === "ipha" ? 0.8 : 1})`}>{HATS[term]}</g>;
  if (term === "baengno") return <DewLeaf />;
  if (term === "soseol") return <ScarfAlone />;
  if (term === "chunbun")
    return (
      <>
        <g transform="translate(20 16) rotate(14)">
          <Butterfly fill="#f4cf5b" dot="#e0643a" />
        </g>
        <g transform="translate(-28 0) rotate(-18) scale(0.8)">
          <Butterfly fill="#fdfaf2" dot="#8fb4cf" />
        </g>
      </>
    );
  if (term === "ipchu")
    return (
      <g transform="translate(-2 4) rotate(24)">
        <Dragonfly />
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
